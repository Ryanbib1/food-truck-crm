'use server'

// ===== Enums =====
/** User Role: Staff(STAFF) | Admin(ADMIN) */
export type AppStaffLogin_Role = 'STAFF' | 'ADMIN'

// ===== Data Structures =====
export interface AppStaffLogin_SessionData {
  token: string         // aggregated
  user_id: string       // data-from: account_user-id
  user_name: string     // data-from: account_user-displayName
  user_role: AppStaffLogin_Role // data-from: account_user-role
}

// ===== Input / Output =====
export interface AppStaffLogin_SubmitInput {
  login_account: string
  login_password: string
  login_role: AppStaffLogin_Role
}

export interface AppStaffLogin_SubmitOutput {
  session: AppStaffLogin_SessionData
}

// ===== Imports =====
import prisma from '@/tools/prisma'
import {
  withResult,
  hashPassword,
  signToken
} from '@/app/action_utils'

// ===== Actions =====

/**
 * Main action for staff login
 * Accessible by GUEST (no requireAuth wrapper)
 */
export const submitStaffLogin = withResult(
  async (input: AppStaffLogin_SubmitInput): Promise<AppStaffLogin_SubmitOutput> => {
    // 1. Frontend constraints check
    if (input.login_role !== 'STAFF') {
      throw new Error('Unauthorised role selection. Only STAFF access is permitted on the POS terminal.')
    }

    if (!input.login_account || !input.login_password) {
      throw new Error('Please enter both account and password.')
    }

    // 2. Hash password for comparison
    const hashedPassword = hashPassword(input.login_password)
    
    // Normalize email input to lowercase in case it's an email being used as account
    const normalizedAccountInput = input.login_account.trim()
    const lowercaseAccountInput = normalizedAccountInput.toLowerCase()

    // 3. Query the user by account ID or Email
    const user = await prisma.account_user.findFirst({
      where: {
        OR: [
          { account: normalizedAccountInput },
          { email: lowercaseAccountInput }
        ]
      }
    })

    // 4. Validate existence and credentials
    if (!user || user.password !== hashedPassword) {
      throw new Error('Invalid account or password. Please try again.')
    }

    // 5. Domain logic validation: Role Check
    if (user.role !== 'STAFF') {
      throw new Error('Unauthorised access. This portal is strictly for staff members.')
    }

    // 6. Domain logic validation: Active Status Check
    if (!user.isActive) {
      throw new Error('This account has been deactivated. Please contact an administrator.')
    }

    // 7. Generate Session Token
    const token = await signToken(user.id, user.role)

    // 8. Return structured session data
    return {
      session: {
        token,
        user_id: user.id,
        user_name: user.displayName,
        user_role: user.role as AppStaffLogin_Role
      }
    }
  }
)
