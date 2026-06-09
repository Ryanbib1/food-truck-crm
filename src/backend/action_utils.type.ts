/**
 * Authentication type definitions
 * Platform: backend
 */

// ===== Enum Definitions =====

/**
 * User roles defined in the system
 */
export enum UserRole {
  STAFF = 'STAFF',
  ADMIN = 'ADMIN'
}

// ===== Type Definitions =====

export interface AuthContext {
  userId: string
  account: string
  email: string
  role: UserRole
  displayName: string
}

/**
 * 401 Unauthorized Error
 */
export class UnauthorizedError extends Error {
  readonly statusCode = 401
  constructor(message = 'Please log in first') {
    super(message)
    this.name = 'UnauthorizedError'
    Object.setPrototypeOf(this, UnauthorizedError.prototype)
  }
}

/**
 * 403 Forbidden Error
 */
export class ForbiddenError extends Error {
  readonly statusCode = 403
  constructor(message = 'Insufficient permissions to perform this action') {
    super(message)
    this.name = 'ForbiddenError'
    Object.setPrototypeOf(this, ForbiddenError.prototype)
  }
}

// ===== Auth Method Signatures =====

/**
 * Wrapper to enforce authentication
 */
export declare function requireAuth(): <TArgs extends any[], TReturn>(
  fn: (...args: TArgs) => Promise<TReturn>
) => (...args: TArgs) => Promise<TReturn>;

/**
 * Wrapper to enforce specific roles
 * @param roles Supported enum values or strings, e.g., UserRole.ADMIN or 'ADMIN'
 */
export declare function requireRole(
  roles: UserRole | UserRole[] | string | string[]
): <TArgs extends any[], TReturn>(
  fn: (...args: TArgs) => Promise<TReturn>
) => (...args: TArgs) => Promise<TReturn>;

/**
 * Retrieves the authentication context for the current request
 */
export declare function getAuthContext(): AuthContext

/**
 * Retrieves the current logged-in user ID
 */
export declare function getUserId(): string

/**
 * Retrieves the current logged-in user role
 */
export declare function getRole(): UserRole

/**
 * Issues a JWT Token
 * @param userId User ID
 * @param role User role
 * @param expiresIn Expiration time, defaults to 7 days
 */
export declare function signToken(
  userId: string,
  role: string,
  expiresIn?: string
): Promise<string>

/**
 * Password hashing
 * @param password Plain text password
 * @returns SHA256 hashed password
 */
export declare function hashPassword(password: string): string

/**
 * Attempts to get the current authentication context without throwing
 * @returns AuthContext if logged in, otherwise null
 */
export declare function tryGetAuthContext(): AuthContext | null

/**
 * Standard response wrapper
 * Automatically handles try-catch
 * 
 * @example
 * // Admin-only action: Deleting a menu item
 * export const deleteMenuItem = requireRole(UserRole.ADMIN)(
 *   withResult(async (id: string) => {
 *     await prisma.menu_item.delete({ where: { id } })
 *     return { success: true }
 *   })
 * )
 *
 * @example
 * // Staff/Admin action: Creating an order with relations
 * // Note: For create/update, use the connect syntax for relations.
 * export const createOrder = requireAuth()(
 *   withResult(async (input: { customerId?: string, items: any[], total: number }) => {
 *     const order = await prisma.sale_order.create({
 *       data: {
 *         orderNumber: `ORD-${Date.now()}`,
 *         status: 'TODO',
 *         paymentMethod: 'CASH',
 *         subtotalPrice: input.total,
 *         totalPrice: input.total,
 *         buildTitle: "New Order",
 *         pricingSnapshot: {},
 *         createdBy: { connect: { id: getUserId() } },
 *         ...(input.customerId && { customer: { connect: { id: input.customerId } } })
 *       }
 *     })
 *     return { id: order.id }
 *   })
 * )
 */
export declare function withResult<TArgs extends any[], TData>(
  fn: (...args: TArgs) => Promise<TData>
): (
  ...args: TArgs
) => Promise<TData>