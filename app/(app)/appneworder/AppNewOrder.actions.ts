'use server'

// ===== Enums =====
/** Payment Method: Cash(CASH) | Credit Card(CREDIT_CARD) | Zelle(ZELLE) */
export type PaymentMethodType = 'CASH' | 'CREDIT_CARD' | 'ZELLE'

/** Menu Item Category: Base(BASE) | Topping(TOPPING) */
export type MenuItemCategoryType = 'BASE' | 'TOPPING'

/** Stock State: In Stock(IN_STOCK) | Out of Stock(OUT_OF_STOCK) */
export type StockStateType = 'IN_STOCK' | 'OUT_OF_STOCK'

// ===== Data Structures =====
export interface CustomerSummary {
  id: string             // data-from: customer-id
  name: string           // data-from: customer-name
  phone: string          // data-from: customer-phone
  loyaltyPoints: number  // data-from: customer-loyaltyPoints
}

export interface CustomerDetail extends CustomerSummary {
  dietaryNotesText: string | null           // data-from: customer-dietaryNotesText
  dietaryTags: string[] | null              // data-from: customer-dietaryTags
  paymentPreference: PaymentMethodType | null // data-from: customer-paymentPreference
  visitCount: number                        // data-from: customer-visitCount
  isRewardAvailable: boolean                // aggregated
}

export interface MenuItemInfo {
  id: string                     // data-from: menu_item-id
  name: string                   // data-from: menu_item-name
  category: MenuItemCategoryType // data-from: menu_item-category
  price: number                  // data-from: menu_item-price
  stockState: StockStateType     // data-from: menu_item-stockState
  isPremiumReward: boolean       // data-from: menu_item-isPremiumReward
}

export interface LoyaltyProgrammeInfo {
  id: string                     // data-from: loyalty_programme-id
  rewardPointsCost: number       // data-from: loyalty_programme-rewardPointsCost
  rewardDescription: string      // data-from: loyalty_programme-rewardDescription
}

export interface ReorderItemInfo {
  menuItemId: string // data-from: sale_order_item-menuItemId
  quantity: number   // data-from: sale_order_item-quantity
}

// ===== Input / Output =====
export interface GetMenuDataOutput {
  loyaltyProgramme: LoyaltyProgrammeInfo | null
  menuItems: MenuItemInfo[]
}

export interface GetReorderDataOutput {
  customerId: string | null
  items: ReorderItemInfo[]
}

export interface CreateCustomerInput {
  name: string
  phone: string
  email?: string
  dietaryNotesText?: string
  dietaryTags?: string[]
}

export interface CreateCustomerOutput {
  id: string
}

export interface PlaceOrderItemInput {
  menuItemId: string
  quantity: number
  isRewardFree: boolean
}

export interface PlaceOrderInput {
  customerId?: string
  paymentMethod: PaymentMethodType
  rewardApplied: boolean
  items: PlaceOrderItemInput[]
}

export interface PlaceOrderOutput {
  orderId: string
}

// ===== Imports =====
import prisma from '@/tools/prisma'
import {
  requireRole, getAuthContext, withResult, UserRole
} from '@/app/action_utils'

// ===== Actions =====

export const searchCustomers = requireRole([UserRole.STAFF])(
  withResult(async (keyword: string): Promise<CustomerSummary[]> => {
    const cleanKeyword = keyword.trim()
    if (!cleanKeyword) return []

    const phoneKeyword = cleanKeyword.replace(/[\s\-\(\)]/g, '')

    const OR_conditions: any[] = [
      { name: { contains: cleanKeyword } }
    ]
    if (phoneKeyword) {
      OR_conditions.push({ phone: { contains: phoneKeyword } })
    }

    const customers = await prisma.customer.findMany({
      where: { OR: OR_conditions },
      take: 20,
      orderBy: { lastVisitAt: 'desc' }
    })

    return customers.map(c => ({
      id: c.id,
      name: c.name,
      phone: c.phone,
      loyaltyPoints: c.loyaltyPoints
    }))
  })
)

export const createCustomer = requireRole([UserRole.STAFF])(
  withResult(async (input: CreateCustomerInput): Promise<CreateCustomerOutput> => {
    const normalizedPhone = input.phone.replace(/[\s\-\(\)]/g, '')
    if (!normalizedPhone) throw new Error("Phone number is required")

    const existing = await prisma.customer.findUnique({
      where: { phone: normalizedPhone }
    })
    if (existing) throw new Error("A customer with this phone number already exists")

    const customer = await prisma.customer.create({
      data: {
        name: input.name,
        phone: normalizedPhone,
        email: input.email || undefined,
        dietaryNotesText: input.dietaryNotesText || undefined,
        dietaryTags: input.dietaryTags ? (input.dietaryTags as any) : undefined
      }
    })

    return { id: customer.id }
  })
)

export const getCustomerDetail = requireRole([UserRole.STAFF])(
  withResult(async (customerId: string): Promise<CustomerDetail> => {
    const customer = await prisma.customer.findUnique({
      where: { id: customerId }
    })
    if (!customer) throw new Error("Customer not found")

    const program = await prisma.loyalty_programme.findFirst({
      where: { isActive: true }
    })

    let isRewardAvailable = false
    if (program && customer.loyaltyPoints >= program.rewardPointsCost) {
      isRewardAvailable = true
    }

    return {
      id: customer.id,
      name: customer.name,
      phone: customer.phone,
      loyaltyPoints: customer.loyaltyPoints,
      dietaryNotesText: customer.dietaryNotesText,
      dietaryTags: (customer.dietaryTags as string[]) || null,
      paymentPreference: customer.paymentPreference as PaymentMethodType | null,
      visitCount: customer.visitCount,
      isRewardAvailable
    }
  })
)

export const getMenuData = requireRole([UserRole.STAFF])(
  withResult(async (): Promise<GetMenuDataOutput> => {
    const program = await prisma.loyalty_programme.findFirst({
      where: { isActive: true }
    })

    const items = await prisma.menu_item.findMany({
      orderBy: [
        { category: 'asc' },
        { name: 'asc' }
      ]
    })

    return {
      loyaltyProgramme: program ? {
        id: program.id,
        rewardPointsCost: program.rewardPointsCost,
        rewardDescription: program.rewardDescription
      } : null,
      menuItems: items.map(m => ({
        id: m.id,
        name: m.name,
        category: m.category as MenuItemCategoryType,
        price: m.price.toNumber(),
        stockState: m.stockState as StockStateType,
        isPremiumReward: m.isPremiumReward
      }))
    }
  })
)

export const getReorderData = requireRole([UserRole.STAFF])(
  withResult(async (orderId: string): Promise<GetReorderDataOutput> => {
    const order = await prisma.sale_order.findUnique({
      where: { id: orderId },
      include: { items: true }
    })
    if (!order) throw new Error("Historical order not found")

    return {
      customerId: order.customerId,
      items: order.items.map(i => {
        const snapshot = i.snapshot as any
        const originalId = snapshot?.originalMenuItemId || i.menuItemId
        return {
          menuItemId: originalId,
          quantity: i.quantity
        }
      }).filter(i => Boolean(i.menuItemId))
    }
  })
)

export const placeOrder = requireRole([UserRole.STAFF])(
  withResult(async (input: PlaceOrderInput): Promise<PlaceOrderOutput> => {
    const { userId } = getAuthContext()
    
    const loyaltyProgram = await prisma.loyalty_programme.findFirst({
      where: { isActive: true }
    })

    let customer: Awaited<ReturnType<typeof prisma.customer.findUnique>> = null
    if (input.customerId) {
      customer = await prisma.customer.findUnique({
        where: { id: input.customerId }
      })
      if (!customer) throw new Error("Customer not found")
    }

    if (input.rewardApplied) {
      if (!customer) throw new Error("Walk-in orders cannot use rewards.")
      if (!loyaltyProgram) throw new Error("No active loyalty programme found.")
      if (customer.loyaltyPoints < loyaltyProgram.rewardPointsCost) {
        throw new Error("Insufficient loyalty points.")
      }
    }

    const itemIds = input.items.map(i => i.menuItemId)
    const menuItems = await prisma.menu_item.findMany({
      where: { id: { in: itemIds } }
    })
    const menuMap = new Map(menuItems.map(m => [m.id, m]))

    let baseCount = 0
    let freeRewardCount = 0

    let subtotalPrice = 0
    let rewardDiscountPrice = 0
    let totalPrice = 0

    const orderItemsData: any[] = []
    let basePricingSnapshot: any = null
    const toppingsPricingSnapshot: any[] = []
    let toppingSortIndex = 1

    for (let i = 0; i < input.items.length; i++) {
      const reqItem = input.items[i]
      const menuItem = menuMap.get(reqItem.menuItemId)
      
      if (!menuItem) throw new Error(`Menu item not found: ${reqItem.menuItemId}`)
      if (menuItem.stockState === 'OUT_OF_STOCK') {
        throw new Error(`${menuItem.name} is out of stock.`)
      }

      const unitPrice = menuItem.price.toNumber()
      const lineTotalPrice = Math.round((unitPrice * reqItem.quantity) * 100) / 100

      let sortOrder = 0
      if (menuItem.category === 'BASE') {
        baseCount += reqItem.quantity
        sortOrder = 0
        basePricingSnapshot = {
          id: menuItem.id,
          name: menuItem.name,
          unitPrice: unitPrice
        }
      } else {
        sortOrder = toppingSortIndex
        toppingSortIndex++
        toppingsPricingSnapshot.push({
          id: menuItem.id,
          name: menuItem.name,
          unitPrice: unitPrice
        })
      }

      let isRewardFree = false
      if (reqItem.isRewardFree) {
        if (!input.rewardApplied) {
          throw new Error("Item marked as reward free but reward is not applied to this order.")
        }
        if (menuItem.category !== 'TOPPING' || !menuItem.isPremiumReward) {
          throw new Error(`Item ${menuItem.name} cannot be used as a free reward.`)
        }
        isRewardFree = true
        freeRewardCount += 1
        rewardDiscountPrice = Math.round((rewardDiscountPrice + unitPrice) * 100) / 100
      }

      subtotalPrice = Math.round((subtotalPrice + lineTotalPrice) * 100) / 100

      orderItemsData.push({
        menuItemId: menuItem.id,
        category: menuItem.category,
        itemName: menuItem.name,
        unitPrice: unitPrice,
        quantity: reqItem.quantity,
        lineTotalPrice: lineTotalPrice,
        isRewardFree: isRewardFree,
        sortOrder: sortOrder,
        snapshot: {
          originalMenuItemId: menuItem.id,
          stockState: menuItem.stockState,
          category: menuItem.category
        }
      })
    }

    if (baseCount !== 1) {
      throw new Error("Exactly one BASE item must be selected.")
    }

    if (input.rewardApplied && freeRewardCount !== 1) {
      throw new Error("Exactly one premium topping must be selected for the reward.")
    }

    totalPrice = Math.round((subtotalPrice - rewardDiscountPrice) * 100) / 100

    const pricingSnapshot = {
      base: basePricingSnapshot,
      toppings: toppingsPricingSnapshot,
      subtotalPrice,
      rewardDiscountPrice,
      totalPrice
    }

    const customerSnapshot = customer ? {
      name: customer.name,
      phone: customer.phone,
      dietaryNotesText: customer.dietaryNotesText || "",
      dietaryTags: customer.dietaryTags || [],
      paymentPreference: customer.paymentPreference || "CASH",
      loyaltyPointsBefore: customer.loyaltyPoints
    } : null

    const orderNumber = `ORD-${Date.now().toString().slice(-6)}-${Math.floor(Math.random() * 1000)}`
    const buildTitle = `${basePricingSnapshot.name} with ${toppingsPricingSnapshot.length} toppings`

    const order = await prisma.sale_order.create({
      data: {
        orderNumber,
        customerId: customer ? customer.id : undefined,
        createdById: userId,
        status: 'TODO',
        paymentMethod: input.paymentMethod as any,
        subtotalPrice,
        rewardDiscountPrice,
        totalPrice,
        rewardApplied: input.rewardApplied,
        loyaltyPointsEarned: 0,
        loyaltyPointsRedeemed: input.rewardApplied && loyaltyProgram ? loyaltyProgram.rewardPointsCost : 0,
        buildTitle,
        customerSnapshot: customerSnapshot as any,
        pricingSnapshot: pricingSnapshot as any,
        items: {
          create: orderItemsData.map(item => ({
            menuItem: item.menuItemId ? { connect: { id: item.menuItemId } } : undefined,
            category: item.category as any,
            itemName: item.itemName,
            unitPrice: item.unitPrice,
            quantity: item.quantity,
            lineTotalPrice: item.lineTotalPrice,
            isRewardFree: item.isRewardFree,
            sortOrder: item.sortOrder,
            snapshot: item.snapshot as any
          }))
        }
      }
    })

    return { orderId: order.id }
  })
)
