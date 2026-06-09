'use client'

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { AppTruckDashboard } from '@/app/route-params';
import { getQueueContext } from '@/app/actions/AppActiveQueue';
import type { QueueContextData } from '@/app/actions/AppActiveQueue';
import { toast } from 'sonner';

export interface AppActiveQueueState {
  /** 是否正在加载数据 */
  isLoading: boolean;
  /** 队列上下文数据 */
  contextData: QueueContextData | null;
}

export interface AppActiveQueueHandlers {
  /** 返回仪表盘主页 */
  handleReturnToDashboard: () => void;
}

export function useAppActiveQueue(): {
  state: AppActiveQueueState;
  handlers: AppActiveQueueHandlers;
} {
  const router = useRouter();

  // ===== State =====
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [contextData, setContextData] = useState<QueueContextData | null>(null);

  // ===== Handlers =====
  const handleReturnToDashboard = useCallback(() => {
    AppTruckDashboard.navigateTo(router);
  }, [router]);

  const fetchContextData = useCallback(async () => {
    try {
      setIsLoading(true);
      const data = await getQueueContext();
      setContextData(data.context);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to load context');
    } finally {
      setIsLoading(false);
    }
  }, []);

  // ===== Effects =====
  useEffect(() => {
    fetchContextData();
  }, [fetchContextData]);

  return {
    state: {
      isLoading,
      contextData,
    },
    handlers: {
      handleReturnToDashboard,
    },
  };
}
