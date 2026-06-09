/**
 * Authentication type definitions
 * Platform: app
 */

// ===== Enum Definitions =====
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
  isActive: boolean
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
 * Wrapper that enforces authentication
 */
export declare function requireAuth(): <TArgs extends any[], TReturn>(
  fn: (...args: TArgs) => Promise<TReturn>
) => (...args: TArgs) => Promise<TReturn>;

/**
 * Wrapper that enforces specific roles
 * @param roles Supports enum values, arrays, or strings
 */
export declare function requireRole(
  roles: UserRole | UserRole[] | string | string[]
): <TArgs extends any[], TReturn>(
  fn: (...args: TArgs) => Promise<TReturn>
) => (...args: TArgs) => Promise<TReturn>;

/**
 * Get the authentication context for the current request
 */
export declare function getAuthContext(): AuthContext

/**
 * Get the current logged-in user ID
 */
export declare function getUserId(): string

/**
 * Get the current logged-in user role
 */
export declare function getRole(): UserRole

/**
 * Issue a JWT Token
 * @param userId User ID (UUID)
 * @param role User role
 * @param expiresIn Expiration time, defaults to 7 days
 */
export declare function signToken(
  userId: string,
  role: string,
  expiresIn?: string
): Promise<string>

/**
 * Password Hashing
 * @param password Plain text password
 * @returns Hashed password
 */
export declare function hashPassword(password: string): string

/**
 * Attempt to get the current authentication context without throwing
 * @returns AuthContext if logged in, otherwise null
 */
export declare function tryGetAuthContext(): AuthContext | null

/**
 * Standard response wrapper
 * Automatically handles try-catch and standardises output
 * 
 * @example
 * // Example: Updating order status (Restricted to Staff/Admin)
 * export const updateOrderStatus = requireAuth()(
 *   withResult(async (orderId: string, status: order_status) => {
 *     return await prisma.sale_order.update({
 *       where: { id: orderId },
 *       data: { status }
 *     })
 *   })
 * )
 *
 * @example
 * // Example: Creating a new sale order with relations
 * // Note: Uses relation syntax `connect` for Foreign Keys as per Schema definitions
 * export const createOrder = withResult(async (input: CreateOrderInput) => {
 *   const ctx = getAuthContext();
 *   const order = await prisma.sale_order.create({
 *     data: {
 *       orderNumber: input.orderNumber,
 *       paymentMethod: input.paymentMethod,
 *       subtotalPrice: input.subtotalPrice,
 *       totalPrice: input.totalPrice,
 *       buildTitle: input.buildTitle,
 *       pricingSnapshot: input.pricingSnapshot,
 *       // Connect relations using ID
 *       createdBy: { connect: { id: ctx.userId } },
 *       customer: input.customerId ? { connect: { id: input.customerId } } : undefined,
 *       // Nested items creation
 *       items: {
 *         create: input.items.map(item => ({
 *           itemName: item.itemName,
 *           category: item.category,
 *           unitPrice: item.unitPrice,
 *           quantity: item.quantity,
 *           lineTotalPrice: item.lineTotalPrice,
 *           menuItem: item.menuItemId ? { connect: { id: item.menuItemId } } : undefined
 *         }))
 *       }
 *     }
 *   })
 *   return order
 * })
 */
export declare function withResult<TArgs extends any[], TData>(
  fn: (...args: TArgs) => Promise<TData>
): (
  ...args: TArgs
) => Promise<TData>