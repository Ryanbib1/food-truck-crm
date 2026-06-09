'use server'

// ===== Enums =====
/** 模块状态：开发中(IN_DEVELOPMENT) | 活跃(ACTIVE) */
export type EtlModuleStatus = 'IN_DEVELOPMENT' | 'ACTIVE'

// ===== Data Structures =====
export interface EtlFeature {
  feature_id: string       // aggregated
  feature_name: string     // aggregated
}

// ===== Input / Output =====
export interface GetEtlStatusInput {}

export interface GetEtlStatusOutput {
  etl_status: EtlModuleStatus
  etl_features: EtlFeature[]
}

// ===== Imports =====
import prisma from '@/tools/prisma'
import {
  requireAuth, requireRole, getAuthContext, tryGetAuthContext,
  withResult, hashPassword, signToken, UserRole
} from '@/app/action_utils'

// ===== Actions =====
export const getEtlStatus = requireRole([UserRole.STAFF])(
  withResult(async (input: GetEtlStatusInput): Promise<GetEtlStatusOutput> => {
    // Validate authentication context for STAFF
    const { userId, role } = getAuthContext()

    // The page is currently in a scaffolding phase as per requirements.
    // Returning static placeholder data to render the "Currently in the Oven" UI.
    return {
      etl_status: 'IN_DEVELOPMENT',
      etl_features: [
        { feature_id: 'feature_1', feature_name: 'Automated Daily Revenue ETL' },
        { feature_id: 'feature_2', feature_name: 'Tax & Accounting CSV Exports' },
        { feature_id: 'feature_3', feature_name: 'Menu Performance Analytics' }
      ]
    }
  })
)
