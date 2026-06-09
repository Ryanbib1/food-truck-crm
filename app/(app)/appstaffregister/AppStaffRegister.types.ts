'use server'

// ===== Enums =====
// No specific custom enums required for this registration payload.
// We will strictly use the domain-constrained 'STAFF' role internally.

// ===== Data Structures =====
export interface RegisteredStaffItem {
  account_user_id: string       // data-from: account_user-id
  account_user_account: string  // data-from: account_user-account
  account_user_email: string    // data-from: account_user-email
}

// ===== Input / Output =====
export interface RegisterStaffInput {
  account_user_displayName: string
  account_user_account: string
  account_user_email: string
  account_user_password: string
}

export interface RegisterStaffOutput {
  user: RegisteredStaffItem
}

// ===== Imports =====
import prisma from '@/tools/prisma'
import { withResult, hashPassword } from '@/app/action_utils'

// ===== Actions =====

/**
 * Register a new STAFF account.
 * Accessible by GUESTS. Automatically enforces the STAFF role and isActive=true.
 */
export const registerStaffAccount = withResult(
  async (input: RegisterStaffInput): Promise<RegisterStaffOutput> => {
    // 1. Basic Validation
    if (
      !input.account_user_displayName?.trim() ||
      !input.account_user_account?.trim() ||
      !input.account_user_email?.trim() ||
      !input.account_user_password
    ) {
      throw new Error('Please complete all required fields.')
    }

    // 2. Data Normalisation
    const normalizedEmail = input.account_user_email.trim().toLowerCase()
    const normalizedAccount = input.account_user_account.trim()
    const displayName = input.account_user_displayName.trim()

    // 3. Check for unique constraints (Username)
    const existingAccount = await prisma.account_user.findUnique({
      where: { account: normalizedAccount },
      select: { id: true }
    })
    if (existingAccount) {
      throw new Error('This username is already taken. Please choose another.')
    }

    // 4. Check for unique constraints (Email)
    const existingEmail = await prisma.account_user.findUnique({
      where: { email: normalizedEmail },
      select: { id: true }
    })
    if (existingEmail) {
      throw new Error('This email address is already registered.')
    }

    // 5. Hash the password securely
    const hashedPassword = hashPassword(input.account_user_password)

    // 6. Create the account (Enforcing STAFF role and active status per domain rules)
    const newUser = await prisma.account_user.create({
      data: {
        displayName: displayName,
        account: normalizedAccount,
        email: normalizedEmail,
        password: hashedPassword,
        role: 'STAFF', // Domain rule: Only STAFF accounts can be created here
        isActive: true // Domain rule: New accounts default to active
      },
      select: {
        id: true,
        account: true,
        email: true
      }
    })

    // 7. Return the successful creation payload
    return {
      user: {
        account_user_id: newUser.id,
        account_user_account: newUser.account,
        account_user_email: newUser.email
      }
    }
  }
)
