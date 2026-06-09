'use client'

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { AppTruckDashboard, AppNewOrder, AppOrderDetail } from '@/app/route-params';
import type { DashboardStats, OrderQueueItem } from '@/app/actions/AppTruckDashboard';
import { getDashboardStats, getLiveOrders } from '@/app/actions/AppTruckDashboard';
import { toast } from "sonner";

// Inner Function
const getParams = (sp: URLSearchParams) => AppTruckDashboard.getParams(sp);

export interface AppTruckDashboardState {
  /** 是否正在初始化数据 */
  isInitializing: boolean;
  /** 是否正在刷新队列 */
  isRefreshing: boolean;
  /** 仪表盘统计数据 */
  stats: DashboardStats | null;
  /** 待处理订单 */
  todoOrders: OrderQueueItem[];
  /** 进行中订单 */
  inProgressOrders: OrderQueueItem[];
  /** 已完成订单 */
  doneOrders: OrderQueueItem[];
  /** 是否有缺货商品 */
  hasOutOfStockItems: boolean;
}

export interface AppTruckDashboardHandlers {
  /** 刷新实时队列 */
  handleRefreshQueue: () => Promise<void>;
  /** 跳转至新建订单页面 */
  handleNewOrder: () => void;
  /** 跳转至订单详情 */
  handleOrderCardClick: (orderId: string) => void;
  /** 格式化订单时间间隔 */
  formatOrderAge: (createdAtStr: string) => string;
}

export const useAppTruckDashboard = (): {
  state: AppTruckDashboardState;
  handlers: AppTruckDashboardHandlers;
} => {
  const router = useRouter();
  const searchParams = useSearchParams();
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const params = getParams(searchParams);

  // ===== State =====
  const [isInitializing, setIsInitializing] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [orders, setOrders] = useState<OrderQueueItem[]>([]);

  // ===== Handlers =====
  const fetchDashboardData = useCallback(async () => {
    try {
      const [statsResult, ordersResult] = await Promise.all([
        getDashboardStats({}),
        getLiveOrders({})
      ]);
      setStats(statsResult.stats);
      setOrders(ordersResult.list);
    } catch (error) {
      console.error('Failed to fetch dashboard data', error);
    }
  }, []);

  const handleRefreshQueue = async () => {
    try {
      setIsRefreshing(true);
      const ordersResult = await getLiveOrders({});
      setOrders(ordersResult.list);
      toast.success('Live queue updated');
    } catch (error) {
      console.error('Failed to refresh queue', error);
    } finally {
      setIsRefreshing(false);
    }
  };

  const handleNewOrder = () => {
    AppNewOrder.navigateToBlankOrder(router);
  };

  const handleOrderCardClick = (orderId: string) => {
    AppOrderDetail.navigateToDetail(router, { orderId });
  };

  const formatOrderAge = (createdAtStr: string) => {
    const ms = Date.now() - new Date(createdAtStr).getTime();
    const mins = Math.floor(ms / 60000);
    if (mins < 60) return `${mins}m ago`;
    const hrs = Math.floor(mins / 60);
    return `${hrs}h ago`;
  };

  // ===== Effects =====
  useEffect(() => {
    const initializeData = async () => {
      setIsInitializing(true);
      await fetchDashboardData();
      setIsInitializing(false);
    };
    initializeData();
  }, [fetchDashboardData]);

  // ===== Derived Data =====
  const todoOrders = useMemo(() => orders.filter(o => o.status === 'TODO'), [orders]);
  const inProgressOrders = useMemo(() => orders.filter(o => o.status === 'IN_PROGRESS'), [orders]);
  const doneOrders = useMemo(() => orders.filter(o => o.status === 'DONE'), [orders]);

  const hasOutOfStockItems = !!(stats?.out_of_stock_items && stats.out_of_stock_items.length > 0);

  return {
    state: {
      isInitializing,
      isRefreshing,
      stats,
      todoOrders,
      inProgressOrders,
      doneOrders,
      hasOutOfStockItems
    },
    handlers: {
      handleRefreshQueue,
      handleNewOrder,
      handleOrderCardClick,
      formatOrderAge
    }
  };
};
