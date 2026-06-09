'use server'

// ===== Enums =====
// No specific enums required to be exported for this page's form.

// ===== Data Structures =====
// No complex list or detail data structures required for this pure registration page.

// ===== Input / Output =====
export interface RegisterAdminInput {
  account: string
  displayName: string
  email: string
  phone?: string | null
  password: string
}

export interface RegisterAdminOutput {
  success: boolean
  accountId: string // data-from: account_user-id
}

// ===== Imports =====
import prisma from '@/tools/prisma'
import { withResult, hashPassword } from '@/backend/action_utils'

// ===== Actions =====
/**
 * Action: registerAdmin
 * Description: Registers a new Master POS & CRM Administrator account.
 * Authentication: GUEST (No auth required)
 */
export const registerAdmin = withResult(
  async (input: RegisterAdminInput): Promise<RegisterAdminOutput> => {
    // 1. Data Normalisation based on domain constraints
    const normalizedEmail = input.email.toLowerCase()
    // Strip all non-digit characters for phone numbers
    const normalizedPhone = input.phone ? input.phone.replace(/\D/g, '') : null

    // 2. Uniqueness Validation
    const existingUser = await prisma.account_user.findFirst({
      where: {
        OR: [
          { account: input.account },
          { email: normalizedEmail }
        ]
      }
    })

    if (existingUser) {
      if (existingUser.account === input.account) {
        throw new Error('This account username is already in use. Please choose another.')
      }
      if (existingUser.email === normalizedEmail) {
        throw new Error('This email address is already registered. Please use a different one or log in.')
      }
      throw new Error('Account or email is already in use.')
    }

    // 3. Entity Creation
    const newUser = await prisma.account_user.create({
      data: {
        account: input.account,
        displayName: input.displayName,
        email: normalizedEmail,
        phone: normalizedPhone,
        password: hashPassword(input.password),
        role: 'ADMIN', // Strictly enforced as ADMIN for this registration point
        isActive: true // New accounts are active by default
      }
    })

    return {
      success: true,
      accountId: newUser.id
    }
  }
)
