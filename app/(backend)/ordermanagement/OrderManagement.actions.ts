'use server'

import prisma from '@/tools/prisma'
import {
  requireRole,
  withResult,
  UserRole
} from '@/backend/action_utils'

// ===== Enums =====

/** Order Status: TODO | IN_PROGRESS | DONE | CANCELLED */
export type OrderStatus = 'TODO' | 'IN_PROGRESS' | 'DONE' | 'CANCELLED'

/** Payment Method: CASH | CREDIT CARD | ZELLE */
export type PaymentMethod = 'CASH' | 'CREDIT_CARD' | 'ZELLE'

/** Menu Item Category: BASE | TOPPING */
export type MenuItemCategory = 'BASE' | 'TOPPING'


// ===== Data Structures =====

export interface CustomerSnapshot {
  name: string                 // data-from: sale_order-customerSnapshot
  phone: string                // data-from: sale_order-customerSnapshot
  dietaryNotesText: string     // data-from: sale_order-customerSnapshot
  dietaryTags: string[]        // data-from: sale_order-customerSnapshot
  paymentPreference: string    // data-from: sale_order-customerSnapshot
  loyaltyPointsBefore: number  // data-from: sale_order-customerSnapshot
}

export interface PricingSnapshotItem {
  id: string                   // data-from: sale_order-pricingSnapshot
  name: string                 // data-from: sale_order-pricingSnapshot
  unitPrice: number            // data-from: sale_order-pricingSnapshot
}

export interface PricingSnapshot {
  base: PricingSnapshotItem            // data-from: sale_order-pricingSnapshot
  toppings: PricingSnapshotItem[]      // data-from: sale_order-pricingSnapshot
  subtotalPrice: number                // data-from: sale_order-pricingSnapshot
  rewardDiscountPrice: number          // data-from: sale_order-pricingSnapshot
  totalPrice: number                   // data-from: sale_order-pricingSnapshot
}

export interface OrderItemSnapshot {
  originalMenuItemId: string   // data-from: sale_order_item-snapshot
  stockState: string           // data-from: sale_order_item-snapshot
  category: string             // data-from: sale_order_item-snapshot
}

export interface OrderItemData {
  id: string                   // data-from: sale_order_item-id
  category: MenuItemCategory   // data-from: sale_order_item-category
  itemName: string             // data-from: sale_order_item-itemName
  unitPrice: number            // data-from: sale_order_item-unitPrice
  quantity: number             // data-from: sale_order_item-quantity
  lineTotalPrice: number       // data-from: sale_order_item-lineTotalPrice
  isRewardFree: boolean        // data-from: sale_order_item-isRewardFree
  sortOrder: number            // data-from: sale_order_item-sortOrder
  snapshot: OrderItemSnapshot | null // data-from: sale_order_item-snapshot
}

export interface OrderData {
  id: string                         // data-from: sale_order-id
  orderNumber: string                // data-from: sale_order-orderNumber
  customerId: string | null          // data-from: sale_order-customerId
  status: OrderStatus                // data-from: sale_order-status
  paymentMethod: PaymentMethod       // data-from: sale_order-paymentMethod
  subtotalPrice: number              // data-from: sale_order-subtotalPrice
  rewardDiscountPrice: number        // data-from: sale_order-rewardDiscountPrice
  totalPrice: number                 // data-from: sale_order-totalPrice
  rewardApplied: boolean             // data-from: sale_order-rewardApplied
  loyaltyPointsEarned: number        // data-from: sale_order-loyaltyPointsEarned
  loyaltyPointsRedeemed: number      // data-from: sale_order-loyaltyPointsRedeemed
  buildTitle: string                 // data-from: sale_order-buildTitle
  customerSnapshot: CustomerSnapshot | null // data-from: sale_order-customerSnapshot
  pricingSnapshot: PricingSnapshot | null   // data-from: sale_order-pricingSnapshot
  createdAt: string                  // data-from: sale_order-createdAt
  completedAt: string | null         // data-from: sale_order-completedAt
  cancelledAt: string | null         // data-from: sale_order-cancelledAt
  items: OrderItemData[]             // data-from: sale_order_item
  customerName: string | null        // aggregated
  customerLoyaltyPoints: number | null // aggregated
}

export interface CustomerOption {
  id: string                   // data-from: customer-id
  name: string                 // data-from: customer-name
  phone: string                // data-from: customer-phone
}


// ===== Input / Output =====

export interface GetOrderListInput {
  status?: OrderStatus
  customerId?: string
  paymentMethod?: PaymentMethod
  startDate?: string
  endDate?: string
  page?: number
  pageSize?: number
}

export interface GetOrderListOutput {
  list: OrderData[]
  total: number
}

export interface SearchCustomersInput {
  keyword?: string
}

export interface SearchCustomersOutput {
  customers: CustomerOption[]
}

export interface AdvanceOrderStatusInput {
  orderId: string
}

export interface CancelOrderInput {
  orderId: string
}


// ===== Actions =====

export const getOrderList = requireRole([UserRole.ADMIN])(
  withResult(async (input: GetOrderListInput): Promise<GetOrderListOutput> => {
    const { status, customerId, paymentMethod, startDate, endDate, page = 1, pageSize = 20 } = input
    const skip = (Math.max(1, page) - 1) * pageSize
    const take = pageSize

    const where: any = {}

    if (status) {
      where.status = status as any
    }
    if (customerId) {
      where.customerId = customerId
    }
    if (paymentMethod) {
      where.paymentMethod = paymentMethod as any
    }

    if (startDate || endDate) {
      where.createdAt = {}
      if (startDate) {
        where.createdAt.gte = new Date(startDate)
      }
      if (endDate) {
        // Adjust end date to the end of the day if it's just a date string
        const end = new Date(endDate)
        end.setHours(23, 59, 59, 999)
        where.createdAt.lte = end
      }
    }

    const [total, orders] = await prisma.$transaction([
      prisma.sale_order.count({ where }),
      prisma.sale_order.findMany({
        where,
        skip,
        take,
        orderBy: { createdAt: 'desc' },
        include: {
          items: {
            orderBy: { sortOrder: 'asc' }
          },
          customer: {
            select: { name: true, loyaltyPoints: true }
          }
        }
      })
    ])

    const list: OrderData[] = orders.map(order => ({
      id: order.id,
      orderNumber: order.orderNumber,
      customerId: order.customerId,
      status: order.status as OrderStatus,
      paymentMethod: order.paymentMethod as PaymentMethod,
      subtotalPrice: order.subtotalPrice.toNumber(),
      rewardDiscountPrice: order.rewardDiscountPrice.toNumber(),
      totalPrice: order.totalPrice.toNumber(),
      rewardApplied: order.rewardApplied,
      loyaltyPointsEarned: order.loyaltyPointsEarned,
      loyaltyPointsRedeemed: order.loyaltyPointsRedeemed,
      buildTitle: order.buildTitle,
      customerSnapshot: order.customerSnapshot ? (order.customerSnapshot as unknown as CustomerSnapshot) : null,
      pricingSnapshot: order.pricingSnapshot ? (order.pricingSnapshot as unknown as PricingSnapshot) : null,
      createdAt: order.createdAt.toISOString(),
      completedAt: order.completedAt ? order.completedAt.toISOString() : null,
      cancelledAt: order.cancelledAt ? order.cancelledAt.toISOString() : null,
      items: order.items.map(item => ({
        id: item.id,
        category: item.category as MenuItemCategory,
        itemName: item.itemName,
        unitPrice: item.unitPrice.toNumber(),
        quantity: item.quantity,
        lineTotalPrice: item.lineTotalPrice.toNumber(),
        isRewardFree: item.isRewardFree,
        sortOrder: item.sortOrder,
        snapshot: item.snapshot ? (item.snapshot as unknown as OrderItemSnapshot) : null
      })),
      customerName: order.customer?.name ?? null,
      customerLoyaltyPoints: order.customer?.loyaltyPoints ?? null
    }))

    return { list, total }
  })
)

export const searchCustomers = requireRole([UserRole.ADMIN])(
  withResult(async (input: SearchCustomersInput): Promise<SearchCustomersOutput> => {
    const { keyword } = input
    const where: any = {}
    
    if (keyword) {
      where.OR = [
        { name: { contains: keyword } },
        { phone: { contains: keyword.replace(/[\s\-\(\)]/g, '') } }
      ]
    }

    const customers = await prisma.customer.findMany({
      where,
      take: 20,
      orderBy: { name: 'asc' },
      select: { id: true, name: true, phone: true }
    })

    return { customers }
  })
)

export const advanceOrderStatus = requireRole([UserRole.ADMIN])(
  withResult(async (input: AdvanceOrderStatusInput): Promise<void> => {
    const order = await prisma.sale_order.findUnique({
      where: { id: input.orderId },
      include: { customer: true }
    })
    
    if (!order) {
      throw new Error('Order not found.')
    }

    if (order.status === 'TODO') {
      await prisma.sale_order.update({
        where: { id: order.id },
        data: { status: 'IN_PROGRESS' }
      })
      return
    }

    if (order.status === 'IN_PROGRESS') {
      const activeProgramme = await prisma.loyalty_programme.findFirst({
        where: { isActive: true }
      })
      
      if (!activeProgramme) {
        throw new Error('System configuration error: No active loyalty programme found.')
      }

      if (order.customerId && order.rewardApplied) {
        if (!order.customer) {
          throw new Error('Customer information missing.')
        }
        if (order.customer.loyaltyPoints < order.loyaltyPointsRedeemed) {
          throw new Error('Insufficient customer loyalty points to complete this rewarded order.')
        }
      }

      await prisma.$transaction(async (tx) => {
        const now = new Date()

        await tx.sale_order.update({
          where: { id: order.id },
          data: {
            status: 'DONE',
            completedAt: now,
            loyaltyPointsEarned: activeProgramme.pointsPerCompletedOrder
          }
        })

        if (order.customerId) {
          let currentPoints = order.customer!.loyaltyPoints

          // 1. Redeem points (if reward was applied)
          if (order.rewardApplied && order.loyaltyPointsRedeemed > 0) {
            currentPoints -= order.loyaltyPointsRedeemed
            await tx.loyalty_ledger.create({
              data: {
                customerId: order.customerId,
                orderId: order.id,
                changePoints: -order.loyaltyPointsRedeemed,
                balanceAfter: currentPoints,
                reasonCode: 'REWARD_REDEEM',
                createdAt: now
              }
            })
          }

          // 2. Earn points (if programme awards points)
          if (activeProgramme.pointsPerCompletedOrder > 0) {
            currentPoints += activeProgramme.pointsPerCompletedOrder
            await tx.loyalty_ledger.create({
              data: {
                customerId: order.customerId,
                orderId: order.id,
                changePoints: activeProgramme.pointsPerCompletedOrder,
                balanceAfter: currentPoints,
                reasonCode: 'ORDER_EARN',
                createdAt: new Date(now.getTime() + 1) // Ensure sequence
              }
            })
          }

          // 3. Sync customer profile
          await tx.customer.update({
            where: { id: order.customerId },
            data: {
              loyaltyPoints: currentPoints,
              visitCount: { increment: 1 },
              lastVisitAt: now
            }
          })
        }
      })
      return
    }

    throw new Error(`Cannot advance order from current status: ${order.status}`)
  })
)

export const cancelOrder = requireRole([UserRole.ADMIN])(
  withResult(async (input: CancelOrderInput): Promise<void> => {
    const order = await prisma.sale_order.findUnique({
      where: { id: input.orderId }
    })
    
    if (!order) {
      throw new Error('Order not found.')
    }

    if (order.status !== 'TODO' && order.status !== 'IN_PROGRESS') {
      throw new Error('Only TODO or IN_PROGRESS orders can be cancelled.')
    }

    await prisma.sale_order.update({
      where: { id: order.id },
      data: {
        status: 'CANCELLED',
        cancelledAt: new Date()
      }
    })
  })
)
