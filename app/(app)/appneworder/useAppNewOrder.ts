'use client'

import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { AppNewOrder, AppOrderDetail } from '@/app/route-params';
import type {
  CustomerSummary,
  CustomerDetail,
  MenuItemInfo,
  LoyaltyProgrammeInfo,
  PaymentMethodType,
  MenuItemCategoryType,
  StockStateType,
  CreateCustomerInput
} from '@/app/actions/AppNewOrder';
import {
  searchCustomers,
  createCustomer,
  getCustomerDetail,
  getMenuData,
  getReorderData,
  placeOrder
} from '@/app/actions/AppNewOrder';
import { toast } from "sonner";

// Inner Types
interface LocalCustomerDetail extends Omit<CustomerDetail, 'dietaryTags'> {
  dietaryTags: string[] | null;
  isRewardAvailable: boolean;
}

interface LocalCreateCustomerInput {
  name: string;
  phone: string;
  email?: string;
  dietaryNotesText?: string;
  dietaryTags?: string[];
}

// Inner Function
function toLocalCustomerDetail(customer: CustomerDetail): LocalCustomerDetail {
  return {
    ...customer,
    dietaryTags: customer.dietaryTags ?? null,
    isRewardAvailable: (customer as any).isRewardAvailable ?? false,
  };
}

export interface AppNewOrderState {
  /** 是否正在加载初始化数据 */
  isLoadingInitial: boolean;
  /** 菜单项列表 */
  menuItems: MenuItemInfo[];
  /** 忠诚度计划信息 */
  loyaltyProgram: LoyaltyProgrammeInfo | null;
  /** 当前选中的客户详情 */
  activeCustomer: LocalCustomerDetail | null;
  /** 客户搜索关键字 */
  searchKeyword: string;
  /** 客户搜索结果 */
  searchResults: CustomerSummary[];
  /** 创建客户弹窗是否打开 */
  isCreateDialogOpen: boolean;
  /** 新客户表单数据 */
  newCustomerForm: LocalCreateCustomerInput;
  /** 饮食标签输入框内容 */
  dietaryTagsInput: string;
  /** 订单构建状态 (menuItemId -> quantity) */
  build: Record<string, number>;
  /** 是否应用奖励 */
  rewardApplied: boolean;
  /** 选中的支付方式 */
  paymentMethod: PaymentMethodType | null;
  /** 是否正在提交订单 */
  isPlacingOrder: boolean;
  /** 基础项列表 */
  bases: MenuItemInfo[];
  /** 配料项列表 */
  toppings: MenuItemInfo[];
  /** 订单汇总信息 */
  orderSummary: {
    subtotal: number;
    discount: number;
    total: number;
    baseCount: number;
    hasPremiumForReward: boolean;
    lines: Array<{ id: string, name: string, price: number, qty: number, isBase: boolean }>;
    freeRewardItemId: string | null;
  };
  /** 是否允许下单 */
  canPlaceOrder: boolean;
  /** 路由参数 */
  params: ReturnType<typeof AppNewOrder.getParams>;
  /** 支付方式标签映射 */
  PAYMENT_METHOD_LABELS: Record<PaymentMethodType, string>;
  /** 菜单分类标签映射 */
  MENU_ITEM_CATEGORY_LABELS: Record<MenuItemCategoryType, string>;
  /** 库存状态标签映射 */
  STOCK_STATE_LABELS: Record<StockStateType, string>;
}

export interface AppNewOrderHandlers {
  /** 处理客户搜索输入变化 */
  handleCustomerSearchChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  /** 处理输入法开始输入 */
  handleCompositionStart: () => void;
  /** 处理输入法结束输入 */
  handleCompositionEnd: () => void;
  /** 选择客户 */
  handleSelectCustomer: (customerId: string) => Promise<void>;
  /** 清除当前选中的客户 */
  handleClearCustomer: () => void;
  /** 更新新客户表单字段 */
  handleNewCustomerChange: <K extends keyof LocalCreateCustomerInput>(field: K, value: LocalCreateCustomerInput[K]) => void;
  /** 提交新客户创建 */
  handleSubmitNewCustomer: () => Promise<void>;
  /** 设置菜单项数量 */
  handleSetItemQuantity: (item: MenuItemInfo, delta: number) => void;
  /** 清除当前订单内容 */
  handleClearOrder: () => void;
  /** 下单操作 */
  handlePlaceOrder: () => Promise<void>;
  /** 设置奖励应用状态 */
  setRewardApplied: (applied: boolean) => void;
  /** 设置支付方式 */
  setPaymentMethod: (method: PaymentMethodType) => void;
  /** 设置弹窗状态 */
  setIsCreateDialogOpen: (open: boolean) => void;
  /** 设置饮食标签输入 */
  setDietaryTagsInput: (val: string) => void;
}

export const useAppNewOrder = (): { state: AppNewOrderState, handlers: AppNewOrderHandlers } => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const getParams = AppNewOrder.getParams;
  const params = useMemo(() => getParams(searchParams), [searchParams, getParams]);

  const [isLoadingInitial, setIsLoadingInitial] = useState(true);
  const [menuItems, setMenuItems] = useState<MenuItemInfo[]>([]);
  const [loyaltyProgram, setLoyaltyProgram] = useState<LoyaltyProgrammeInfo | null>(null);
  const [activeCustomer, setActiveCustomer] = useState<LocalCustomerDetail | null>(null);
  const [searchKeyword, setSearchKeyword] = useState('');
  const [searchResults, setSearchResults] = useState<CustomerSummary[]>([]);
  const isComposingRef = useRef(false);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [newCustomerForm, setNewCustomerForm] = useState<LocalCreateCustomerInput>({
    name: '', phone: '', email: '', dietaryNotesText: '', dietaryTags: []
  });
  const [dietaryTagsInput, setDietaryTagsInput] = useState('');
  const [build, setBuild] = useState<Record<string, number>>({});
  const [rewardApplied, setRewardApplied] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodType | null>(null);
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);

  const PAYMENT_METHOD_LABELS: Record<PaymentMethodType, string> = {
    CASH: 'Cash',
    CREDIT_CARD: 'Credit Card',
    ZELLE: 'Zelle',
  };

  const MENU_ITEM_CATEGORY_LABELS: Record<MenuItemCategoryType, string> = {
    BASE: 'Base',
    TOPPING: 'Topping',
  };

  const STOCK_STATE_LABELS: Record<StockStateType, string> = {
    IN_STOCK: 'In Stock',
    OUT_OF_STOCK: 'Out of Stock',
  };

  useEffect(() => {
    let isMounted = true;
    const initData = async () => {
      try {
        const menuData = await getMenuData();
        if (!isMounted) return;
        setMenuItems(menuData.menuItems);
        setLoyaltyProgram(menuData.loyaltyProgramme);

        if (params.reorderFromOrderId) {
          const reorderData = await getReorderData(params.reorderFromOrderId);
          if (reorderData.customerId) {
            const customer = await getCustomerDetail(reorderData.customerId);
            setActiveCustomer(toLocalCustomerDetail(customer));
            setPaymentMethod(customer.paymentPreference);
          }
          const newBuild: Record<string, number> = {};
          reorderData.items.forEach(item => {
            const currentItem = menuData.menuItems.find(m => m.id === item.menuItemId);
            if (currentItem && currentItem.stockState === 'IN_STOCK') {
              newBuild[item.menuItemId] = item.quantity;
            }
          });
          setBuild(newBuild);
        } else if (params.customerId) {
          const customer = await getCustomerDetail(params.customerId);
          setActiveCustomer(toLocalCustomerDetail(customer));
          setPaymentMethod(customer.paymentPreference);
        }
      } catch (e: any) {
        toast.error(e.message || "Failed to load initial data");
      } finally {
        if (isMounted) setIsLoadingInitial(false);
      }
    };
    initData();
    return () => { isMounted = false; };
  }, [params]);

  useEffect(() => {
    const timer = setTimeout(async () => {
      if (searchKeyword.trim() && !isComposingRef.current) {
        try {
          const results = await searchCustomers(searchKeyword);
          setSearchResults(results);
        } catch (e: any) {
          toast.error(e.message || "Search failed");
        }
      } else {
        setSearchResults([]);
      }
    }, 400);
    return () => clearTimeout(timer);
  }, [searchKeyword]);

  useEffect(() => {
    if ((activeCustomer && !activeCustomer.isRewardAvailable) || !activeCustomer) {
      setRewardApplied(false);
    }
  }, [activeCustomer]);

  const bases = useMemo(() => menuItems.filter(m => m.category === 'BASE'), [menuItems]);
  const toppings = useMemo(() => menuItems.filter(m => m.category === 'TOPPING'), [menuItems]);

  const orderSummary = useMemo(() => {
    let subtotal = 0;
    let baseCount = 0;
    let premiumCandidates: { id: string, price: number }[] = [];
    const lines: Array<{ id: string, name: string, price: number, qty: number, isBase: boolean }> = [];

    Object.entries(build).forEach(([id, qty]) => {
      if (qty <= 0) return;
      const item = menuItems.find(m => m.id === id);
      if (!item) return;
      if (item.category === 'BASE') baseCount += qty;
      if (item.category === 'TOPPING' && item.isPremiumReward) {
        for (let i = 0; i < qty; i++) premiumCandidates.push({ id, price: item.price });
      }
      subtotal += item.price * qty;
      lines.push({ id, name: item.name, price: item.price, qty, isBase: item.category === 'BASE' });
    });

    let discount = 0;
    let freeRewardItemId: string | null = null;
    if (rewardApplied && premiumCandidates.length > 0) {
      premiumCandidates.sort((a, b) => b.price - a.price);
      freeRewardItemId = premiumCandidates[0].id;
      discount = premiumCandidates[0].price;
    }

    return { subtotal, discount, total: subtotal - discount, baseCount, hasPremiumForReward: premiumCandidates.length > 0, lines, freeRewardItemId };
  }, [build, menuItems, rewardApplied]);

  const canPlaceOrder = orderSummary.baseCount === 1 && paymentMethod !== null && (!rewardApplied || orderSummary.hasPremiumForReward);

  const handleCustomerSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchKeyword(e.target.value);
  };

  const handleCompositionStart = () => { isComposingRef.current = true; };
  const handleCompositionEnd = () => {
    isComposingRef.current = false;
    setSearchKeyword(searchKeyword);
  };

  const handleSelectCustomer = async (customerId: string) => {
    try {
      const customer = await getCustomerDetail(customerId);
      setActiveCustomer(toLocalCustomerDetail(customer));
      setPaymentMethod(customer.paymentPreference);
      setSearchKeyword('');
      setSearchResults([]);
    } catch (e: any) {
      toast.error(e.message);
    }
  };

  const handleClearCustomer = () => {
    setActiveCustomer(null);
    setPaymentMethod(null);
  };

  const handleNewCustomerChange = <K extends keyof LocalCreateCustomerInput>(field: K, value: LocalCreateCustomerInput[K]) => {
    setNewCustomerForm(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmitNewCustomer = async () => {
    try {
      const tags = dietaryTagsInput.split(',').map(s => s.trim()).filter(Boolean);
      const payload: CreateCustomerInput = { ...newCustomerForm, dietaryTags: tags.length > 0 ? tags : undefined };
      const res = await createCustomer(payload);
      toast.success("Customer created successfully");
      setIsCreateDialogOpen(false);
      setNewCustomerForm({ name: '', phone: '', email: '', dietaryNotesText: '', dietaryTags: [] });
      setDietaryTagsInput('');
      await handleSelectCustomer(res.id);
    } catch (e: any) {
      toast.error(e.message);
    }
  };

  const handleSetItemQuantity = (item: MenuItemInfo, delta: number) => {
    if (item.stockState === 'OUT_OF_STOCK') return;
    setBuild(prev => {
      const currentQty = prev[item.id] || 0;
      const nextQty = Math.max(0, currentQty + delta);
      const newState = { ...prev };
      if (item.category === 'BASE' && delta > 0) {
        Object.keys(newState).forEach(key => {
          const m = menuItems.find(x => x.id === key);
          if (m?.category === 'BASE') delete newState[key];
        });
        newState[item.id] = 1;
      } else {
        if (nextQty === 0) delete newState[item.id];
        else newState[item.id] = nextQty;
      }
      return newState;
    });
  };

  const handleClearOrder = () => {
    setBuild({});
    setRewardApplied(false);
    setPaymentMethod(activeCustomer?.paymentPreference || null);
  };

  const handlePlaceOrder = async () => {
    if (!canPlaceOrder) return;
    setIsPlacingOrder(true);
    try {
      const payloadItems = Object.entries(build).map(([id, qty]) => ({
        menuItemId: id,
        quantity: qty,
        isRewardFree: rewardApplied && orderSummary.freeRewardItemId === id
      }));
      const payload = { customerId: activeCustomer?.id, paymentMethod: paymentMethod!, rewardApplied, items: payloadItems };
      const result = await placeOrder(payload);
      toast.success("Order placed successfully");
      AppOrderDetail.navigateToDetail(router, { orderId: result.orderId });
    } catch (e: any) {
      toast.error(e.message || "Failed to place order");
      setIsPlacingOrder(false);
    }
  };

  return {
    state: {
      isLoadingInitial, menuItems, loyaltyProgram, activeCustomer, searchKeyword, searchResults,
      isCreateDialogOpen, newCustomerForm, dietaryTagsInput, build, rewardApplied, paymentMethod,
      isPlacingOrder, bases, toppings, orderSummary, canPlaceOrder, params,
      PAYMENT_METHOD_LABELS, MENU_ITEM_CATEGORY_LABELS, STOCK_STATE_LABELS
    },
    handlers: {
      handleCustomerSearchChange, handleCompositionStart, handleCompositionEnd, handleSelectCustomer,
      handleClearCustomer, handleNewCustomerChange, handleSubmitNewCustomer, handleSetItemQuantity,
      handleClearOrder, handlePlaceOrder, setRewardApplied, setPaymentMethod, setIsCreateDialogOpen,
      setDietaryTagsInput
    }
  };
};
