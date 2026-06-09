'use server'

// ===== Enums =====
/** Payment Method Preference: Cash (CASH) | Credit Card (CREDIT_CARD) | Zelle (ZELLE) */
export type PaymentMethod = 'CASH' | 'CREDIT_CARD' | 'ZELLE'

// ===== Data Structures =====
export interface CustomerItem {
  customer_id: string                 // data-from: customer-id
  customer_name: string               // data-from: customer-name
  customer_phone: string              // data-from: customer-phone
  customer_email: string | null       // data-from: customer-email
  dietary_notes_text: string | null   // data-from: customer-dietaryNotesText
  dietary_tags: string[]              // data-from: customer-dietaryTags
  payment_preference: PaymentMethod | null // data-from: customer-paymentPreference
  loyalty_points: number              // data-from: customer-loyaltyPoints
  visit_count: number                 // data-from: customer-visitCount
  last_visit_at: string | null        // data-from: customer-lastVisitAt
  created_at: string                  // data-from: customer-createdAt
  updated_at: string                  // data-from: customer-updatedAt
}

// ===== Input / Output =====
export interface GetCustomerListInput {
  search_keyword?: string
  payment_preference?: PaymentMethod
  loyalty_points_min?: number
  loyalty_points_max?: number
  visit_count_min?: number
  visit_count_max?: number
  page?: number
  page_size?: number
}

export interface GetCustomerListOutput {
  list: CustomerItem[]
  total: number
}

export interface CreateCustomerInput {
  customer_name: string
  customer_phone: string
  customer_email?: string | null
  dietary_notes_text?: string | null
  dietary_tags?: string[]
  payment_preference?: PaymentMethod | null
}

export interface CreateCustomerOutput {
  customer_id: string
}

export interface UpdateCustomerInput {
  customer_id: string
  customer_name: string
  customer_phone: string
  customer_email?: string | null
  dietary_notes_text?: string | null
  dietary_tags?: string[]
  payment_preference?: PaymentMethod | null
  point_adjustment?: number
  adjustment_reason?: string
}

export interface UpdateCustomerOutput {
  customer_id: string
}

export interface DeleteCustomerInput {
  customer_id: string
}

export interface DeleteCustomerOutput {
  success: boolean
}

// ===== Imports =====
import prisma from '@/tools/prisma'
import {
  requireRole,
  withResult,
  UserRole
} from '@/backend/action_utils'

// ===== Utils =====
const normalizePhone = (phone: string) => phone.replace(/\D/g, '')

// ===== Actions =====

export const getCustomerList = requireRole([UserRole.ADMIN])(
  withResult(async (input: GetCustomerListInput): Promise<GetCustomerListOutput> => {
    const {
      search_keyword,
      payment_preference,
      loyalty_points_min,
      loyalty_points_max,
      visit_count_min,
      visit_count_max,
      page = 1,
      page_size = 20
    } = input

    const whereCondition: any = {}

    // 1. Unified Search: Name or Phone
    if (search_keyword && search_keyword.trim() !== '') {
      const keyword = search_keyword.trim()
      const strippedPhone = normalizePhone(keyword)
      
      const orConditions: any[] = [{ name: { contains: keyword } }]
      if (strippedPhone) {
        orConditions.push({ phone: { contains: strippedPhone } })
      }
      
      whereCondition.OR = orConditions
    }

    // 2. Exact match filters
    if (payment_preference) {
      whereCondition.paymentPreference = payment_preference
    }

    // 3. Range filters for loyalty points
    if (loyalty_points_min !== undefined || loyalty_points_max !== undefined) {
      whereCondition.loyaltyPoints = {}
      if (loyalty_points_min !== undefined) whereCondition.loyaltyPoints.gte = loyalty_points_min
      if (loyalty_points_max !== undefined) whereCondition.loyaltyPoints.lte = loyalty_points_max
    }

    // 4. Range filters for visit count
    if (visit_count_min !== undefined || visit_count_max !== undefined) {
      whereCondition.visitCount = {}
      if (visit_count_min !== undefined) whereCondition.visitCount.gte = visit_count_min
      if (visit_count_max !== undefined) whereCondition.visitCount.lte = visit_count_max
    }

    const skip = (page - 1) * page_size

    const [customers, total] = await Promise.all([
      prisma.customer.findMany({
        where: whereCondition,
        skip,
        take: page_size,
        orderBy: { createdAt: 'desc' }
      }),
      prisma.customer.count({ where: whereCondition })
    ])

    const list: CustomerItem[] = customers.map(c => ({
      customer_id: c.id,
      customer_name: c.name,
      customer_phone: c.phone,
      customer_email: c.email,
      dietary_notes_text: c.dietaryNotesText,
      dietary_tags: Array.isArray(c.dietaryTags) ? (c.dietaryTags as string[]) : [],
      payment_preference: c.paymentPreference as PaymentMethod | null,
      loyalty_points: c.loyaltyPoints,
      visit_count: c.visitCount,
      last_visit_at: c.lastVisitAt?.toISOString() || null,
      created_at: c.createdAt.toISOString(),
      updated_at: c.updatedAt.toISOString()
    }))

    return { list, total }
  })
)

export const createCustomer = requireRole([UserRole.ADMIN])(
  withResult(async (input: CreateCustomerInput): Promise<CreateCustomerOutput> => {
    const cleanPhone = normalizePhone(input.customer_phone)
    if (!cleanPhone) {
      throw new Error('Please provide a valid phone number.')
    }

    const existingPhone = await prisma.customer.findUnique({
      where: { phone: cleanPhone }
    })
    if (existingPhone) {
      throw new Error('This phone number is already registered to a customer.')
    }

    const newCustomer = await prisma.customer.create({
      data: {
        name: input.customer_name.trim(),
        phone: cleanPhone,
        email: input.customer_email?.trim()?.toLowerCase() || null,
        dietaryNotesText: input.dietary_notes_text?.trim() || null,
        dietaryTags: input.dietary_tags ?? [],
        paymentPreference: input.payment_preference || null,
        loyaltyPoints: 0,
        visitCount: 0
      }
    })

    return { customer_id: newCustomer.id }
  })
)

export const updateCustomer = requireRole([UserRole.ADMIN])(
  withResult(async (input: UpdateCustomerInput): Promise<UpdateCustomerOutput> => {
    const cleanPhone = normalizePhone(input.customer_phone)
    if (!cleanPhone) {
      throw new Error('Please provide a valid phone number.')
    }

    // Check if phone belongs to another customer
    const existingPhone = await prisma.customer.findUnique({
      where: { phone: cleanPhone }
    })
    if (existingPhone && existingPhone.id !== input.customer_id) {
      throw new Error('This phone number is already registered to another customer.')
    }

    await prisma.$transaction(async (tx) => {
      // 1. Fetch current customer state if a point adjustment is requested
      let newLoyaltyPoints: number | undefined = undefined

      if (input.point_adjustment && input.point_adjustment !== 0) {
        const currentCustomer = await tx.customer.findUnique({
          where: { id: input.customer_id }
        })

        if (!currentCustomer) {
          throw new Error('Customer not found.')
        }

        const calculatedBalance = currentCustomer.loyaltyPoints + input.point_adjustment
        
        if (calculatedBalance < 0) {
          throw new Error('Loyalty points balance cannot drop below zero.')
        }

        newLoyaltyPoints = calculatedBalance

        // Write ledger entry for invariants
        await tx.loyalty_ledger.create({
          data: {
            customerId: input.customer_id,
            changePoints: input.point_adjustment,
            balanceAfter: newLoyaltyPoints,
            reasonCode: 'MANUAL_ADJUST',
            reasonDetail: input.adjustment_reason?.trim() || 'Manual adjustment via Admin Dashboard'
          }
        })
      }

      // 2. Update customer record
      await tx.customer.update({
        where: { id: input.customer_id },
        data: {
          name: input.customer_name.trim(),
          phone: cleanPhone,
          email: input.customer_email?.trim()?.toLowerCase() || null,
          dietaryNotesText: input.dietary_notes_text?.trim() || null,
          dietaryTags: input.dietary_tags ?? [],
          paymentPreference: input.payment_preference || null,
          // Only update points if there was an adjustment
          ...(newLoyaltyPoints !== undefined && { loyaltyPoints: newLoyaltyPoints })
        }
      })
    })

    return { customer_id: input.customer_id }
  })
)

export const deleteCustomer = requireRole([UserRole.ADMIN])(
  withResult(async (input: DeleteCustomerInput): Promise<DeleteCustomerOutput> => {
    // Domain Constraint: Deleting a customer is allowed only when no related orders exist
    const orderCount = await prisma.sale_order.count({
      where: { customerId: input.customer_id }
    })

    if (orderCount > 0) {
      throw new Error('Cannot delete this customer because they have an existing order history. The record must be retained for data integrity.')
    }

    // Delete related ledgers (if any exist like manual adjustments) then the customer
    await prisma.$transaction(async (tx) => {
      await tx.loyalty_ledger.deleteMany({
        where: { customerId: input.customer_id }
      })
      await tx.customer.delete({
        where: { id: input.customer_id }
      })
    })

    return { success: true }
  })
)
