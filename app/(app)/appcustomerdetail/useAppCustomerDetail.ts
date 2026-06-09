'use client'
import { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { AppCustomerDetail, AppCustomerList, AppNewOrder, AppOrderDetail } from '@/app/route-params';
import {
  getCustomerProfile,
  getTheUsualBuilds,
  getCustomerOrderHistory
} from '@/app/actions/AppCustomerDetail';

import type {
  CustomerProfileDetail,
  TheUsualItem,
  OrderHistoryItem
} from '@/app/types/AppCustomerDetail';
import { toast } from "sonner";

// Export States
export interface AppCustomerDetailState {
  customerId: string | null;
  isProfileLoading: boolean;
  profile: CustomerProfileDetail | null;
  usuals: TheUsualItem[];
  isHistoryLoading: boolean;
  historyList: OrderHistoryItem[];
  historyTotal: number;
  historyPage: number;
  totalHistoryPages: number;
}

// Export Handlers
export interface AppCustomerDetailHandlers {
  handleReorder: (reorderFromOrderId: string) => void;
  handleViewReceipt: (orderId: string) => void;
  handlePrevPage: () => void;
  handleNextPage: () => void;
  formatDate: (isoString: string | null) => string;
}

export const useAppCustomerDetail = (): {
  state: AppCustomerDetailState
  handlers: AppCustomerDetailHandlers
} => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { customerId } = AppCustomerDetail.getParams(searchParams);

  // ===== State =====
  const [isProfileLoading, setIsProfileLoading] = useState(true);
  const [profile, setProfile] = useState<CustomerProfileDetail | null>(null);
  const [usuals, setUsuals] = useState<TheUsualItem[]>([]);

  const [isHistoryLoading, setIsHistoryLoading] = useState(true);
  const [historyList, setHistoryList] = useState<OrderHistoryItem[]>([]);
  const [historyTotal, setHistoryTotal] = useState(0);
  const [historyPage, setHistoryPage] = useState(1);
  const historyPageSize = 10;

  // ===== Helpers =====
  function formatDate(isoString: string | null): string {
    if (!isoString) return 'Never';
    try {
      return new Date(isoString).toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
      });
    } catch {
      return 'Invalid Date';
    }
  }

  // ===== Effects =====
  useEffect(() => {
    if (!customerId) {
      toast.error('No customer specified. Redirecting to list.');
      AppCustomerList.navigateToDefaultList(router);
    }
  }, [customerId, router]);

  const loadProfileData = useCallback(async () => {
    if (!customerId) return;
    try {
      setIsProfileLoading(true);
      const [profileRes, usualsRes] = await Promise.all([
        getCustomerProfile({ customerId }),
        getTheUsualBuilds({ customerId })
      ]);
      setProfile(profileRes.profile);
      setUsuals(usualsRes.list);
    } catch (error) {
      console.error(error);
    } finally {
      setIsProfileLoading(false);
    }
  }, [customerId]);

  const loadHistoryData = useCallback(async (pageToLoad: number) => {
    if (!customerId) return;
    try {
      setIsHistoryLoading(true);
      const historyRes = await getCustomerOrderHistory({
        customerId,
        page: pageToLoad,
        pageSize: historyPageSize
      });
      setHistoryList(historyRes.list);
      setHistoryTotal(historyRes.total);
    } catch (error) {
      console.error(error);
    } finally {
      setIsHistoryLoading(false);
    }
  }, [customerId, historyPageSize]);

  useEffect(() => {
    if (customerId) {
      loadProfileData();
    }
  }, [customerId, loadProfileData]);

  useEffect(() => {
    if (customerId) {
      loadHistoryData(historyPage);
    }
  }, [customerId, historyPage, loadHistoryData]);

  // ===== Derived State =====
  const totalHistoryPages = useMemo(() => {
    return Math.max(1, Math.ceil(historyTotal / historyPageSize));
  }, [historyTotal, historyPageSize]);

  // ===== Handlers =====
  const handleReorder = useCallback((reorderFromOrderId: string) => {
    AppNewOrder.navigateForReorder(router, { reorderFromOrderId });
  }, [router]);

  const handleViewReceipt = useCallback((orderId: string) => {
    AppOrderDetail.navigateToDetail(router, { orderId });
  }, [router]);

  const handlePrevPage = useCallback(() => {
    setHistoryPage(prev => Math.max(1, prev - 1));
  }, []);

  const handleNextPage = useCallback(() => {
    setHistoryPage(prev => Math.min(totalHistoryPages, prev + 1));
  }, [totalHistoryPages]);

  return {
    state: {
      customerId,
      isProfileLoading,
      profile,
      usuals,
      isHistoryLoading,
      historyList,
      historyTotal,
      historyPage,
      totalHistoryPages
    },
    handlers: {
      handleReorder,
      handleViewReceipt,
      handlePrevPage,
      handleNextPage,
      formatDate
    }
  };
};
