'use client'

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { AppOrderDetail, AppTruckDashboard } from '@/app/route-params';
import { getOrderDetail, advanceOrderStatus } from '@/app/actions/AppOrderDetail';
import type { 
  OrderDetailData, 
  OrderStatus, 
  PaymentMethod,
  MenuItemCategory 
} from '@/app/actions/AppOrderDetail';
import { toast } from "sonner";

// ===== Enum Mappings (UK English) =====
const STATUS_LABELS: Record<OrderStatus, string> = {
  TODO: 'To Do',
  IN_PROGRESS: 'In Progress',
  DONE: 'Done',
  CANCELLED: 'Cancelled'
};

const PAYMENT_METHOD_LABELS: Record<PaymentMethod, string> = {
  CASH: 'Cash',
  CREDIT_CARD: 'Credit Card',
  ZELLE: 'Zelle'
};

// ===== Formatters =====
const currencyFormatter = new Intl.NumberFormat('en-GB', {
  style: 'currency',
  currency: 'GBP',
});

const dateFormatter = new Intl.DateTimeFormat('en-GB', {
  dateStyle: 'medium',
  timeStyle: 'short',
});

export interface AppOrderDetailState {
  /** 是否正在加载初始数据 */
  isLoading: boolean;
  /** 是否正在执行操作（如推进状态） */
  isActionLoading: boolean;
  /** 订单详情数据 */
  orderData: OrderDetailData | null;
  /** 主食项目 */
  baseItem: OrderDetailData['items'][number] | undefined;
  /** 配料项目列表 */
  toppings: OrderDetailData['items'];
  /** 操作按钮配置（文字、是否禁用、样式） */
  buttonActionConfig: {
    text: string;
    disabled: boolean;
    variant: 'default' | 'secondary' | 'destructive' | 'outline' | 'ghost' | 'link';
  };
  /** 状态枚举映射标签 */
  STATUS_LABELS: Record<OrderStatus, string>;
  /** 支付方式枚举映射标签 */
  PAYMENT_METHOD_LABELS: Record<PaymentMethod, string>;
  /** 货币格式化工具 */
  currencyFormatter: Intl.NumberFormat;
  /** 日期格式化工具 */
  dateFormatter: Intl.DateTimeFormat;
}

export interface AppOrderDetailHandlers {
  /** 推进订单状态 */
  handleAdvanceStatus: () => Promise<void>;
  /** 返回仪表盘 */
  handleBackToDashboard: () => void;
}

export const useAppOrderDetail = (): {
  state: AppOrderDetailState;
  handlers: AppOrderDetailHandlers;
} => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { orderId } = AppOrderDetail.getParams(searchParams);

  // ===== State =====
  const [isLoading, setIsLoading] = useState(true);
  const [isActionLoading, setIsActionLoading] = useState(false);
  const [orderData, setOrderData] = useState<OrderDetailData | null>(null);

  // ===== Effects =====
  useEffect(() => {
    if (!orderId) {
      toast.error('No order selected.');
      AppTruckDashboard.navigateTo(router);
      return;
    }

    const fetchOrderData = async () => {
      try {
        setIsLoading(true);
        const data = await getOrderDetail({ order_id: orderId });
        setOrderData(data.order);
      } catch (error) {
        setOrderData(null);
      } finally {
        setIsLoading(false);
      }
    };

    fetchOrderData();
  }, [orderId, router]);

  // ===== Handlers =====
  const handleAdvanceStatus = async () => {
    if (!orderId || !orderData) return;
    
    if (orderData.order_status === 'DONE' || orderData.order_status === 'CANCELLED') {
      return;
    }

    try {
      setIsActionLoading(true);
      const data = await advanceOrderStatus({ order_id: orderId });
      setOrderData(data.order);
      toast.success(`Order advanced to ${STATUS_LABELS[data.order.order_status]}`);
    } catch (error) {
       // Handled by withResult and RPC framework
    } finally {
      setIsActionLoading(false);
    }
  };

  const handleBackToDashboard = useCallback(() => {
    AppTruckDashboard.navigateTo(router);
  }, [router]);

  // ===== Derived State =====
  const baseItem = useMemo(() => {
    return orderData?.items.find(item => item.item_category === 'BASE');
  }, [orderData?.items]);

  const toppings = useMemo(() => {
    return orderData?.items.filter(item => item.item_category === 'TOPPING') || [];
  }, [orderData?.items]);

  const buttonActionConfig = useMemo(() => {
    if (!orderData) return { text: '', disabled: true, variant: 'default' as const };
    
    switch (orderData.order_status) {
      case 'TODO':
        return { text: 'Start Preparation', disabled: false, variant: 'default' as const };
      case 'IN_PROGRESS':
        return { text: 'Mark as Done & Award Points', disabled: false, variant: 'default' as const };
      case 'DONE':
        return { text: 'Order Completed', disabled: true, variant: 'secondary' as const };
      case 'CANCELLED':
        return { text: 'Order Cancelled', disabled: true, variant: 'destructive' as const };
      default:
        return { text: 'Unknown State', disabled: true, variant: 'secondary' as const };
    }
  }, [orderData?.order_status]);

  return {
    state: {
      isLoading,
      isActionLoading,
      orderData,
      baseItem,
      toppings,
      buttonActionConfig,
      STATUS_LABELS,
      PAYMENT_METHOD_LABELS,
      currencyFormatter,
      dateFormatter,
    },
    handlers: {
      handleAdvanceStatus,
      handleBackToDashboard,
    }
  };
};
