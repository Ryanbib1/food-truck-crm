'use server'

// ===== Enums =====
// (No custom enums required for this specific page, using UserRole from action_utils)

// ===== Data Structures =====
export interface AdminSessionUser {
  user_id: string          // data-from: account_user-id
  user_account: string     // data-from: account_user-account
  user_displayName: string // data-from: account_user-displayName
  user_role: string        // data-from: account_user-role
}

// ===== Input / Output =====
export interface AdminLoginInput {
  account_account: string
  account_password: string
}

export interface AdminLoginOutput {
  token: string
  user: AdminSessionUser
}

// ===== Imports =====
import prisma from '@/tools/prisma'
import {
  withResult,
  hashPassword,
  signToken,
  UserRole
} from '@/backend/action_utils'

// ===== Actions =====
export const loginAdmin = withResult(
  async (input: AdminLoginInput): Promise<AdminLoginOutput> => {
    const { account_account, account_password } = input

    // 1. Find user by exact account match
    const user = await prisma.account_user.findUnique({
      where: {
        account: account_account
      }
    })

    if (!user) {
      throw new Error('Invalid account or password.')
    }

    // 2. Validate password
    const hashedInputPassword = hashPassword(account_password)
    if (user.password !== hashedInputPassword) {
      throw new Error('Invalid account or password.')
    }

    // 3. Check active status
    if (!user.isActive) {
      throw new Error('This account has been deactivated. Please contact system support.')
    }

    // 4. Check role constraints (Backend Web Admin only allows ADMIN)
    if (user.role !== UserRole.ADMIN) {
      throw new Error('Unauthorised access. Authorised management personnel only.')
    }

    // 5. Generate JWT Token
    const token = await signToken(user.id, user.role)

    // 6. Return session payload
    return {
      token,
      user: {
        user_id: user.id,
        user_account: user.account,
        user_displayName: user.displayName,
        user_role: user.role
      }
    }
  }
)
