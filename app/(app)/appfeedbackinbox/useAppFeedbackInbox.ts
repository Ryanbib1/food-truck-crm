'use client'

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { AppCustomerList } from '@/app/route-params';
import { getFeedbackStats } from '@/app/actions/AppFeedbackInbox';
import type { FeedbackStats } from '@/app/actions/AppFeedbackInbox';
import { toast } from "sonner";

// Export States
export interface AppFeedbackInboxState {
  /** 反馈统计数据 */
  stats: FeedbackStats | null;
  /** 是否正在加载 */
  isLoading: boolean;
}

// Export Handlers
export interface AppFeedbackInboxHandlers {
  /** 跳转到客户列表 */
  handleNavigateToCustomerList: () => void;
}

export const useAppFeedbackInbox = (): {
  state: AppFeedbackInboxState;
  handlers: AppFeedbackInboxHandlers;
} => {
  const router = useRouter();

  // ===== State =====
  const [stats, setStats] = useState<FeedbackStats | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // ===== Effects =====
  useEffect(() => {
    let isMounted = true;

    const fetchStats = async () => {
      try {
        setIsLoading(true);
        const data = await getFeedbackStats();
        if (isMounted) {
          setStats(data.stats);
        }
      } catch (error) {
        if (isMounted) {
          toast.error(error instanceof Error ? error.message : "Failed to load feedback statistics");
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    fetchStats();

    return () => {
      isMounted = false;
    };
  }, []);

  // ===== Handlers =====
  const handleNavigateToCustomerList = useCallback(() => {
    AppCustomerList.navigateToDefaultList(router);
  }, [router]);

  return {
    state: {
      stats,
      isLoading,
    },
    handlers: {
      handleNavigateToCustomerList,
    },
  };
};
