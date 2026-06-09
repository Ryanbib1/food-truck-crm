'use client'
import { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { CustomerManagement, AdminDashboard } from '@/backend/route-params';
import type { 
  CustomerItem, 
  PaymentMethod, 
  GetCustomerListInput,
  CreateCustomerInput,
  UpdateCustomerInput
} from '@/backend/actions/CustomerManagement';
import { 
  getCustomerList, 
  createCustomer, 
  updateCustomer, 
  deleteCustomer 
} from '@/backend/actions/CustomerManagement';
import { toast } from 'sonner';

// Inner Types
type FilterPaymentOption = PaymentMethod | 'ALL';

interface FilterState {
  search_keyword: string;
  payment_preference: FilterPaymentOption;
  loyalty_points_min: number | '';
  loyalty_points_max: number | '';
  visit_count_min: number | '';
  visit_count_max: number | '';
}

interface FormState {
  customer_name: string;
  customer_phone: string;
  customer_email: string;
  dietary_notes_text: string;
  dietary_tags: string[];
  payment_preference: FilterPaymentOption;
  point_adjustment: number | '';
  adjustment_reason: string;
}

type ModalState = 
  | { type: 'none' }
  | { type: 'add' }
  | { type: 'edit', customer: CustomerItem }
  | { type: 'delete', customer: CustomerItem };

const DEFAULT_FILTER_STATE: FilterState = {
  search_keyword: '',
  payment_preference: 'ALL',
  loyalty_points_min: '',
  loyalty_points_max: '',
  visit_count_min: '',
  visit_count_max: ''
};

const DEFAULT_FORM_STATE: FormState = {
  customer_name: '',
  customer_phone: '',
  customer_email: '',
  dietary_notes_text: '',
  dietary_tags: [],
  payment_preference: 'ALL',
  point_adjustment: '',
  adjustment_reason: ''
};

const PAYMENT_METHOD_LABELS: Record<PaymentMethod, string> = {
  CASH: 'Cash',
  CREDIT_CARD: 'Credit Card',
  ZELLE: 'Zelle'
};

export interface CustomerManagementState {
  /** 搜索过滤状态 */
  filterState: FilterState;
  /** 已应用的过滤条件 */
  appliedFilters: FilterState;
  /** 分页信息 */
  pagination: { page: number; pageSize: number };
  /** 客户列表数据 */
  data: CustomerItem[];
  /** 数据总条数 */
  total: number;
  /** 加载状态 */
  loading: boolean;
  /** 弹窗状态 */
  modalState: ModalState;
  /** 表单数据 */
  formData: FormState;
  /** 提交中状态 */
  submitting: boolean;
  /** 总页数 */
  totalPages: number;
}

export interface CustomerManagementHandlers {
  /** 处理过滤字段变更 */
  handleFilterChange: <K extends keyof FilterState>(field: K, value: FilterState[K]) => void;
  /** 应用过滤器 */
  applyFilters: () => void;
  /** 清除过滤器 */
  clearFilters: () => void;
  /** 处理表单字段变更 */
  handleFormChange: <K extends keyof FormState>(field: K, value: FormState[K]) => void;
  /** 打开新增弹窗 */
  openAddModal: () => void;
  /** 打开编辑弹窗 */
  openEditModal: (customer: CustomerItem) => void;
  /** 打开删除确认弹窗 */
  openDeleteModal: (customer: CustomerItem) => void;
  /** 关闭弹窗 */
  closeModal: () => void;
  /** 保存客户（新增或更新） */
  handleSaveCustomer: () => Promise<void>;
  /** 确认删除客户 */
  handleDeleteConfirm: () => Promise<void>;
  /** 变更页码 */
  setPage: (page: number) => void;
  /** 返回管理后台首页 */
  navigateToDashboard: () => void;
}

export const useCustomerManagement = (): { state: CustomerManagementState, handlers: CustomerManagementHandlers } => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialParams = useMemo(() => CustomerManagement.getParams(searchParams), [searchParams]);

  const [filterState, setFilterState] = useState<FilterState>(() => {
    let initialKeyword = '';
    if (initialParams.customerName) initialKeyword = initialParams.customerName;
    else if (initialParams.customerPhone) initialKeyword = initialParams.customerPhone;

    let initialPayment: FilterPaymentOption = 'ALL';
    if (initialParams.paymentPreference && Object.keys(PAYMENT_METHOD_LABELS).includes(initialParams.paymentPreference)) {
      initialPayment = initialParams.paymentPreference as PaymentMethod;
    }

    return {
      ...DEFAULT_FILTER_STATE,
      search_keyword: initialKeyword,
      payment_preference: initialPayment
    };
  });
  
  const [appliedFilters, setAppliedFilters] = useState<FilterState>(filterState);
  const [pagination, setPagination] = useState({ page: 1, pageSize: 20 });
  const [data, setData] = useState<CustomerItem[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [modalState, setModalState] = useState<ModalState>({ type: 'none' });
  const [formData, setFormData] = useState<FormState>(DEFAULT_FORM_STATE);
  const [submitting, setSubmitting] = useState(false);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const payload: GetCustomerListInput = {
        page: pagination.page,
        page_size: pagination.pageSize
      };

      if (appliedFilters.search_keyword.trim()) payload.search_keyword = appliedFilters.search_keyword.trim();
      if (appliedFilters.payment_preference !== 'ALL') payload.payment_preference = appliedFilters.payment_preference;
      if (appliedFilters.loyalty_points_min !== '') payload.loyalty_points_min = appliedFilters.loyalty_points_min;
      if (appliedFilters.loyalty_points_max !== '') payload.loyalty_points_max = appliedFilters.loyalty_points_max;
      if (appliedFilters.visit_count_min !== '') payload.visit_count_min = appliedFilters.visit_count_min;
      if (appliedFilters.visit_count_max !== '') payload.visit_count_max = appliedFilters.visit_count_max;

      const result = await getCustomerList(payload);
      setData(result.list);
      setTotal(result.total);
    } catch (error: any) {
      toast.error(error.message || 'Failed to load customers');
    } finally {
      setLoading(false);
    }
  }, [appliedFilters, pagination.page, pagination.pageSize]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleFilterChange = <K extends keyof FilterState>(field: K, value: FilterState[K]) => {
    setFilterState(prev => ({ ...prev, [field]: value }));
  };

  const applyFilters = () => {
    setAppliedFilters(filterState);
    setPagination(prev => ({ ...prev, page: 1 }));
  };

  const clearFilters = () => {
    setFilterState(DEFAULT_FILTER_STATE);
    setAppliedFilters(DEFAULT_FILTER_STATE);
    setPagination(prev => ({ ...prev, page: 1 }));
  };

  const handleFormChange = <K extends keyof FormState>(field: K, value: FormState[K]) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const openAddModal = () => {
    setFormData(DEFAULT_FORM_STATE);
    setModalState({ type: 'add' });
  };

  const openEditModal = (customer: CustomerItem) => {
    setFormData({
      customer_name: customer.customer_name,
      customer_phone: customer.customer_phone,
      customer_email: customer.customer_email || '',
      dietary_notes_text: customer.dietary_notes_text || '',
      dietary_tags: customer.dietary_tags || [],
      payment_preference: customer.payment_preference || 'ALL',
      point_adjustment: '',
      adjustment_reason: ''
    });
    setModalState({ type: 'edit', customer });
  };

  const openDeleteModal = (customer: CustomerItem) => {
    setModalState({ type: 'delete', customer });
  };

  const closeModal = () => {
    setModalState({ type: 'none' });
    setFormData(DEFAULT_FORM_STATE);
  };

  const handleSaveCustomer = async () => {
    if (!formData.customer_name.trim() || !formData.customer_phone.trim()) {
      toast.error('Name and Phone are required.');
      return;
    }

    setSubmitting(true);
    try {
      if (modalState.type === 'add') {
        const payload: CreateCustomerInput = {
          customer_name: formData.customer_name,
          customer_phone: formData.customer_phone,
          customer_email: formData.customer_email || null,
          dietary_notes_text: formData.dietary_notes_text || null,
          dietary_tags: formData.dietary_tags,
          payment_preference: formData.payment_preference === 'ALL' ? null : formData.payment_preference
        };
        await createCustomer(payload);
        toast.success('Customer created successfully');
      } else if (modalState.type === 'edit') {
        const payload: UpdateCustomerInput = {
          customer_id: modalState.customer.customer_id,
          customer_name: formData.customer_name,
          customer_phone: formData.customer_phone,
          customer_email: formData.customer_email || null,
          dietary_notes_text: formData.dietary_notes_text || null,
          dietary_tags: formData.dietary_tags,
          payment_preference: formData.payment_preference === 'ALL' ? null : formData.payment_preference,
          point_adjustment: formData.point_adjustment === '' ? undefined : formData.point_adjustment,
          adjustment_reason: formData.adjustment_reason || undefined
        };
        await updateCustomer(payload);
        toast.success('Customer updated successfully');
      }
      closeModal();
      loadData();
    } catch (error: any) {
      toast.error(error.message || 'Action failed');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteConfirm = async () => {
    if (modalState.type !== 'delete') return;
    
    setSubmitting(true);
    try {
      await deleteCustomer({ customer_id: modalState.customer.customer_id });
      toast.success('Customer deleted successfully');
      closeModal();
      loadData();
    } catch (error: any) {
      toast.error(error.message || 'Failed to delete customer');
    } finally {
      setSubmitting(false);
    }
  };

  const setPage = (page: number) => {
    setPagination(prev => ({ ...prev, page }));
  };

  const navigateToDashboard = () => {
    AdminDashboard.navigateToDefault(router);
  };

  const totalPages = Math.max(1, Math.ceil(total / pagination.pageSize));

  return {
    state: {
      filterState,
      appliedFilters,
      pagination,
      data,
      total,
      loading,
      modalState,
      formData,
      submitting,
      totalPages
    },
    handlers: {
      handleFilterChange,
      applyFilters,
      clearFilters,
      handleFormChange,
      openAddModal,
      openEditModal,
      openDeleteModal,
      closeModal,
      handleSaveCustomer,
      handleDeleteConfirm,
      setPage,
      navigateToDashboard
    }
  };
};
