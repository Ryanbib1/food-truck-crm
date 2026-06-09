'use client'

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { AdminDashboard, MenuToppingsManagement } from '@/backend/route-params';
import type { 
  GetDashboardDataOutput, 
  DashboardReportRange, 
  DashboardMenuItemCategory 
} from '@/backend/actions/AdminDashboard';
import { getAdminDashboardData } from '@/backend/actions/AdminDashboard';
import { toast } from "sonner";

// Inner Constants
const RANGE_LABELS: Record<DashboardReportRange, string> = {
  TODAY: 'Today',
  WEEK: 'This Week',
  MONTH: 'This Month',
};

const CATEGORY_LABELS: Record<DashboardMenuItemCategory, string> = {
  BASE: 'Base',
  TOPPING: 'Topping',
};

export interface AdminDashboardState {
  /** 是否正在加载数据 */
  isLoading: boolean;
  /** 仪表盘统计数据 */
  data: GetDashboardDataOutput | null;
  /** 当前选中的报表范围 */
  currentRange: DashboardReportRange;
  /** 报表范围对应的显示文本映射 */
  rangeLabels: Record<DashboardReportRange, string>;
  /** 菜单分类对应的显示文本映射 */
  categoryLabels: Record<DashboardMenuItemCategory, string>;
}

export interface AdminDashboardHandlers {
  /** 切换报表时间范围 */
  handleRangeChange: (value: string) => void;
  /** 跳转至库存管理界面 */
  handleRestockClick: () => void;
  /** 重新获取数据 */
  fetchData: () => Promise<void>;
}

export const useAdminDashboard = (): { state: AdminDashboardState, handlers: AdminDashboardHandlers } => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { reportRange } = AdminDashboard.getParams(searchParams);

  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState<GetDashboardDataOutput | null>(null);

  const currentRange = useMemo<DashboardReportRange>(() => {
    return (reportRange as DashboardReportRange) || 'WEEK';
  }, [reportRange]);

  const fetchData = useCallback(async () => {
    setIsLoading(true);
    try {
      const responseData = await getAdminDashboardData({ reportRange: currentRange });
      setData(responseData);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to load dashboard data');
    } finally {
      setIsLoading(false);
    }
  }, [currentRange]);

  const handleRangeChange = useCallback((value: string) => {
    AdminDashboard.navigateToWithReportRange(router, { reportRange: value });
  }, [router]);

  const handleRestockClick = useCallback(() => {
    MenuToppingsManagement.navigateToDefault(router);
  }, [router]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return {
    state: {
      isLoading,
      data,
      currentRange,
      rangeLabels: RANGE_LABELS,
      categoryLabels: CATEGORY_LABELS,
    },
    handlers: {
      handleRangeChange,
      handleRestockClick,
      fetchData,
    }
  };
};
