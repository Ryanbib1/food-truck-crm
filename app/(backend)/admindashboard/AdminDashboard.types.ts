'use server'

import prisma from '@/tools/prisma'
import {
  requireRole,
  withResult,
  UserRole
} from '@/backend/action_utils'

// ===== Enums =====
/** 
 * Reporting time range filter: Today | This Week | This Month 
 * TODAY: 'TODAY'
 * WEEK: 'WEEK'
 * MONTH: 'MONTH'
 */
export type DashboardReportRange = 'TODAY' | 'WEEK' | 'MONTH'

/** 
 * Menu item category: Base | Topping 
 * BASE: 'BASE'
 * TOPPING: 'TOPPING'
 */
export type DashboardMenuItemCategory = 'BASE' | 'TOPPING'

// ===== Data Structures =====

export interface DashboardRevenueMetrics {
  today: number       // aggregated
  todayTrend: number  // aggregated
  week: number        // aggregated
  weekTrend: number   // aggregated
  month: number       // aggregated
  monthTrend: number  // aggregated
}

export interface DashboardChartDataPoint {
  label: string       // aggregated
  value: number       // aggregated
}

export interface DashboardStatusDistribution {
  todo: number        // aggregated
  inProgress: number  // aggregated
  done: number        // aggregated
  cancelled: number   // aggregated
}

export interface DashboardTopTopping {
  id: string          // data-from: menu_item-id
  name: string        // data-from: menu_item-name
  quantitySold: number// aggregated
  rank: number        // aggregated
}

export interface DashboardLowStockAlert {
  id: string          // data-from: menu_item-id
  name: string        // data-from: menu_item-name
  category: DashboardMenuItemCategory // data-from: menu_item-category
}

// ===== Input / Output =====

export interface GetDashboardDataInput {
  reportRange?: DashboardReportRange
}

export interface GetDashboardDataOutput {
  revenue: DashboardRevenueMetrics
  orderVolume: DashboardChartDataPoint[]
  statusDistribution: DashboardStatusDistribution
  topToppings: DashboardTopTopping[]
  lowStockAlerts: DashboardLowStockAlert[]
}

// ===== Helpers =====

async function getRevenueSum(start: Date, end: Date): Promise<number> {
  const result = await prisma.sale_order.aggregate({
    _sum: { totalPrice: true },
    where: { status: 'DONE', createdAt: { gte: start, lt: end } }
  })
  return result._sum.totalPrice ? result._sum.totalPrice.toNumber() : 0
}

const roundTo2 = (num: number) => Math.round(num * 100) / 100

// ===== Actions =====

export const getAdminDashboardData = requireRole([UserRole.ADMIN])(
  withResult(async (input: GetDashboardDataInput = {}): Promise<GetDashboardDataOutput> => {
    const range = input.reportRange || 'WEEK'

    // 1. Calculate Time Boundaries
    const now = new Date()
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate())
    const tomorrowStart = new Date(todayStart.getTime() + 24 * 60 * 60 * 1000)
    const yesterdayStart = new Date(todayStart.getTime() - 24 * 60 * 60 * 1000)

    const dayOfWeek = now.getDay()
    const weekStart = new Date(todayStart.getTime() - dayOfWeek * 24 * 60 * 60 * 1000)
    const nextWeekStart = new Date(weekStart.getTime() + 7 * 24 * 60 * 60 * 1000)
    const lastWeekStart = new Date(weekStart.getTime() - 7 * 24 * 60 * 60 * 1000)

    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1)
    const nextMonthStart = new Date(now.getFullYear(), now.getMonth() + 1, 1)
    const lastMonthStart = new Date(now.getFullYear(), now.getMonth() - 1, 1)

    // 2. Fetch Revenue Data (Concurrent)
    const [todayRev, yesterdayRev, weekRev, lastWeekRev, monthRev, lastMonthRev] = await Promise.all([
      getRevenueSum(todayStart, tomorrowStart),
      getRevenueSum(yesterdayStart, todayStart),
      getRevenueSum(weekStart, nextWeekStart),
      getRevenueSum(lastWeekStart, weekStart),
      getRevenueSum(monthStart, nextMonthStart),
      getRevenueSum(lastMonthStart, monthStart),
    ])

    const todayTrend = yesterdayRev === 0 ? (todayRev > 0 ? 100 : 0) : ((todayRev - yesterdayRev) / yesterdayRev) * 100
    const weekTrend = lastWeekRev === 0 ? (weekRev > 0 ? 100 : 0) : ((weekRev - lastWeekRev) / lastWeekRev) * 100
    const monthTrend = lastMonthRev === 0 ? (monthRev > 0 ? 100 : 0) : ((monthRev - lastMonthRev) / lastMonthRev) * 100

    const revenue: DashboardRevenueMetrics = {
      today: roundTo2(todayRev),
      todayTrend: roundTo2(todayTrend),
      week: roundTo2(weekRev),
      weekTrend: roundTo2(weekTrend),
      month: roundTo2(monthRev),
      monthTrend: roundTo2(monthTrend),
    }

    // 3. Determine Selected Range Boundaries
    let rangeStart = weekStart
    let rangeEnd = nextWeekStart
    if (range === 'TODAY') {
      rangeStart = todayStart
      rangeEnd = tomorrowStart
    } else if (range === 'MONTH') {
      rangeStart = monthStart
      rangeEnd = nextMonthStart
    }

    // 4. Fetch Orders within Selected Range for Chart & Status Distribution
    const rangeOrders = await prisma.sale_order.findMany({
      where: { createdAt: { gte: rangeStart, lt: rangeEnd } },
      select: { status: true, createdAt: true }
    })

    const statusDistribution: DashboardStatusDistribution = {
      todo: 0,
      inProgress: 0,
      done: 0,
      cancelled: 0
    }

    rangeOrders.forEach(o => {
      if (o.status === 'TODO') statusDistribution.todo++
      else if (o.status === 'IN_PROGRESS') statusDistribution.inProgress++
      else if (o.status === 'DONE') statusDistribution.done++
      else if (o.status === 'CANCELLED') statusDistribution.cancelled++
    })

    const orderVolume: DashboardChartDataPoint[] = []
    
    if (range === 'TODAY') {
      const hourlyData = Array.from({ length: 24 }, (_, i) => ({
        label: `${i.toString().padStart(2, '0')}:00`,
        value: 0
      }))
      rangeOrders.forEach(o => {
        const hour = o.createdAt.getHours()
        hourlyData[hour].value++
      })
      orderVolume.push(...hourlyData)
    } else if (range === 'WEEK') {
      const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
      const dailyData: { label: string; value: number; dateStr: string }[] = []
      for (let i = 0; i < 7; i++) {
        const d = new Date(weekStart.getTime() + i * 24 * 60 * 60 * 1000)
        dailyData.push({ label: days[d.getDay()], value: 0, dateStr: d.toDateString() })
      }
      rangeOrders.forEach(o => {
        const orderDateStr = new Date(o.createdAt.getFullYear(), o.createdAt.getMonth(), o.createdAt.getDate()).toDateString()
        const p = dailyData.find(c => c.dateStr === orderDateStr)
        if (p) p.value++
      })
      orderVolume.push(...dailyData.map(d => ({ label: d.label, value: d.value })))
    } else {
      const daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate()
      const monthlyData: { label: string; value: number; dateNum: number }[] = []
      for (let i = 1; i <= daysInMonth; i++) {
        monthlyData.push({ label: `${now.getMonth() + 1}/${i}`, value: 0, dateNum: i })
      }
      rangeOrders.forEach(o => {
        const dayOfMonth = o.createdAt.getDate()
        const p = monthlyData.find(c => c.dateNum === dayOfMonth)
        if (p) p.value++
      })
      orderVolume.push(...monthlyData.map(d => ({ label: d.label, value: d.value })))
    }

    // 5. Top 5 Toppings within Range
    const toppingItems = await prisma.sale_order_item.findMany({
      where: {
        category: 'TOPPING',
        order: { status: 'DONE', createdAt: { gte: rangeStart, lt: rangeEnd } }
      },
      select: {
        menuItemId: true,
        itemName: true,
        quantity: true
      }
    })

    const toppingMap: Record<string, { name: string, quantitySold: number }> = {}
    toppingItems.forEach(item => {
      const id = item.menuItemId || 'unknown'
      if (!toppingMap[id]) {
        toppingMap[id] = { name: item.itemName, quantitySold: 0 }
      }
      toppingMap[id].quantitySold += item.quantity
    })

    const topToppings: DashboardTopTopping[] = Object.entries(toppingMap)
      .map(([id, data]) => ({
        id,
        name: data.name,
        quantitySold: data.quantitySold
      }))
      .sort((a, b) => b.quantitySold - a.quantitySold)
      .slice(0, 5)
      .map((item, index) => ({
        ...item,
        rank: index + 1
      }))

    // 6. Low Stock Alerts
    const lowStockAlertsData = await prisma.menu_item.findMany({
      where: { stockState: 'OUT_OF_STOCK' },
      select: { id: true, name: true, category: true },
      take: 50
    })

    const lowStockAlerts: DashboardLowStockAlert[] = lowStockAlertsData.map(item => ({
      id: item.id,
      name: item.name,
      category: item.category as DashboardMenuItemCategory
    }))

    return {
      revenue,
      orderVolume,
      statusDistribution,
      topToppings,
      lowStockAlerts
    }
  })
)
