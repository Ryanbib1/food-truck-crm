/**
 * 枚举中心 — 从 prisma/schema.prisma 自动生成
 * 运行: npx tsx scripts/generate-schema-meta.ts
 * ⚠️ 请勿手动修改，schema 变更后重新生成
 */

export const user_role = {
  STAFF: 'STAFF',
  ADMIN: 'ADMIN',
} as const
export type user_roleType = typeof user_role[keyof typeof user_role]

export const payment_method = {
  CASH: 'CASH',
  CREDIT_CARD: 'CREDIT_CARD',
  ZELLE: 'ZELLE',
} as const
export type payment_methodType = typeof payment_method[keyof typeof payment_method]

export const order_status = {
  TODO: 'TODO',
  IN_PROGRESS: 'IN_PROGRESS',
  DONE: 'DONE',
  CANCELLED: 'CANCELLED',
} as const
export type order_statusType = typeof order_status[keyof typeof order_status]

export const menu_item_category = {
  BASE: 'BASE',
  TOPPING: 'TOPPING',
} as const
export type menu_item_categoryType = typeof menu_item_category[keyof typeof menu_item_category]

export const stock_state = {
  IN_STOCK: 'IN_STOCK',
  OUT_OF_STOCK: 'OUT_OF_STOCK',
} as const
export type stock_stateType = typeof stock_state[keyof typeof stock_state]

/** 所有枚举名称列表 */
export const ALL_ENUMS = ['user_role', 'payment_method', 'order_status', 'menu_item_category', 'stock_state'] as const
