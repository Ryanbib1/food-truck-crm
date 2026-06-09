'use server'

// ===== Enums =====
/** 支付偏好：现金(CASH) | 信用卡(CREDIT_CARD) | Zelle(ZELLE) */
export type PaymentMethod = 'CASH' | 'CREDIT_CARD' | 'ZELLE'

/** 快速筛选：全部(ALL) | 奖励就绪(REWARD_READY) | 最近访问(RECENT_VISITORS) | 饮食偏好(DIETARY_NOTES) */
export type QuickFilterType = 'ALL' | 'REWARD_READY' | 'RECENT_VISITORS' | 'DIETARY_NOTES'

// ===== Data Structures =====
export interface AppCustomerListItem {
  customer_id: string                              // data-from: customer-id
  customer_name: string                            // data-from: customer-name
  customer_phone: string                           // data-from: customer-phone
  customer_loyaltyPoints: number                   // data-from: customer-loyaltyPoints
  customer_visitCount: number                      // data-from: customer-visitCount
  customer_lastVisitAt: string | null              // data-from: customer-lastVisitAt
  customer_paymentPreference: PaymentMethod | null // data-from: customer-paymentPreference
  customer_dietaryTags: string[] | null            // data-from: customer-dietaryTags | data-comment: 饮食标签数组
  customer_dietaryNotesText: string | null         // data-from: customer-dietaryNotesText
}

// ===== Input / Output =====
export interface GetAppCustomerListInput {
  searchQuery?: string
  quickFilter?: QuickFilterType
  paymentPreference?: PaymentMethod
  page?: number
  pageSize?: number
}

export interface GetAppCustomerListOutput {
  list: AppCustomerListItem[]
  total: number
  rewardThreshold: number // aggregated: fallback threshold for frontend to highlight reward ready status
}

// ===== Imports =====
import prisma from '@/tools/prisma'
import {
  requireRole,
  withResult,
  UserRole
} from '@/app/action_utils'

// ===== Actions =====
export const getAppCustomerList = requireRole([UserRole.STAFF])(
  withResult(async (input: GetAppCustomerListInput): Promise<GetAppCustomerListOutput> => {
    const page = input.page && input.page > 0 ? input.page : 1
    const pageSize = input.pageSize && input.pageSize > 0 ? input.pageSize : 20
    const skip = (page - 1) * pageSize
    const take = pageSize
    
    // Fallback threshold since loyalty_programme config is not explicitly available in current schema context
    const REWARD_THRESHOLD = 100 

    const AND: Array<Record<string, unknown>> = []

    if (input.searchQuery) {
      // 按照领域约束：搜索时先把输入中的非数字移除，再进行匹配手机号
      const cleanPhone = input.searchQuery.replace(/\D/g, '')
      const searchOr: Array<Record<string, unknown>> = [
        { name: { contains: input.searchQuery } }
      ]
      
      if (cleanPhone) {
        searchOr.push({ phone: { contains: cleanPhone } })
      }
      
      AND.push({ OR: searchOr })
    }

    if (input.paymentPreference) {
      AND.push({ paymentPreference: input.paymentPreference })
    }

    let orderBy: Record<string, string> = { updatedAt: 'desc' }

    if (input.quickFilter === 'REWARD_READY') {
      AND.push({ loyaltyPoints: { gte: REWARD_THRESHOLD } })
    } else if (input.quickFilter === 'RECENT_VISITORS') {
      AND.push({ lastVisitAt: { not: null } })
      orderBy = { lastVisitAt: 'desc' }
    } else if (input.quickFilter === 'DIETARY_NOTES') {
      AND.push({
        OR: [
          { dietaryNotesText: { not: null } },
          { dietaryTags: { not: null } }
        ]
      })
    }

    const where = AND.length > 0 ? { AND } : {}

    const [total, customers] = await Promise.all([
      prisma.customer.count({ where }),
      prisma.customer.findMany({
        where,
        orderBy,
        skip,
        take,
        select: {
          id: true,
          name: true,
          phone: true,
          loyaltyPoints: true,
          visitCount: true,
          lastVisitAt: true,
          paymentPreference: true,
          dietaryTags: true,
          dietaryNotesText: true,
        }
      })
    ])

    const list: AppCustomerListItem[] = customers.map(c => ({
      customer_id: c.id,
      customer_name: c.name,
      customer_phone: c.phone,
      customer_loyaltyPoints: c.loyaltyPoints,
      customer_visitCount: c.visitCount,
      customer_lastVisitAt: c.lastVisitAt ? c.lastVisitAt.toISOString() : null,
      customer_paymentPreference: c.paymentPreference as PaymentMethod | null,
      customer_dietaryTags: (c.dietaryTags as string[]) || null,
      customer_dietaryNotesText: c.dietaryNotesText,
    }))

    return {
      list,
      total,
      rewardThreshold: REWARD_THRESHOLD
    }
  })
)
