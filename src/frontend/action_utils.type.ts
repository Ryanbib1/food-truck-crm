/**
 * Authentication type definitions
 * Platform: frontend
 * 
 * This project has no login page; user authentication is not required.
 * Only the withResult wrapper is retained.
 */

/**
 * Standard response wrapper
 * Automatically handles try-catch and serves as the type source for Server Actions.
 * 
 * @example
 * // Note: When performing create/update operations, if the Schema defines a @relation for a FK,
 * // you must use the relation syntax `xxx: { connect: { id } }` rather than assigning the scalar FK directly.
 * // Scalar FKs are only used in `where` clauses or when the relation is not defined in the schema.
 * export const createSaleOrder = withResult(async (input: { 
 *   customerId: string; 
 *   staffId: string; 
 *   buildTitle: string; 
 *   totalPrice: number 
 * }) => {
 *   const order = await prisma.sale_order.create({
 *     data: {
 *       orderNumber: `ORD-${Date.now()}`,
 *       buildTitle: input.buildTitle,
 *       paymentMethod: 'CASH', // From payment_method enum
 *       subtotalPrice: input.totalPrice,
 *       totalPrice: input.totalPrice,
 *       pricingSnapshot: {}, // Required Json field
 *       customer: { connect: { id: input.customerId } },
 *       createdBy: { connect: { id: input.staffId } },
 *     }
 *   });
 *   return { id: order.id };
 * });
 * 
 * @example
 * export const updateStockState = withResult(async (id: string, state: 'IN_STOCK' | 'OUT_OF_STOCK') => {
 *   const updatedItem = await prisma.menu_item.update({
 *     where: { id },
 *     data: { stockState: state }
 *   });
 *   return updatedItem;
 * });
 */
export declare function withResult<TArgs extends any[], TData>(
  fn: (...args: TArgs) => Promise<TData>
): (...args: TArgs) => Promise<TData>;