'use server'

// ===== Enums =====

/** 支付偏好：现金(CASH) | 信用卡(CREDIT_CARD) | ZELLE(ZELLE) */
export type PaymentPreference = 'CASH' | 'CREDIT_CARD' | 'ZELLE'

/** 订单状态：待处理(TODO) | 制作中(IN_PROGRESS) | 已完成(DONE) | 已取消(CANCELLED) */
export type OrderStatus = 'TODO' | 'IN_PROGRESS' | 'DONE' | 'CANCELLED'

// ===== Data Structures =====

/** 价格快照内部结构定义 */
export interface PricingSnapshotJson {
  base?: {
    id?: string
    name?: string
    unitPrice?: number
  }
  toppings?: Array<{
    id?: string
    name?: string
    unitPrice?: number
  }>
  subtotalPrice?: number
  rewardDiscountPrice?: number
  totalPrice?: number
}

/** 客户积分与奖励状态信息 */
export interface CustomerLoyaltyInfo {
  isRedeemable: boolean        // aggregated
  rewardPointsCost: number     // aggregated
  pointsToNextReward: number   // aggregated
  rewardDescription: string    // aggregated
}

/** 客户详情资料 */
export interface CustomerProfileDetail {
  id: string                                   // data-from: customer-id
  name: string                                 // data-from: customer-name
  phone: string                                // data-from: customer-phone
  email: string | null                         // data-from: customer-email
  visitCount: number                           // data-from: customer-visitCount
  lastVisitAt: string | null                   // data-from: customer-lastVisitAt
  paymentPreference: PaymentPreference | null  // data-from: customer-paymentPreference
  dietaryNotesText: string | null              // data-from: customer-dietaryNotesText
  dietaryTags: string[]                        // data-from: customer-dietaryTags
  latestActionableNeed: string | null          // data-from: sms_feedback-actionableNeed
  loyaltyPoints: number                        // data-from: customer-loyaltyPoints
  loyaltyInfo: CustomerLoyaltyInfo | null      // aggregated
}

/** 常点餐品 (The Usual) 列表项 */
export interface TheUsualItem {
  orderId: string             // data-from: sale_order-id
  buildTitle: string          // data-from: sale_order-buildTitle
  ingredientsDesc: string     // aggregated
  orderCount: number          // aggregated
}

/** 历史订单列表项 */
export interface OrderHistoryItem {
  id: string                  // data-from: sale_order-id
  orderNumber: string         // data-from: sale_order-orderNumber
  createdAt: string           // data-from: sale_order-createdAt
  status: OrderStatus         // data-from: sale_order-status
  totalPrice: number          // data-from: sale_order-totalPrice
  buildTitle: string          // data-from: sale_order-buildTitle
  loyaltyPointsEarned: number // data-from: sale_order-loyaltyPointsEarned
  loyaltyPointsRedeemed: number // data-from: sale_order-loyaltyPointsRedeemed
}

// ===== Input / Output =====

export interface GetCustomerProfileInput {
  customerId: string
}

export interface GetCustomerProfileOutput {
  profile: CustomerProfileDetail
}

export interface GetTheUsualInput {
  customerId: string
}

export interface GetTheUsualOutput {
  list: TheUsualItem[]
}

export interface GetCustomerOrderHistoryInput {
  customerId: string
  page?: number
  pageSize?: number
}

export interface GetCustomerOrderHistoryOutput {
  list: OrderHistoryItem[]
  total: number
}


// ===== Imports =====
import prisma from '@/tools/prisma'
import {
  requireRole,
  withResult,
  UserRole
} from '@/app/action_utils'

// ===== Actions =====

/**
 * 获取客户核心资料与忠诚度状态
 */
export const getCustomerProfile = requireRole([UserRole.STAFF])(
  withResult(async (input: GetCustomerProfileInput): Promise<GetCustomerProfileOutput> => {
    const { customerId } = input

    const customer = await prisma.customer.findUnique({
      where: { id: customerId }
    })

    if (!customer) {
      throw new Error('Customer not found')
    }

    const [activeProgramme, latestFeedback] = await Promise.all([
      prisma.loyalty_programme.findFirst({
        where: { isActive: true }
      }),
      prisma.sms_feedback.findFirst({
        where: { customerId },
        orderBy: { receivedAt: 'desc' },
        select: { actionableNeed: true }
      })
    ])

    let loyaltyInfo: CustomerLoyaltyInfo | null = null
    if (activeProgramme) {
      const { rewardPointsCost, rewardDescription } = activeProgramme
      const isRedeemable = customer.loyaltyPoints >= rewardPointsCost
      const pointsToNextReward = isRedeemable ? 0 : rewardPointsCost - customer.loyaltyPoints

      loyaltyInfo = {
        isRedeemable,
        rewardPointsCost,
        pointsToNextReward,
        rewardDescription
      }
    }

    const rawTags = customer.dietaryTags
    const dietaryTags: string[] = Array.isArray(rawTags) ? rawTags.map(String) : []

    const profile: CustomerProfileDetail = {
      id: customer.id,
      name: customer.name,
      phone: customer.phone,
      email: customer.email,
      visitCount: customer.visitCount,
      lastVisitAt: customer.lastVisitAt ? customer.lastVisitAt.toISOString() : null,
      paymentPreference: customer.paymentPreference as PaymentPreference | null,
      dietaryNotesText: customer.dietaryNotesText,
      dietaryTags,
      latestActionableNeed: latestFeedback?.actionableNeed ?? null,
      loyaltyPoints: customer.loyaltyPoints,
      loyaltyInfo
    }

    return { profile }
  })
)

/**
 * 获取该客户最常点的餐品配置 (The Usual)
 * 提取最近完成的订单，计算最常见的配置
 */
export const getTheUsualBuilds = requireRole([UserRole.STAFF])(
  withResult(async (input: GetTheUsualInput): Promise<GetTheUsualOutput> => {
    const { customerId } = input

    // 获取该客户最近的 50 个完成状态的订单以供聚合
    const recentOrders = await prisma.sale_order.findMany({
      where: {
        customerId,
        status: 'DONE'
      },
      orderBy: {
        createdAt: 'desc'
      },
      take: 50,
      select: {
        id: true,
        buildTitle: true,
        pricingSnapshot: true
      }
    })

    if (recentOrders.length === 0) {
      return { list: [] }
    }

    // 内存聚合计算每个 buildTitle 的出现次数，并保留该分类下最新的订单用于 1-Tap Reorder
    const buildCounts = new Map<string, { count: number; latestOrder: typeof recentOrders[0] }>()

    for (const order of recentOrders) {
      const existing = buildCounts.get(order.buildTitle)
      if (existing) {
        existing.count += 1
      } else {
        buildCounts.set(order.buildTitle, { count: 1, latestOrder: order })
      }
    }

    // 按频次降序排序，取前 3 个最常点的
    const sortedBuilds = Array.from(buildCounts.values())
      .sort((a, b) => b.count - a.count)
      .slice(0, 3)

    const list: TheUsualItem[] = sortedBuilds.map(item => {
      const snap = item.latestOrder.pricingSnapshot as PricingSnapshotJson
      const ingredients: string[] = []
      
      if (snap?.base?.name) {
        ingredients.push(snap.base.name)
      }
      if (Array.isArray(snap?.toppings)) {
        snap.toppings.forEach(t => {
          if (t?.name) ingredients.push(t.name)
        })
      }

      return {
        orderId: item.latestOrder.id,
        buildTitle: item.latestOrder.buildTitle,
        ingredientsDesc: ingredients.join(', '),
        orderCount: item.count
      }
    })

    return { list }
  })
)

/**
 * 获取客户的历史订单时间线
 */
export const getCustomerOrderHistory = requireRole([UserRole.STAFF])(
  withResult(async (input: GetCustomerOrderHistoryInput): Promise<GetCustomerOrderHistoryOutput> => {
    const { customerId, page = 1, pageSize = 20 } = input
    const skip = (page - 1) * pageSize

    const [total, orders] = await Promise.all([
      prisma.sale_order.count({
        where: { customerId }
      }),
      prisma.sale_order.findMany({
        where: { customerId },
        orderBy: { createdAt: 'desc' },
        skip,
        take: pageSize,
        select: {
          id: true,
          orderNumber: true,
          status: true,
          createdAt: true,
          totalPrice: true,
          buildTitle: true,
          loyaltyPointsEarned: true,
          loyaltyPointsRedeemed: true
        }
      })
    ])

    const list: OrderHistoryItem[] = orders.map(order => ({
      id: order.id,
      orderNumber: order.orderNumber,
      status: order.status as OrderStatus,
      createdAt: order.createdAt.toISOString(),
      totalPrice: order.totalPrice.toNumber(),
      buildTitle: order.buildTitle,
      loyaltyPointsEarned: order.loyaltyPointsEarned,
      loyaltyPointsRedeemed: order.loyaltyPointsRedeemed
    }))

    return { list, total }
  })
)