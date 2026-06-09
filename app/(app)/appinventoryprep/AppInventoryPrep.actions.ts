'use server'

// ===== Enums =====
// No dynamic enums required for this static placeholder page

// ===== Data Structures =====
// No complex data structures required for this static placeholder page

// ===== Input / Output =====
export interface GetInventoryPrepPlaceholderOutput {
  is_placeholder: boolean
  module_status: string
}

// ===== Imports =====
import prisma from '@/tools/prisma'
import {
  requireRole, getAuthContext, withResult, UserRole
} from '@/app/action_utils'

// ===== Actions =====
/**
 * Action to verify STAFF access and provide static placeholder status.
 * Note: As per requirements, the Inventory Prep page is currently a static UI shell 
 * for future workflows, so no database queries are performed here.
 */
export const getInventoryPrepPlaceholderData = requireRole([UserRole.STAFF])(
  withResult(async (): Promise<GetInventoryPrepPlaceholderOutput> => {
    // Acknowledge auth context just to ensure it's valid
    const { userId, role } = getAuthContext()
    
    return {
      is_placeholder: true,
      module_status: 'UNDER_CONSTRUCTION'
    }
  })
)
