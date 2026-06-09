'use client'

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { AppTruckDashboard } from '@/app/route-params';
import { getLocationShiftsInitData } from '@/app/actions/AppLocationShifts';
import type { GetLocationShiftsInitDataOutput } from '@/app/actions/AppLocationShifts';

export interface AppLocationShiftsState {
  /** 页面是否正在加载 */
  isLoading: boolean;
  /** 页面初始化数据 */
  pageData: GetLocationShiftsInitDataOutput | null;
}

export interface AppLocationShiftsHandlers {
  /** 返回仪表盘 */
  handleBackToDashboard: () => void;
}

export const useAppLocationShifts = (): { 
  state: AppLocationShiftsState; 
  handlers: AppLocationShiftsHandlers 
} => {
  const router = useRouter();
  
  // ===== State =====
  const [isLoading, setIsLoading] = useState(true);
  const [pageData, setPageData] = useState<GetLocationShiftsInitDataOutput | null>(null);

  // ===== Effects =====
  useEffect(() => {
    let isMounted = true;
    
    const fetchInitData = async () => {
      try {
        const data = await getLocationShiftsInitData({});
        if (isMounted) {
          setPageData(data);
        }
      } catch (error) {
        // Framework RPC layer handles toasts and throwing errors.
        console.error(error);
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    fetchInitData();

    return () => {
      isMounted = false;
    };
  }, []);

  // ===== Handlers =====
  const handleBackToDashboard = () => {
    AppTruckDashboard.navigateTo(router);
  };

  return {
    state: {
      isLoading,
      pageData,
    },
    handlers: {
      handleBackToDashboard,
    },
  };
};
