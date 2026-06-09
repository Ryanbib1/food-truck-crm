'use client'

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { AppTruckDashboard } from '@/app/route-params';
import { getMenuManagerInitData } from '@/app/actions/AppMenuManager';

export interface AppMenuManagerState {
  /** 是否正在加载初始化数据 */
  isLoading: boolean;
  /** 菜单管理功能是否可用 */
  isAvailable: boolean;
  /** 初始化返回的消息提示 */
  initMessage: string;
}

export interface AppMenuManagerHandlers {
  /** 返回仪表盘页面 */
  handleReturnToDashboard: () => void;
}

export const useAppMenuManager = (): {
  state: AppMenuManagerState;
  handlers: AppMenuManagerHandlers;
} => {
  const router = useRouter();

  // ===== State =====
  const [isLoading, setIsLoading] = useState(true);
  const [isAvailable, setIsAvailable] = useState(false);
  const [initMessage, setInitMessage] = useState('');

  // ===== Effects =====
  useEffect(() => {
    let isMounted = true;

    const initializePage = async () => {
      try {
        const data = await getMenuManagerInitData();
        if (isMounted) {
          setIsAvailable(data.isAvailable);
          setInitMessage(data.message);
        }
      } catch (error) {
        // Errors (e.g., 401/403) are handled by the RPC framework, 
        // but we catch here to stop the loading spinner gracefully.
        console.error(error);
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    initializePage();

    return () => {
      isMounted = false;
    };
  }, []);

  // ===== Handlers =====
  const handleReturnToDashboard = () => {
    AppTruckDashboard.navigateTo(router);
  };

  return {
    state: {
      isLoading,
      isAvailable,
      initMessage,
    },
    handlers: {
      handleReturnToDashboard,
    },
  };
};
