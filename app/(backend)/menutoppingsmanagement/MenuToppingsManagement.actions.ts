'use server'

// ===== Enums =====
/** 菜单分类：主食(BASE) | 配料(TOPPING) */
export type MenuItemCategory = 'BASE' | 'TOPPING'

/** 库存状态：有货(IN_STOCK) | 缺货(OUT_OF_STOCK) */
export type StockState = 'IN_STOCK' | 'OUT_OF_STOCK'

// ===== Data Structures =====
export interface MenuItem {
  id: string                // data-from: menu_item-id
  name: string              // data-from: menu_item-name
  category: MenuItemCategory // data-from: menu_item-category
  price: number             // data-from: menu_item-price
  stockState: StockState    // data-from: menu_item-stockState
  isPremiumReward: boolean  // data-from: menu_item-isPremiumReward
  usageCount: number        // aggregated
}

// ===== Input / Output =====
export interface GetMenuItemsInput {
  category?: MenuItemCategory
  searchQuery?: string
  page?: number
  pageSize?: number
}

export interface GetMenuItemsOutput {
  items: MenuItem[]
  totalCount: number
}

export interface CreateMenuItemInput {
  name: string
  category: MenuItemCategory
  price: number
  stockState: StockState
  isPremiumReward: boolean
}

export interface CreateMenuItemOutput {
  id: string
}

export interface UpdateMenuItemInput {
  id: string
  name: string
  category: MenuItemCategory
  price: number
  stockState: StockState
  isPremiumReward: boolean
}

export interface UpdateMenuItemOutput {
  success: boolean
}

export interface DeleteMenuItemInput {
  id: string
}

export interface DeleteMenuItemOutput {
  success: boolean
}

// ===== Imports =====
import prisma from '@/tools/prisma'
import {
  requireRole,
  withResult,
  UserRole
} from '@/backend/action_utils'

// ===== Actions =====

/**
 * Retrieve a paginated list of menu items with their historical usage count.
 * Accessible only by ADMIN.
 */
export const getMenuItems = requireRole([UserRole.ADMIN])(
  withResult(async (input: GetMenuItemsInput): Promise<GetMenuItemsOutput> => {
    const { category, searchQuery, page = 1, pageSize = 20 } = input
    const skip = (page - 1) * pageSize
    const take = pageSize

    const whereClause: any = {}

    if (category) {
      whereClause.category = category.toUpperCase()
    }

    if (searchQuery && searchQuery.trim() !== '') {
      whereClause.name = {
        contains: searchQuery.trim()
      }
    }

    const [totalCount, rawItems] = await Promise.all([
      prisma.menu_item.count({ where: whereClause }),
      prisma.menu_item.findMany({
        where: whereClause,
        skip,
        take,
        orderBy: { name: 'asc' },
        include: {
          _count: {
            select: { orderItems: true }
          }
        }
      })
    ])

    const items: MenuItem[] = rawItems.map((item) => ({
      id: item.id,
      name: item.name,
      category: item.category as MenuItemCategory,
      price: item.price.toNumber(),
      stockState: item.stockState as StockState,
      isPremiumReward: item.isPremiumReward,
      usageCount: item._count.orderItems
    }))

    return {
      items,
      totalCount
    }
  })
)

/**
 * Create a new menu item.
 * Accessible only by ADMIN.
 */
export const createMenuItem = requireRole([UserRole.ADMIN])(
  withResult(async (input: CreateMenuItemInput): Promise<CreateMenuItemOutput> => {
    const { name, category, price, stockState, isPremiumReward } = input

    if (price < 0) {
      throw new Error('Price cannot be negative.')
    }

    // Ensure name uniqueness
    const existingItem = await prisma.menu_item.findUnique({
      where: { name: name.trim() }
    })

    if (existingItem) {
      throw new Error('A menu item with this name already exists.')
    }

    const newItem = await prisma.menu_item.create({
      data: {
        name: name.trim(),
        category: category.toUpperCase() as any, // Cast to any to bypass Prisma strict enum checking if needed, though safe here
        price,
        stockState: stockState.toUpperCase() as any,
        isPremiumReward
      }
    })

    return { id: newItem.id }
  })
)

/**
 * Update an existing menu item.
 * Accessible only by ADMIN.
 */
export const updateMenuItem = requireRole([UserRole.ADMIN])(
  withResult(async (input: UpdateMenuItemInput): Promise<UpdateMenuItemOutput> => {
    const { id, name, category, price, stockState, isPremiumReward } = input

    if (price < 0) {
      throw new Error('Price cannot be negative.')
    }

    const targetItem = await prisma.menu_item.findUnique({
      where: { id }
    })

    if (!targetItem) {
      throw new Error('Menu item not found.')
    }

    // Check name uniqueness if name is changed
    if (targetItem.name !== name.trim()) {
      const duplicateNameItem = await prisma.menu_item.findUnique({
        where: { name: name.trim() }
      })
      if (duplicateNameItem) {
        throw new Error('A menu item with this name already exists.')
      }
    }

    await prisma.menu_item.update({
      where: { id },
      data: {
        name: name.trim(),
        category: category.toUpperCase() as any,
        price,
        stockState: stockState.toUpperCase() as any,
        isPremiumReward
      }
    })

    return { success: true }
  })
)

/**
 * Delete a menu item.
 * Strictly checks for historical usage before allowing physical deletion.
 * Accessible only by ADMIN.
 */
export const deleteMenuItem = requireRole([UserRole.ADMIN])(
  withResult(async (input: DeleteMenuItemInput): Promise<DeleteMenuItemOutput> => {
    const { id } = input

    const item = await prisma.menu_item.findUnique({
      where: { id }
    })

    if (!item) {
      throw new Error('Menu item not found.')
    }

    // Domain Constraint: Deletion is allowed only for items with no historical order usage
    const usageCount = await prisma.sale_order_item.count({
      where: { menuItemId: id }
    })

    if (usageCount > 0) {
      throw new Error('Cannot delete item with historical orders. Please set to Out of Stock instead.')
    }

    await prisma.menu_item.delete({
      where: { id }
    })

    return { success: true }
  })
)
