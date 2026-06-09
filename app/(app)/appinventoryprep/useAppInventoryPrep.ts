'use client'

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { AppTruckDashboard } from '@/app/route-params';
import { getInventoryPrepPlaceholderData } from '@/app/actions/AppInventoryPrep';
import type { GetInventoryPrepPlaceholderOutput } from '@/app/actions/AppInventoryPrep';
import { toast } from "sonner";

/**
 * 状态接口定义
 */
export interface AppInventoryPrepState {
  /** 是否正在加载数据 */
  loading: boolean;
  /** 错误信息，无错误为 null */
  error: string | null;
  /** 预备站占位数据 */
  data: GetInventoryPrepPlaceholderOutput | null;
}

/**
 * 事件处理函数接口定义
 */
export interface AppInventoryPrepHandlers {
  /** 返回仪表盘 */
  handleReturnToDashboard: () => void;
  /** 重试加载 */
  handleRetry: () => void;
}

export const useAppInventoryPrep = (): {
  state: AppInventoryPrepState;
  handlers: AppInventoryPrepHandlers;
} => {
  const router = useRouter();

  // ===== State =====
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<GetInventoryPrepPlaceholderOutput | null>(null);

  // ===== Logic =====
  const fetchPlaceholderData = async (isMounted: boolean) => {
    try {
      setLoading(true);
      setError(null);
      const result = await getInventoryPrepPlaceholderData();
      if (isMounted) {
        setData(result);
      }
    } catch (err: unknown) {
      if (isMounted) {
        const errorMessage = err instanceof Error ? err.message : 'Failed to load prep station status';
        setError(errorMessage);
        toast.error(errorMessage);
      }
    } finally {
      if (isMounted) {
        setLoading(false);
      }
    }
  };

  // ===== Effects =====
  useEffect(() => {
    let isMounted = true;
    fetchPlaceholderData(isMounted);
    return () => {
      isMounted = false;
    };
  }, []);

  // ===== Handlers =====
  const handleReturnToDashboard = () => {
    AppTruckDashboard.navigateTo(router);
  };

  const handleRetry = () => {
    window.location.reload();
  };

  return {
    state: {
      loading,
      error,
      data,
    },
    handlers: {
      handleReturnToDashboard,
      handleRetry,
    },
  };
};
