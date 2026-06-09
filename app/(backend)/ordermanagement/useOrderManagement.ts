'use client'

import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { OrderManagement, AdminDashboard } from '@/backend/route-params';
import { getOrderList, searchCustomers, advanceOrderStatus, cancelOrder } from '@/backend/actions/OrderManagement';
import type { 
  OrderStatus, 
  PaymentMethod, 
  MenuItemCategory, 
  OrderData, 
  CustomerOption, 
  GetOrderListInput 
} from '@/backend/actions/OrderManagement';
import { toast } from "sonner";

export interface OrderManagementState {
  /** 订单列表数据 */
  orders: OrderData[];
  /** 总条数 */
  total: number;
  /** 当前页码 */
  page: number;
  /** 加载状态 */
  isLoading: boolean;
  /** 当前选中的订单ID */
  selectedOrderId: string | null;
  /** 当前选中的订单详情 */
  selectedOrder: OrderData | null;
  /** 开始日期输入值 */
  startDateInput: string;
  /** 结束日期输入值 */
  endDateInput: string;
  /** 客户搜索关键词 */
  customerKeyword: string;
  /** 客户搜索建议选项 */
  customerOptions: CustomerOption[];
  /** 路由参数缓存 */
  routeParams: ReturnType<typeof OrderManagement.getParams>;
  /** 订单状态标签映射 */
  STATUS_LABELS: Record<OrderStatus, string>;
  /** 支付方式标签映射 */
  PAYMENT_METHOD_LABELS: Record<PaymentMethod, string>;
  /** 菜品分类标签映射 */
  CATEGORY_LABELS: Record<MenuItemCategory, string>;
}

export interface OrderManagementHandlers {
  /** 切换状态标签页 */
  handleStatusTabChange: (val: string) => void;
  /** 应用日期范围筛选 */
  handleDateRangeApply: () => void;
  /** 清除所有筛选条件 */
  handleClearFilters: () => void;
  /** 处理客户搜索关键词变化 */
  handleCustomerKeywordChange: (val: string) => void;
  /** 客户选中处理 */
  handleCustomerSelect: (customerId: string) => void;
  /** 处理输入法开始 */
  handleCompositionStart: () => void;
  /** 处理输入法结束并触发搜索 */
  handleCompositionEnd: (val: string) => void;
  /** 推进订单状态 */
  handleAdvanceAction: (orderId: string) => Promise<void>;
  /** 取消订单 */
  handleCancelAction: (orderId: string) => Promise<void>;
  /** 跳转至今日仪表盘 */
  navigateToDashboardToday: () => void;
  /** 跳转至通用仪表盘 */
  navigateToGeneralDashboard: () => void;
  /** 设置当前页码 */
  setPage: React.Dispatch<React.SetStateAction<number>>;
  /** 设置选中订单ID */
  setSelectedOrderId: React.Dispatch<React.SetStateAction<string | null>>;
  /** 设置开始日期 */
  setStartDateInput: React.Dispatch<React.SetStateAction<string>>;
  /** 设置结束日期 */
  setEndDateInput: React.Dispatch<React.SetStateAction<string>>;
}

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

const CATEGORY_LABELS: Record<MenuItemCategory, string> = {
  BASE: 'Base',
  TOPPING: 'Topping'
};

export const useOrderManagement = (): { state: OrderManagementState; handlers: OrderManagementHandlers } => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const routeParams = useMemo(() => OrderManagement.getParams(searchParams), [searchParams]);

  const [orders, setOrders] = useState<OrderData[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [startDateInput, setStartDateInput] = useState('');
  const [endDateInput, setEndDateInput] = useState('');
  const [customerKeyword, setCustomerKeyword] = useState('');
  const [customerOptions, setCustomerOptions] = useState<CustomerOption[]>([]);
  const isComposingRef = useRef(false);

  const selectedOrder = useMemo(() => {
    return orders.find(o => o.id === selectedOrderId) || null;
  }, [orders, selectedOrderId]);

  useEffect(() => {
    if (selectedOrderId && !orders.some(o => o.id === selectedOrderId)) {
      setSelectedOrderId(null);
    }
  }, [orders, selectedOrderId]);

  const loadOrders = useCallback(async () => {
    setIsLoading(true);
    try {
      const input: GetOrderListInput = {
        status: routeParams.status as OrderStatus || undefined,
        customerId: routeParams.customerId || undefined,
        paymentMethod: routeParams.paymentMethod as PaymentMethod || undefined,
        startDate: routeParams.startDate || undefined,
        endDate: routeParams.endDate || undefined,
        page,
        pageSize: 20
      };
      const data = await getOrderList(input);
      setOrders(data.list);
      setTotal(data.total);
    } catch (error: unknown) {
      toast.error((error as Error).message || 'Failed to load orders');
    } finally {
      setIsLoading(false);
    }
  }, [routeParams, page]);

  useEffect(() => {
    loadOrders();
  }, [loadOrders]);

  const fetchCustomers = useCallback(async (keyword: string) => {
    if (!keyword.trim()) {
      setCustomerOptions([]);
      return;
    }
    try {
      const { customers } = await searchCustomers({ keyword });
      setCustomerOptions(customers);
    } catch (error: unknown) {
      toast.error((error as Error).message);
    }
  }, []);

  const handlers: OrderManagementHandlers = {
    handleStatusTabChange: (val: string) => {
      setPage(1);
      if (val === 'ALL') {
        OrderManagement.navigateToDefault(router);
      } else {
        OrderManagement.navigateToWithStatus(router, { status: val });
      }
    },
    handleDateRangeApply: () => {
      if (startDateInput && endDateInput) {
        setPage(1);
        OrderManagement.navigateToWithDateRange(router, { startDate: startDateInput, endDate: endDateInput });
      } else {
        toast.error('Please specify both start and end dates');
      }
    },
    handleClearFilters: () => {
      setPage(1);
      setStartDateInput('');
      setEndDateInput('');
      setCustomerKeyword('');
      setCustomerOptions([]);
      OrderManagement.navigateToDefault(router);
    },
    handleCustomerKeywordChange: (val: string) => {
      setCustomerKeyword(val);
      if (!isComposingRef.current) {
        fetchCustomers(val);
      }
    },
    handleCustomerSelect: (customerId: string) => {
      setPage(1);
      OrderManagement.navigateToWithCustomer(router, { customerId });
    },
    handleCompositionStart: () => {
      isComposingRef.current = true;
    },
    handleCompositionEnd: (val: string) => {
      isComposingRef.current = false;
      fetchCustomers(val);
    },
    handleAdvanceAction: async (orderId: string) => {
      try {
        await advanceOrderStatus({ orderId });
        toast.success('Order status advanced successfully');
        loadOrders();
      } catch (error: unknown) {
        toast.error((error as Error).message);
      }
    },
    handleCancelAction: async (orderId: string) => {
      try {
        await cancelOrder({ orderId });
        toast.success('Order cancelled successfully');
        loadOrders();
      } catch (error: unknown) {
        toast.error((error as Error).message);
      }
    },
    navigateToDashboardToday: () => {
      AdminDashboard.navigateToWithReportRange(router, { reportRange: 'TODAY' });
    },
    navigateToGeneralDashboard: () => {
      AdminDashboard.navigateToDefault(router);
    },
    setPage,
    setSelectedOrderId,
    setStartDateInput,
    setEndDateInput
  };

  const state: OrderManagementState = {
    orders,
    total,
    page,
    isLoading,
    selectedOrderId,
    selectedOrder,
    startDateInput,
    endDateInput,
    customerKeyword,
    customerOptions,
    routeParams,
    STATUS_LABELS,
    PAYMENT_METHOD_LABELS,
    CATEGORY_LABELS
  };

  return { state, handlers };
};
