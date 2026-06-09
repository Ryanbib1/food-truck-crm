'use client'

import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { LoyaltyProgrammeManagement } from '@/backend/route-params';
import type { 
  ProgrammeItem, 
  CustomerLoyaltyItem, 
  CustomerFilter, 
  AdjustmentType 
} from '@/backend/actions/LoyaltyProgrammeManagement';
import { 
  getLoyaltyProgramme, 
  updateLoyaltyProgramme, 
  getCustomerLoyaltyList, 
  adjustCustomerLoyaltyPoints, 
  getCustomerLoyaltyById 
} from '@/backend/actions/LoyaltyProgrammeManagement';
import { toast } from "sonner";

// Internal types for form logic
interface ProgrammeFormFields {
  pointsPerCompletedOrder: number | '';
  rewardPointsCost: number | '';
  rewardDescription: string;
}

interface AdjustmentFormFields {
  type: AdjustmentType;
  amount: number | '';
  reason: string;
}

export interface LoyaltyProgrammeManagementState {
  /** 忠诚度计划加载状态 */
  programmeLoading: boolean;
  /** 忠诚度计划详情数据 */
  programme: ProgrammeItem | null;
  /** 计划配置表单数据 */
  programmeForm: ProgrammeFormFields;
  /** 计划配置保存中状态 */
  isSavingProgramme: boolean;
  /** 客户列表加载状态 */
  customersLoading: boolean;
  /** 客户忠诚度列表 */
  customers: CustomerLoyaltyItem[];
  /** 客户总数 */
  customerTotal: number;
  /** 当前过滤条件 */
  customerFilter: CustomerFilter;
  /** 搜索框输入值 */
  searchInput: string;
  /** 当前分页码 */
  customerPage: number;
  /** 总页数 */
  totalPages: number;
  /** 当前选中的客户 */
  selectedCustomer: CustomerLoyaltyItem | null;
  /** 目标客户详情加载状态 */
  targetCustomerLoading: boolean;
  /** 积分调整表单数据 */
  adjustmentForm: AdjustmentFormFields;
  /** 调整执行中状态 */
  isAdjusting: boolean;
}

export interface LoyaltyProgrammeManagementHandlers {
  /** 处理计划表单字段变更 */
  handleProgrammeFormChange: <K extends keyof ProgrammeFormFields>(field: K, value: ProgrammeFormFields[K]) => void;
  /** 处理积分调整表单字段变更 */
  handleAdjustmentFormChange: <K extends keyof AdjustmentFormFields>(field: K, value: AdjustmentFormFields[K]) => void;
  /** 处理搜索输入 */
  handleSearchInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  /** 处理输入法开始输入 */
  handleSearchCompositionStart: () => void;
  /** 处理输入法结束输入 */
  handleSearchCompositionEnd: () => void;
  /** 处理过滤条件变更 */
  handleFilterChange: (val: string) => void;
  /** 选择客户 */
  handleSelectCustomer: (id: string) => void;
  /** 保存计划配置 */
  saveProgramme: () => Promise<void>;
  /** 提交积分调整 */
  submitAdjustment: () => Promise<void>;
  /** 切换页码 */
  setPage: (page: number) => void;
}

const getParams = LoyaltyProgrammeManagement.getParams;

export const useLoyaltyProgrammeManagement = (): { 
  state: LoyaltyProgrammeManagementState, 
  handlers: LoyaltyProgrammeManagementHandlers 
} => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { programmeId, customerId } = useMemo(() => getParams(searchParams), [searchParams]);

  // ===== State: Programme =====
  const [programmeLoading, setProgrammeLoading] = useState(true);
  const [programme, setProgramme] = useState<ProgrammeItem | null>(null);
  const [programmeForm, setProgrammeForm] = useState<ProgrammeFormFields>({
    pointsPerCompletedOrder: '',
    rewardPointsCost: '',
    rewardDescription: ''
  });
  const [isSavingProgramme, setIsSavingProgramme] = useState(false);

  // ===== State: Customers List =====
  const [customersLoading, setCustomersLoading] = useState(false);
  const [customers, setCustomers] = useState<CustomerLoyaltyItem[]>([]);
  const [customerTotal, setCustomerTotal] = useState(0);
  const [customerFilter, setCustomerFilter] = useState<CustomerFilter>('ALL');
  
  const [searchInput, setSearchInput] = useState('');
  const [customerKeyword, setCustomerKeyword] = useState('');
  const searchComposingRef = useRef(false);

  const [customerPage, setCustomerPage] = useState(1);
  const customerPageSize = 10;

  // ===== State: Target Customer (Adjustment) =====
  const [selectedCustomer, setSelectedCustomer] = useState<CustomerLoyaltyItem | null>(null);
  const [targetCustomerLoading, setTargetCustomerLoading] = useState(false);
  const [adjustmentForm, setAdjustmentForm] = useState<AdjustmentFormFields>({
    type: 'ADD',
    amount: '',
    reason: ''
  });
  const [isAdjusting, setIsAdjusting] = useState(false);

  // ===== Actions =====
  const loadProgramme = useCallback(async () => {
    try {
      setProgrammeLoading(true);
      const data = await getLoyaltyProgramme(programmeId ? { programme_id: programmeId } : undefined);
      setProgramme(data);
      setProgrammeForm({
        pointsPerCompletedOrder: data.points_per_completed_order,
        rewardPointsCost: data.reward_points_cost,
        rewardDescription: data.reward_description
      });
    } catch (error: any) {
      toast.error(error.message || 'Failed to load programme');
    } finally {
      setProgrammeLoading(false);
    }
  }, [programmeId]);

  const loadCustomers = useCallback(async () => {
    try {
      setCustomersLoading(true);
      const data = await getCustomerLoyaltyList({
        keyword: customerKeyword,
        filter_state: customerFilter === 'ALL' ? undefined : customerFilter,
        page: customerPage,
        page_size: customerPageSize
      });
      setCustomers(data.list);
      setCustomerTotal(data.total);
    } catch (error: any) {
      toast.error(error.message || 'Failed to load customers');
    } finally {
      setCustomersLoading(false);
    }
  }, [customerKeyword, customerFilter, customerPage, customerPageSize]);

  const loadSpecificCustomer = useCallback(async () => {
    if (!customerId) {
      setSelectedCustomer(null);
      return;
    }
    try {
      setTargetCustomerLoading(true);
      const data = await getCustomerLoyaltyById({ customer_id: customerId });
      setSelectedCustomer(data);
      setAdjustmentForm({ type: 'ADD', amount: '', reason: '' }); 
    } catch (error: any) {
      toast.error(error.message || 'Failed to load selected customer');
      setSelectedCustomer(null);
    } finally {
      setTargetCustomerLoading(false);
    }
  }, [customerId]);

  // ===== Handlers =====
  const handleProgrammeFormChange = useCallback(<K extends keyof ProgrammeFormFields>(field: K, value: ProgrammeFormFields[K]) => {
    setProgrammeForm(prev => ({ ...prev, [field]: value }));
  }, []);

  const handleAdjustmentFormChange = useCallback(<K extends keyof AdjustmentFormFields>(field: K, value: AdjustmentFormFields[K]) => {
    setAdjustmentForm(prev => ({ ...prev, [field]: value }));
  }, []);

  const handleSearchInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setSearchInput(val);
    if (!searchComposingRef.current) {
      setCustomerKeyword(val);
      setCustomerPage(1);
    }
  }, []);

  const handleSearchCompositionStart = useCallback(() => {
    searchComposingRef.current = true;
  }, []);

  const handleSearchCompositionEnd = useCallback(() => {
    searchComposingRef.current = false;
    setCustomerKeyword(searchInput);
    setCustomerPage(1);
  }, [searchInput]);

  const handleFilterChange = useCallback((val: string) => {
    setCustomerFilter(val as CustomerFilter);
    setCustomerPage(1);
  }, []);

  const handleSelectCustomer = useCallback((id: string) => {
    LoyaltyProgrammeManagement.navigateToWithCustomerId(router, { customerId: id });
  }, [router]);

  const saveProgramme = async () => {
    if (!programme) return;
    const ptsEarned = Number(programmeForm.pointsPerCompletedOrder);
    const ptsCost = Number(programmeForm.rewardPointsCost);
    if (isNaN(ptsEarned) || isNaN(ptsCost)) {
      toast.error('Points must be valid numbers');
      return;
    }
    try {
      setIsSavingProgramme(true);
      await updateLoyaltyProgramme({
        programme_id: programme.programme_id,
        points_per_completed_order: ptsEarned,
        reward_points_cost: ptsCost,
        reward_description: programmeForm.rewardDescription
      });
      toast.success('Programme configuration saved');
      await loadProgramme();
      await loadCustomers();
      if (customerId) await loadSpecificCustomer();
    } catch (error: any) {
      toast.error(error.message || 'Failed to update programme');
    } finally {
      setIsSavingProgramme(false);
    }
  };

  const submitAdjustment = async () => {
    if (!selectedCustomer) return;
    const amount = Number(adjustmentForm.amount);
    if (isNaN(amount) || amount <= 0) {
      toast.error('Adjustment amount must be a valid number greater than 0');
      return;
    }
    if (!adjustmentForm.reason.trim()) {
      toast.error('Please provide a reason code or detail for this adjustment');
      return;
    }

    try {
      setIsAdjusting(true);
      await adjustCustomerLoyaltyPoints({
        customer_id: selectedCustomer.customer_id,
        adjustment_type: adjustmentForm.type,
        amount: amount,
        reason_detail: adjustmentForm.reason
      });
      toast.success('Loyalty points adjusted successfully');
      await loadSpecificCustomer();
      await loadCustomers();
    } catch (error: any) {
      toast.error(error.message || 'Failed to adjust points');
    } finally {
      setIsAdjusting(false);
    }
  };

  const setPage = useCallback((page: number) => {
    setCustomerPage(page);
  }, []);

  // ===== Effects =====
  useEffect(() => {
    loadProgramme();
  }, [loadProgramme]);

  useEffect(() => {
    if (!programmeLoading && programme) {
      loadCustomers();
    }
  }, [loadCustomers, programmeLoading, programme]);

  useEffect(() => {
    if (!programmeLoading && programme) {
      loadSpecificCustomer();
    }
  }, [loadSpecificCustomer, programmeLoading, programme]);

  const totalPages = Math.ceil(customerTotal / customerPageSize) || 1;

  return {
    state: {
      programmeLoading,
      programme,
      programmeForm,
      isSavingProgramme,
      customersLoading,
      customers,
      customerTotal,
      customerFilter,
      searchInput,
      customerPage,
      totalPages,
      selectedCustomer,
      targetCustomerLoading,
      adjustmentForm,
      isAdjusting
    },
    handlers: {
      handleProgrammeFormChange,
      handleAdjustmentFormChange,
      handleSearchInputChange,
      handleSearchCompositionStart,
      handleSearchCompositionEnd,
      handleFilterChange,
      handleSelectCustomer,
      saveProgramme,
      submitAdjustment,
      setPage
    }
  };
};
