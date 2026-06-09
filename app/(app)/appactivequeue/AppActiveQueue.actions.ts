'use server'

// ===== Enums =====
// No specific enums required for this placeholder page.

// ===== Data Structures =====
export interface QueueContextData {
  active_staff_count: number   // aggregated
  shift_name: string           // aggregated/mocked (derived from time)
  queue_status: string         // aggregated/mocked (fixed state for phase one)
}

// ===== Input / Output =====
export interface GetQueueContextOutput {
  context: QueueContextData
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
 * Gets the operational context for the Active Queue page.
 * Provides dynamic staff count and contextual shift data for the header.
 */
export const getQueueContext = requireRole([UserRole.STAFF])(
  withResult(async (): Promise<GetQueueContextOutput> => {
    // Count active staff members currently registered in the system
    const activeStaffCount = await prisma.account_user.count({
      where: {
        role: 'STAFF',
        isActive: true,
      },
    })

    // Derive a contextual shift name based on server time
    // This provides a realistic placeholder for "Shift: Lunch Rush" as requested
    const hour = new Date().getHours()
    let shiftName = 'Day Shift'
    if (hour < 11) {
      shiftName = 'Morning Prep'
    } else if (hour >= 11 && hour < 15) {
      shiftName = 'Lunch Rush'
    } else if (hour >= 15 && hour < 18) {
      shiftName = 'Afternoon Lull'
    } else {
      shiftName = 'Dinner Rush'
    }

    return {
      context: {
        active_staff_count: activeStaffCount > 0 ? activeStaffCount : 1, // Fallback to 1 to avoid "0 Staff" logically for an active user
        shift_name: shiftName,
        queue_status: 'Warming Up', // Explicitly requested by page design: "Status Pill: Warming Up"
      }
    }
  })
)
