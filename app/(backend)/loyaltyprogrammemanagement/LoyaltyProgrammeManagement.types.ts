'use server'

// ===== Enums =====
/** 过滤状态：全部(ALL) | 可兑换(REDEEMABLE) */
export type CustomerFilter = 'ALL' | 'REDEEMABLE'

/** 奖励状态：不可用(NOT_AVAILABLE) | 可兑换(REDEEMABLE) */
export type CustomerRewardState = 'NOT_AVAILABLE' | 'REDEEMABLE'

/** 调整类型：增加(ADD) | 扣减(DEDUCT) */
export type AdjustmentType = 'ADD' | 'DEDUCT'

// ===== Data Structures =====
export interface RewardMeta {
  type?: string
  applicableCategory?: string
  maxFreeItems?: number
}

export interface ProgrammeItem {
  programme_id: string                // data-from: loyalty_programme-id
  points_per_completed_order: number  // data-from: loyalty_programme-pointsPerCompletedOrder
  reward_points_cost: number          // data-from: loyalty_programme-rewardPointsCost
  reward_description: string          // data-from: loyalty_programme-rewardDescription
  is_active: boolean                  // data-from: loyalty_programme-isActive
  reward_meta: RewardMeta | null      // data-from: loyalty_programme-rewardMeta
}

export interface CustomerLoyaltyItem {
  customer_id: string                 // data-from: customer-id
  customer_name: string               // data-from: customer-name
  customer_phone: string              // data-from: customer-phone
  loyalty_points: number              // data-from: customer-loyaltyPoints
  reward_progress: number             // aggregated
  reward_state: CustomerRewardState   // aggregated
}

// ===== Input / Output =====
export interface GetProgrammeInput {
  programme_id?: string
}

export interface UpdateProgrammeInput {
  programme_id: string
  points_per_completed_order: number
  reward_points_cost: number
  reward_description: string
}

export interface GetCustomerLoyaltyListInput {
  keyword?: string
  filter_state?: CustomerFilter
  page?: number
  page_size?: number
}

export interface GetCustomerLoyaltyListOutput {
  list: CustomerLoyaltyItem[]
  total: number
}

export interface AdjustPointsInput {
  customer_id: string
  adjustment_type: AdjustmentType
  amount: number
  reason_detail: string
}

export interface GetCustomerByIdInput {
  customer_id: string
}

// ===== Imports =====
import prisma from '@/tools/prisma'
import {
  requireRole,
  withResult,
  UserRole
} from '@/backend/action_utils'

// ===== Actions =====

export const getLoyaltyProgramme = requireRole([UserRole.ADMIN])(
  withResult(async (input?: GetProgrammeInput): Promise<ProgrammeItem> => {
    let programme;
    if (input?.programme_id) {
      programme = await prisma.loyalty_programme.findUnique({
        where: { id: input.programme_id }
      })
    } else {
      programme = await prisma.loyalty_programme.findFirst({
        where: { isActive: true }
      })
    }

    if (!programme) {
      throw new Error('Loyalty programme not found')
    }

    return {
      programme_id: programme.id,
      points_per_completed_order: programme.pointsPerCompletedOrder,
      reward_points_cost: programme.rewardPointsCost,
      reward_description: programme.rewardDescription,
      is_active: programme.isActive,
      reward_meta: (programme.rewardMeta as unknown as RewardMeta) || null
    }
  })
)

export const updateLoyaltyProgramme = requireRole([UserRole.ADMIN])(
  withResult(async (input: UpdateProgrammeInput): Promise<ProgrammeItem> => {
    if (input.reward_points_cost <= 0) {
      throw new Error('Reward points cost must be a positive integer')
    }
    if (input.points_per_completed_order < 0) {
      throw new Error('Points per completed order must be a non-negative integer')
    }

    const updated = await prisma.loyalty_programme.update({
      where: { id: input.programme_id },
      data: {
        pointsPerCompletedOrder: input.points_per_completed_order,
        rewardPointsCost: input.reward_points_cost,
        rewardDescription: input.reward_description
      }
    })

    return {
      programme_id: updated.id,
      points_per_completed_order: updated.pointsPerCompletedOrder,
      reward_points_cost: updated.rewardPointsCost,
      reward_description: updated.rewardDescription,
      is_active: updated.isActive,
      reward_meta: (updated.rewardMeta as unknown as RewardMeta) || null
    }
  })
)

export const getCustomerLoyaltyList = requireRole([UserRole.ADMIN])(
  withResult(async (input: GetCustomerLoyaltyListInput): Promise<GetCustomerLoyaltyListOutput> => {
    const activeProgramme = await prisma.loyalty_programme.findFirst({
      where: { isActive: true }
    })
    
    if (!activeProgramme) {
      throw new Error('Active loyalty programme not found')
    }

    const rewardCost = activeProgramme.rewardPointsCost
    
    const page = input.page && input.page > 0 ? input.page : 1
    const pageSize = input.page_size && input.page_size > 0 ? input.page_size : 20
    const skip = (page - 1) * pageSize

    let whereClause: any = {}

    if (input.keyword && input.keyword.trim() !== '') {
      const cleanKeyword = input.keyword.replace(/[\s\-\(\)]/g, '')
      const orConditions: any[] = [{ name: { contains: input.keyword } }]
      if (cleanKeyword.length > 0) {
        orConditions.push({ phone: { contains: cleanKeyword } })
      }
      whereClause.OR = orConditions
    }

    if (input.filter_state === 'REDEEMABLE') {
      whereClause.loyaltyPoints = { gte: rewardCost }
    }

    const [total, customers] = await Promise.all([
      prisma.customer.count({ where: whereClause }),
      prisma.customer.findMany({
        where: whereClause,
        skip,
        take: pageSize,
        orderBy: { updatedAt: 'desc' }
      })
    ])

    const list = customers.map(c => {
      const progress = Math.min(Math.floor((c.loyaltyPoints / rewardCost) * 100), 100)
      const state: CustomerRewardState = c.loyaltyPoints >= rewardCost ? 'REDEEMABLE' : 'NOT_AVAILABLE'
      
      return {
        customer_id: c.id,
        customer_name: c.name,
        customer_phone: c.phone,
        loyalty_points: c.loyaltyPoints,
        reward_progress: progress,
        reward_state: state
      }
    })

    return { list, total }
  })
)

export const adjustCustomerLoyaltyPoints = requireRole([UserRole.ADMIN])(
  withResult(async (input: AdjustPointsInput): Promise<{ success: true }> => {
    if (!input.amount || input.amount <= 0) {
      throw new Error('Adjustment amount must be greater than 0')
    }

    const diff = input.adjustment_type === 'ADD' ? input.amount : -input.amount

    await prisma.$transaction(async (tx) => {
      const customer = await tx.customer.findUnique({
        where: { id: input.customer_id }
      })

      if (!customer) {
        throw new Error('Customer not found')
      }

      const balanceAfter = customer.loyaltyPoints + diff
      if (balanceAfter < 0) {
        throw new Error('Customer loyalty points cannot be negative')
      }

      await tx.customer.update({
        where: { id: input.customer_id },
        data: { loyaltyPoints: balanceAfter }
      })

      await tx.loyalty_ledger.create({
        data: {
          customerId: input.customer_id,
          changePoints: diff,
          balanceAfter: balanceAfter,
          reasonCode: 'MANUAL_ADJUST',
          reasonDetail: input.reason_detail,
          orderId: null
        }
      })
    })

    return { success: true }
  })
)

export const getCustomerLoyaltyById = requireRole([UserRole.ADMIN])(
  withResult(async (input: GetCustomerByIdInput): Promise<CustomerLoyaltyItem> => {
    const activeProgramme = await prisma.loyalty_programme.findFirst({
      where: { isActive: true }
    })
    
    if (!activeProgramme) {
      throw new Error('Active loyalty programme not found')
    }

    const rewardCost = activeProgramme.rewardPointsCost

    const customer = await prisma.customer.findUnique({
      where: { id: input.customer_id }
    })

    if (!customer) {
      throw new Error('Customer not found')
    }

    const progress = Math.min(Math.floor((customer.loyaltyPoints / rewardCost) * 100), 100)
    const state: CustomerRewardState = customer.loyaltyPoints >= rewardCost ? 'REDEEMABLE' : 'NOT_AVAILABLE'

    return {
      customer_id: customer.id,
      customer_name: customer.name,
      customer_phone: customer.phone,
      loyalty_points: customer.loyaltyPoints,
      reward_progress: progress,
      reward_state: state
    }
  })
)
