'use client'

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { AppRevenueEtl, AppTruckDashboard } from '@/app/route-params';
import type { GetEtlStatusOutput, EtlModuleStatus } from '@/app/actions/AppRevenueEtl';
import { getEtlStatus } from '@/app/actions/AppRevenueEtl';

// Enums Mapping - 业务层定义的显示文本映射
const STATUS_LABELS: Record<EtlModuleStatus, string> = {
  IN_DEVELOPMENT: 'Currently in the Oven',
  ACTIVE: 'Active and Ready',
};

export interface AppRevenueEtlState {
  /** 是否正在加载数据 */
  loading: boolean;
  /** ETL 状态数据详情 */
  statusData: GetEtlStatusOutput | null;
  /** 状态枚举对应的文本映射 */
  statusLabels: Record<EtlModuleStatus, string>;
}

export interface AppRevenueEtlHandlers {
  /** 返回仪表盘页面 */
  handleReturnToDashboard: () => void;
}

export function useAppRevenueEtl(): {
  state: AppRevenueEtlState;
  handlers: AppRevenueEtlHandlers;
} {
  const router = useRouter();
  const searchParams = useSearchParams();
  // 虽然 params 在原始代码中未被直接读取字段，但保留其解析逻辑以符合原始逻辑
  const _params = AppRevenueEtl.getParams(searchParams);

  const [loading, setLoading] = useState<boolean>(true);
  const [statusData, setStatusData] = useState<GetEtlStatusOutput | null>(null);

  useEffect(() => {
    let mounted = true;
    
    const fetchStatus = async () => {
      try {
        const data = await getEtlStatus({});
        if (mounted) {
          setStatusData(data);
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    fetchStatus();

    return () => {
      mounted = false;
    };
  }, []);

  const handleReturnToDashboard = () => {
    AppTruckDashboard.navigateTo(router);
  };

  return {
    state: {
      loading,
      statusData,
      statusLabels: STATUS_LABELS,
    },
    handlers: {
      handleReturnToDashboard,
    },
  };
}
