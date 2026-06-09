'use server'

// ===== Enums =====
/** Status: Todo(TODO) | In Progress(IN_PROGRESS) | Done(DONE) | Cancelled(CANCELLED) */
export type OrderStatus = 'TODO' | 'IN_PROGRESS' | 'DONE' | 'CANCELLED'

/** Payment Method: Cash(CASH) | Credit Card(CREDIT_CARD) | Zelle(ZELLE) */
export type PaymentMethod = 'CASH' | 'CREDIT_CARD' | 'ZELLE'

/** Menu Item Category: Base(BASE) | Topping(TOPPING) */
export type MenuItemCategory = 'BASE' | 'TOPPING'


// ===== Data Structures =====
export interface OutStockMenuItem {
  item_id: string       // data-from: menu_item-id
  item_name: string     // data-from: menu_item-name
}

export interface DashboardStats {
  total_revenue: number // aggregated from sale_order-totalPrice
  orders_count: number  // aggregated from sale_order count
  average_ticket: number // aggregated
  top_topping: string | null // aggregated from sale_order_item-itemName
  out_of_stock_items: OutStockMenuItem[] // data-from: menu_item
}

export interface OrderQueueItem {
  order_id: string          // data-from: sale_order-id
  order_number: string      // data-from: sale_order-orderNumber
  customer_id: string | null // data-from: sale_order-customerId
  customer_name: string | null // data-from: customer-name OR sale_order-customerSnapshot
  status: OrderStatus       // data-from: sale_order-status
  payment_method: PaymentMethod // data-from: sale_order-paymentMethod
  total_price: number       // data-from: sale_order-totalPrice
  created_at: string        // data-from: sale_order-createdAt (ISO String for frontend time elapsed logic)
}


// ===== Input / Output =====
export interface GetDashboardStatsInput {}

export interface GetDashboardStatsOutput {
  stats: DashboardStats
}

export interface GetLiveOrdersInput {}

export interface GetLiveOrdersOutput {
  list: OrderQueueItem[]
}


// ===== Imports =====
import prisma from '@/tools/prisma'
import {
  requireRole,
  withResult,
  UserRole
} from '@/app/action_utils'


// ===== Helper Functions =====
/**
 * Gets the UTC start and end Date objects corresponding to the current natural day in America/Los_Angeles.
 */
function getLosAngelesTodayRange(): { start: Date; end: Date } {
  const now = new Date()
  
  // Use toLocaleString to calculate the local time equivalent in LA
  const laTimeStr = now.toLocaleString('en-US', { timeZone: 'America/Los_Angeles' })
  const laDate = new Date(laTimeStr)
  
  // Diff between server local time and LA time
  const diff = now.getTime() - laDate.getTime()
  
  // Set to midnight LA time
  const startLocal = new Date(laDate.getFullYear(), laDate.getMonth(), laDate.getDate(), 0, 0, 0, 0)
  // Set to end of day LA time
  const endLocal = new Date(laDate.getFullYear(), laDate.getMonth(), laDate.getDate(), 23, 59, 59, 999)
  
  return {
    start: new Date(startLocal.getTime() + diff),
    end: new Date(endLocal.getTime() + diff)
  }
}

interface CustomerSnapshotPayload {
  name?: string
  phone?: string
  dietaryNotesText?: string
  dietaryTags?: string[]
  paymentPreference?: string
  loyaltyPointsBefore?: number
}


// ===== Actions =====

/**
 * Fetches the daily quick stats and the current out-of-stock items for the operational banner.
 * Metrics (revenue, orders, avg ticket, top topping) are based on today's DONE orders in LA timezone.
 */
export const getDashboardStats = requireRole([UserRole.STAFF])(
  withResult(async (_input: GetDashboardStatsInput): Promise<GetDashboardStatsOutput> => {
    const laToday = getLosAngelesTodayRange()

    // 1. Fetch OUT_OF_STOCK menu items
    const outOfStockRecords = await prisma.menu_item.findMany({
      where: { stockState: 'OUT_OF_STOCK' },
      select: { id: true, name: true },
      orderBy: { name: 'asc' }
    })

    const outOfStockItems: OutStockMenuItem[] = outOfStockRecords.map(item => ({
      item_id: item.id,
      item_name: item.name
    }))

    // 2. Fetch today's DONE orders for metrics calculation
    const doneOrders = await prisma.sale_order.findMany({
      where: {
        status: 'DONE',
        completedAt: {
          gte: laToday.start,
          lte: laToday.end
        }
      },
      select: {
        totalPrice: true
      }
    })

    const ordersCount = doneOrders.length
    const totalRevenue = doneOrders.reduce((sum, order) => sum + order.totalPrice.toNumber(), 0)
    const averageTicket = ordersCount > 0 ? (totalRevenue / ordersCount) : 0

    // 3. Fetch Top Topping for today's DONE orders
    const topToppingRecords = await prisma.sale_order_item.groupBy({
      by: ['itemName'],
      _sum: {
        quantity: true
      },
      where: {
        category: 'TOPPING',
        order: {
          status: 'DONE',
          completedAt: {
            gte: laToday.start,
            lte: laToday.end
          }
        }
      },
      orderBy: {
        _sum: {
          quantity: 'desc'
        }
      },
      take: 1
    })

    const topTopping = topToppingRecords.length > 0 ? topToppingRecords[0].itemName : null

    return {
      stats: {
        total_revenue: Number(totalRevenue.toFixed(2)),
        orders_count: ordersCount,
        average_ticket: Number(averageTicket.toFixed(2)),
        top_topping: topTopping,
        out_of_stock_items: outOfStockItems
      }
    }
  })
)

/**
 * Fetches the active live queue orders for today (TODO, IN_PROGRESS, DONE).
 * Does not display CANCELLED orders per domain constraints.
 */
export const getLiveOrders = requireRole([UserRole.STAFF])(
  withResult(async (_input: GetLiveOrdersInput): Promise<GetLiveOrdersOutput> => {
    const laToday = getLosAngelesTodayRange()

    const orders = await prisma.sale_order.findMany({
      where: {
        status: { in: ['TODO', 'IN_PROGRESS', 'DONE'] },
        createdAt: {
          gte: laToday.start,
          lte: laToday.end
        }
      },
      select: {
        id: true,
        orderNumber: true,
        status: true,
        paymentMethod: true,
        totalPrice: true,
        createdAt: true,
        customerId: true,
        customer: {
          select: {
            name: true
          }
        },
        customerSnapshot: true
      },
      orderBy: {
        createdAt: 'asc'
      }
    })

    const list: OrderQueueItem[] = orders.map(order => {
      // Determine customer name, fall back to snapshot if customer link is missing, or null for WALK-IN
      let customerName: string | null = null
      
      if (order.customer?.name) {
        customerName = order.customer.name
      } else if (order.customerSnapshot) {
        const snapshot = order.customerSnapshot as CustomerSnapshotPayload
        if (snapshot?.name) {
          customerName = snapshot.name
        }
      }

      return {
        order_id: order.id,
        order_number: order.orderNumber,
        customer_id: order.customerId,
        customer_name: customerName,
        status: order.status as OrderStatus,
        payment_method: order.paymentMethod as PaymentMethod,
        total_price: order.totalPrice.toNumber(),
        created_at: order.createdAt.toISOString()
      }
    })

    return { list }
  })
)
