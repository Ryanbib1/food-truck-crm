'use server'

// ===== Enums =====
/** 
 * 反馈模块状态（当前处于建设期占位，无实际数据库枚举）
 */

// ===== Data Structures =====
export interface FeedbackStats {
  unread_count: number          // aggregated
  average_rating: number | null // aggregated
}

// ===== Input / Output =====
export interface GetFeedbackStatsOutput {
  stats: FeedbackStats
}

// ===== Imports =====
import prisma from '@/tools/prisma'
import {
  requireAuth, 
  requireRole, 
  getAuthContext, 
  tryGetAuthContext,
  withResult, 
  hashPassword, 
  signToken, 
  UserRole
} from '@/app/action_utils'

// ===== Actions =====

/**
 * 获取反馈统计数据
 * 当前页面（A09）处于 Scaffolding 占位阶段，数据库尚未创建反馈（Feedback）实体。
 * 该接口返回静态结构以供前端渲染头部占位指示器（Stats Row Shell）。
 */
export const getFeedbackStats = requireRole([UserRole.STAFF])(
  withResult(async (): Promise<GetFeedbackStatsOutput> => {
    // 校验操作者身份（要求 STAFF 权限）
    const { userId, role } = getAuthContext()

    // 返回静态占位统计，对应 "0 Unread" 与 "Rating: --" 需求
    return {
      stats: {
        unread_count: 0,
        average_rating: null
      }
    }
  })
)
