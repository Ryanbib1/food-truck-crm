import prisma from '@/tools/prisma'
// 导入导出 Part 1: 
// ===== 【必须】从 BaseActionFun 导入并 re-export，照抄不要改 =====
import {
  UnauthorizedError,
  ForbiddenError,
  authStorage,
  parseTokenBase,
  runWithAuth,
  signToken,
  hashPassword,
  withResult,
} from '@/@base/BaseActionFun'

export {
  UnauthorizedError,
  ForbiddenError,
  runWithAuth,
  authStorage,
  signToken,
  hashPassword,
  withResult,
}
// ===== 【必须】导入导出结束 =====

// 导入导出 Part 2: 
// 从action_utils.type导入 AuthContext + **所有**定义的枚举类(Enums Definitions) 并re-export
import {
  UserRole,
  type AuthContext,
} from './action_utils.type'

export { UserRole } // 【必须】重新导出导出 re-export 已被定义的枚举类(Enums Definitions)
export type { AuthContext }
// 导入导出 Part 2 end

// ===== 内部方法 =====

/**
 * COT Reasoning for parseToken:
 * 1. UserRole enum has STAFF and ADMIN.
 * 2. Prisma schema table 'account_user' has a 'role' field with matching enum values (STAFF, ADMIN).
 * 3. Therefore, we query the 'account_user' table.
 */
export async function parseToken(token: string): Promise<AuthContext | null> {
  const payload = await parseTokenBase(token)
  if (!payload) return null
  
  const user = await prisma.account_user.findUnique({
    where: { id: payload.userId },
    select: {
      id: true,
      account: true,
      email: true,
      role: true,
      displayName: true,
      isActive: true,
    },
  })

  if (!user) return null

  return {
    userId: user.id,
    account: user.account,
    email: user.email,
    role: user.role as unknown as UserRole,
    displayName: user.displayName,
    isActive: user.isActive,
  }
}

// ===== 公共 API =====

export function requireAuth() {
  return <TArgs extends any[], TReturn>(
    fn: (...args: TArgs) => Promise<TReturn>
  ) => {
    return async (...args: TArgs): Promise<TReturn> => {
      const ctx = authStorage.getStore()
      if (!ctx) throw new UnauthorizedError('Please log in first')
      return fn(...args)
    }
  }
}

export function requireRole(
  roles: UserRole | UserRole[] | string | string[]
) {
  return <TArgs extends any[], TReturn>(
    fn: (...args: TArgs) => Promise<TReturn>
  ) => {
    return async (...args: TArgs): Promise<TReturn> => {
      const ctx = authStorage.getStore()
      if (!ctx) throw new UnauthorizedError('Please log in first')

      const allowedRoles = Array.isArray(roles) ? roles : [roles]
      if (!allowedRoles.map(String).includes(String(ctx.role))) {
        throw new ForbiddenError('Insufficient permissions to perform this action')
      }

      return fn(...args)
    }
  }
}

export function getAuthContext(): AuthContext {
  const ctx = authStorage.getStore()
  if (!ctx) throw new UnauthorizedError('Please log in first')
  return ctx
}

export function getUserId(): string {
  return getAuthContext().userId
}

export function getRole(): UserRole {
  return getAuthContext().role
}

export function tryGetAuthContext(): AuthContext | null {
  return (authStorage.getStore() as AuthContext) ?? null
}