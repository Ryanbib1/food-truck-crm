'use client';

import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { AppNewOrder, AppOrderDetail } from '@/app/route-params';
import type { CustomerSummary, CustomerDetail, MenuItemInfo, LoyaltyProgrammeInfo, PaymentMethodType, MenuItemCategoryType, StockStateType, CreateCustomerInput } from '@/app/types/AppNewOrder';
import { searchCustomers, createCustomer, getCustomerDetail, getMenuData, getReorderData, placeOrder } from '@/app/actions/AppNewOrder';
import { toast } from "sonner";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

// ===== Local Types =====
interface LocalCustomerDetail {
  id: string;
  name: string;
  phone: string;
  loyaltyPoints: number;
  dietaryNotesText: string | null;
  dietaryTags: string[] | null;
  paymentPreference: PaymentMethodType | null;
  visitCount: number;
  isRewardAvailable: boolean;
}
interface LocalCreateCustomerInput {
  name: string;
  phone: string;
  email?: string;
  dietaryNotesText?: string;
  dietaryTags?: string[];
}

// ===== 枚举映射 =====
const PAYMENT_METHOD_LABELS: Record<PaymentMethodType, string> = {
  CASH: 'Cash',
  CREDIT_CARD: 'Credit Card',
  ZELLE: 'Zelle'
};
const MENU_ITEM_CATEGORY_LABELS: Record<MenuItemCategoryType, string> = {
  BASE: 'Base',
  TOPPING: 'Topping'
};
const STOCK_STATE_LABELS: Record<StockStateType, string> = {
  IN_STOCK: 'In Stock',
  OUT_OF_STOCK: 'Out of Stock'
};

// ===== 页面入参 =====
const getParams = AppNewOrder.getParams;
export default function AppNewOrderPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const params = useMemo(() => getParams(searchParams), [searchParams]);

  // ===== State =====
  const [isLoadingInitial, setIsLoadingInitial] = useState(true);

  // Reference Data
  const [menuItems, setMenuItems] = useState<MenuItemInfo[]>([]);
  const [loyaltyProgram, setLoyaltyProgram] = useState<LoyaltyProgrammeInfo | null>(null);

  // Customer State
  const [activeCustomer, setActiveCustomer] = useState<LocalCustomerDetail | null>(null);
  const [searchKeyword, setSearchKeyword] = useState('');
  const [searchResults, setSearchResults] = useState<CustomerSummary[]>([]);
  const isComposingRef = useRef(false);

  // Create Customer Form State
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [newCustomerForm, setNewCustomerForm] = useState<LocalCreateCustomerInput>({
    name: '',
    phone: '',
    email: '',
    dietaryNotesText: '',
    dietaryTags: []
  });
  const [dietaryTagsInput, setDietaryTagsInput] = useState('');

  // Order Build State
  const [build, setBuild] = useState<Record<string, number>>({}); // menuItemId -> quantity
  const [rewardApplied, setRewardApplied] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodType | null>(null);

  // Submitting State
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);

  // ===== Helper =====
  const toLocalCustomerDetail = (customer: CustomerDetail): LocalCustomerDetail => ({
    id: customer.id,
    name: customer.name,
    phone: customer.phone,
    loyaltyPoints: customer.loyaltyPoints,
    dietaryNotesText: customer.dietaryNotesText,
    dietaryTags: customer.dietaryTags ?? null,
    paymentPreference: customer.paymentPreference,
    visitCount: customer.visitCount,
    isRewardAvailable: 'isRewardAvailable' in customer ? customer.isRewardAvailable : false
  });

  // ===== Effects =====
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
            // Only add if currently in stock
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
    return () => {
      isMounted = false;
    };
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

  // Ensure reward is toggled off if customer changes to someone ineligible
  useEffect(() => {
    if (activeCustomer && !activeCustomer.isRewardAvailable) {
      setRewardApplied(false);
    }
    if (!activeCustomer) {
      setRewardApplied(false);
    }
  }, [activeCustomer]);

  // ===== Computed/Derived State =====
  const bases = useMemo(() => menuItems.filter(m => m.category === 'BASE'), [menuItems]);
  const toppings = useMemo(() => menuItems.filter(m => m.category === 'TOPPING'), [menuItems]);
  const orderSummary = useMemo(() => {
    let subtotal = 0;
    let baseCount = 0;
    let premiumCandidates: {
      id: string;
      price: number;
    }[] = [];
    const lines: Array<{
      id: string;
      name: string;
      price: number;
      qty: number;
      isBase: boolean;
    }> = [];
    Object.entries(build).forEach(([id, qty]) => {
      if (qty <= 0) return;
      const item = menuItems.find(m => m.id === id);
      if (!item) return;
      if (item.category === 'BASE') baseCount += qty;
      if (item.category === 'TOPPING' && item.isPremiumReward) {
        for (let i = 0; i < qty; i++) {
          premiumCandidates.push({
            id,
            price: item.price
          });
        }
      }
      subtotal += item.price * qty;
      lines.push({
        id,
        name: item.name,
        price: item.price,
        qty,
        isBase: item.category === 'BASE'
      });
    });
    let discount = 0;
    let freeRewardItemId: string | null = null;
    if (rewardApplied && premiumCandidates.length > 0) {
      // Sort candidates by price descending to give the best value reward
      premiumCandidates.sort((a, b) => b.price - a.price);
      freeRewardItemId = premiumCandidates[0].id;
      discount = premiumCandidates[0].price;
    }
    return {
      subtotal,
      discount,
      total: subtotal - discount,
      baseCount,
      hasPremiumForReward: premiumCandidates.length > 0,
      lines,
      freeRewardItemId
    };
  }, [build, menuItems, rewardApplied]);
  const canPlaceOrder = orderSummary.baseCount === 1 && paymentMethod !== null && (!rewardApplied || orderSummary.hasPremiumForReward);

  // ===== Handlers =====
  const handleCustomerSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchKeyword(e.target.value);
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
  const handleNewCustomerChange = <K extends keyof LocalCreateCustomerInput,>(field: K, value: LocalCreateCustomerInput[K]) => {
    setNewCustomerForm(prev => ({
      ...prev,
      [field]: value
    }));
  };
  const handleSubmitNewCustomer = async () => {
    try {
      const tags = dietaryTagsInput.split(',').map((s, index) => s.trim()).filter(Boolean);
      const payload: CreateCustomerInput = {
        ...newCustomerForm,
        dietaryTags: tags.length > 0 ? tags : undefined
      };
      const res = await createCustomer(payload);
      toast.success("Customer created successfully");
      setIsCreateDialogOpen(false);
      setNewCustomerForm({
        name: '',
        phone: '',
        email: '',
        dietaryNotesText: '',
        dietaryTags: []
      });
      setDietaryTagsInput('');
      handleSelectCustomer(res.id);
    } catch (e: any) {
      toast.error(e.message);
    }
  };
  const handleSetItemQuantity = (item: MenuItemInfo, delta: number) => {
    if (item.stockState === 'OUT_OF_STOCK') return;
    setBuild(prev => {
      const currentQty = prev[item.id] || 0;
      const nextQty = Math.max(0, currentQty + delta);
      const newState = {
        ...prev
      };
      if (item.category === 'BASE' && delta > 0) {
        // Enforce single base selection
        Object.keys(newState).forEach(key => {
          const m = menuItems.find(x => x.id === key);
          if (m?.category === 'BASE') delete newState[key];
        });
        newState[item.id] = 1;
      } else {
        if (nextQty === 0) {
          delete newState[item.id];
        } else {
          newState[item.id] = nextQty;
        }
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
      const payloadItems = Object.entries(build).map(([id, qty], index) => {
        let isFree = false;
        if (rewardApplied && orderSummary.freeRewardItemId === id) {
          isFree = true;
        }
        return {
          menuItemId: id,
          quantity: qty,
          isRewardFree: isFree
        };
      });
      const payload = {
        customerId: activeCustomer?.id,
        paymentMethod: paymentMethod!,
        rewardApplied,
        items: payloadItems
      };
      const result = await placeOrder(payload);
      toast.success("Order placed successfully");
      AppOrderDetail.navigateToDetail(router, {
        orderId: result.orderId
      });
    } catch (e: any) {
      toast.error(e.message || "Failed to place order");
      setIsPlacingOrder(false); // only reset on fail, on success we navigate away
    }
  };

  // ===== Render =====
  if (isLoadingInitial) {
    return <div data-api-unique-id='appneworderview-skeleton-with-logic-rc7a98a10c53b72b7-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic'>Loading order session...</div>;
  }
  return <div data-api-unique-id='appneworderview-skeleton-with-logic-r62b74643d2e2e74f-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic'>
      {/* 1. Page Header */}
      <header data-api-unique-id='appneworderview-skeleton-with-logic-r6020731182c8780b-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic'>
        <h2 data-api-unique-id='appneworderview-skeleton-with-logic-rbff47ee48457dba2-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic'>New Order</h2>
        {params.reorderFromOrderId && <Badge data-api-unique-id='appneworderview-skeleton-with-logic-r99b55cc247214565-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic'>Reordering from #{params.reorderFromOrderId.slice(-6)}</Badge>}
        <Button variant="ghost" onClick={handleClearOrder} disabled={Object.keys(build).length === 0} data-api-unique-id='appneworderview-skeleton-with-logic-ra194f19f1822f3a1-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic'>
          Clear Order
        </Button>
      </header>

      {/* 2. Customer Section */}
      <section data-api-unique-id='appneworderview-skeleton-with-logic-ra1dabc31978acd82-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic'>
        <Card data-api-unique-id='appneworderview-skeleton-with-logic-rc71f7c944ad82ea6-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic'>
          <CardHeader data-api-unique-id='appneworderview-skeleton-with-logic-r065cfa1834eb0d70-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic'>
            <CardTitle data-api-unique-id='appneworderview-skeleton-with-logic-rbef5fde1cdab1d0a-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic'>Customer</CardTitle>
          </CardHeader>
          <CardContent data-api-unique-id='appneworderview-skeleton-with-logic-rfde5452077981a43-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic'>
            {!activeCustomer ? <div data-api-unique-id='appneworderview-skeleton-with-logic-r00da7fb42b92fb99-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic'>
                <Input placeholder="Search by Name or Phone" value={searchKeyword} onChange={handleCustomerSearchChange} onCompositionStart={() => {
              isComposingRef.current = true;
            }} onCompositionEnd={() => {
              isComposingRef.current = false;
              setSearchKeyword(searchKeyword);
            }} data-api-unique-id='appneworderview-skeleton-with-logic-r8e99f5374fb4f518-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic' />
                
                {searchResults.length > 0 && <ul data-api-unique-id='appneworderview-skeleton-with-logic-raa849766ba9ab8ca-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic'>
                    {searchResults.map((c, index) => <li key={c.id} data-api-unique-id='appneworderview-skeleton-with-logic-r745deb30128c14d2-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic' data-api-in-loop='1'>
                        <Button variant="ghost" onClick={() => handleSelectCustomer(c.id)} data-api-unique-id='appneworderview-skeleton-with-logic-r35a6ce3ca42f0d29-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`searchResults-${index}-name`} data-api-map-var-name='c'>
                          {c.name} - {c.phone} (Pts: {c.loyaltyPoints})
                        </Button>
                      </li>)}
                  </ul>}

                <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen} data-api-unique-id='appneworderview-skeleton-with-logic-r1d510aec69f9cdb1-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic'>
                  <DialogTrigger asChild data-api-unique-id='appneworderview-skeleton-with-logic-r1f7234c4cea37f07-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic'>
                    <Button data-api-unique-id='appneworderview-skeleton-with-logic-rad5b73115ab1432c-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic'>Add New Customer</Button>
                  </DialogTrigger>
                  <DialogContent data-api-unique-id='appneworderview-skeleton-with-logic-r0a6c3a0b2651e6a6-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic'>
                    <DialogHeader data-api-unique-id='appneworderview-skeleton-with-logic-r034ff6525fac7b94-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic'>
                      <DialogTitle data-api-unique-id='appneworderview-skeleton-with-logic-r16a77e5fd9067fa7-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic'>Create Customer</DialogTitle>
                    </DialogHeader>
                    <div data-api-unique-id='appneworderview-skeleton-with-logic-r06b3be4ec5db587a-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic'>
                      <Input placeholder="Name" value={newCustomerForm.name} onChange={e => handleNewCustomerChange('name', e.target.value)} data-api-unique-id='appneworderview-skeleton-with-logic-r134768a82f2aa0e0-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic' />
                      <Input placeholder="Phone (digits only)" value={newCustomerForm.phone} onChange={e => handleNewCustomerChange('phone', e.target.value)} data-api-unique-id='appneworderview-skeleton-with-logic-rce57e44021a2b2bd-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic' />
                      <Input placeholder="Email (optional)" value={newCustomerForm.email} onChange={e => handleNewCustomerChange('email', e.target.value)} data-api-unique-id='appneworderview-skeleton-with-logic-ra8a048d776d11364-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic' />
                      <Textarea placeholder="Dietary Notes (optional)" value={newCustomerForm.dietaryNotesText} onChange={e => handleNewCustomerChange('dietaryNotesText', e.target.value)} data-api-unique-id='appneworderview-skeleton-with-logic-rdea821429a715160-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic' />
                      <Input placeholder="Tags (comma separated e.g. DAIRY_FREE, VEGAN)" value={dietaryTagsInput} onChange={e => setDietaryTagsInput(e.target.value)} data-api-unique-id='appneworderview-skeleton-with-logic-r0073c0d9df980b1c-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic' />
                      <Button onClick={handleSubmitNewCustomer} data-api-unique-id='appneworderview-skeleton-with-logic-r717b9310b49710c5-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic'>Save & Select</Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </div> : <div data-api-unique-id='appneworderview-skeleton-with-logic-r672d051e08f088f3-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic'>
                <h3 data-api-unique-id='appneworderview-skeleton-with-logic-rbb49b4e69fa9e14a-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic'>{activeCustomer.name}</h3>
                <p data-api-unique-id='appneworderview-skeleton-with-logic-r5402e865e63c81d3-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic'>{activeCustomer.phone}</p>
                <div data-api-unique-id='appneworderview-skeleton-with-logic-rc2edbbe74aca99cd-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic'>
                  <Badge data-api-unique-id='appneworderview-skeleton-with-logic-r9ac08a90f55819fb-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic'>Visit {activeCustomer.visitCount + 1}</Badge>
                  <Badge data-api-unique-id='appneworderview-skeleton-with-logic-rbe9861618ba34c4b-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic'>{activeCustomer.loyaltyPoints} Points</Badge>
                  {activeCustomer.paymentPreference && <Badge data-api-unique-id='appneworderview-skeleton-with-logic-ra8ec1f45515abc9d-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic'>Prefers {PAYMENT_METHOD_LABELS[activeCustomer.paymentPreference]}</Badge>}
                  {activeCustomer.dietaryTags?.map(tag => <Badge key={tag} data-api-unique-id='appneworderview-skeleton-with-logic-r8b837b6923ecbd2a-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic'>{tag}</Badge>)}
                </div>
                {activeCustomer.dietaryNotesText && <p data-api-unique-id='appneworderview-skeleton-with-logic-rda9b76e707826669-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic'>Notes: {activeCustomer.dietaryNotesText}</p>}
                <Button variant="link" onClick={handleClearCustomer} data-api-unique-id='appneworderview-skeleton-with-logic-rd74b7d0a01609cd2-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic'>Change Customer</Button>
              </div>}
          </CardContent>
        </Card>
      </section>

      {/* 3. Loyalty & Rewards Banner */}
      {activeCustomer?.isRewardAvailable && loyaltyProgram && <section data-api-unique-id='appneworderview-skeleton-with-logic-r5737b2d1efe9b4c6-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic'>
          <Card data-api-unique-id='appneworderview-skeleton-with-logic-r3ca0310f562fca37-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic'>
            <CardContent data-api-unique-id='appneworderview-skeleton-with-logic-r1d94e67e17924c31-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic'>
              <p data-api-unique-id='appneworderview-skeleton-with-logic-r7a9454c0e4d65f6f-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic'>Reward Available: {loyaltyProgram.rewardDescription}</p>
              <div data-api-unique-id='appneworderview-skeleton-with-logic-r331cfa325f89b07c-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic'>
                <span data-api-unique-id='appneworderview-skeleton-with-logic-r22dd94ecd4d188c9-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic'>Redeem on this order</span>
                <Switch checked={rewardApplied} onCheckedChange={setRewardApplied} data-api-unique-id='appneworderview-skeleton-with-logic-rbdfa2103e46ea325-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic' />
              </div>
              {rewardApplied && !orderSummary.hasPremiumForReward && <p data-api-unique-id='appneworderview-skeleton-with-logic-r7d9b05ffdde32ded-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic'>Please select a premium topping to apply the reward.</p>}
            </CardContent>
          </Card>
        </section>}

      {/* 4. Menu Section: Foundation */}
      <section data-api-unique-id='appneworderview-skeleton-with-logic-r5dd5e896d0925d87-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic'>
        <Card data-api-unique-id='appneworderview-skeleton-with-logic-r855bbe0278e365ea-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic'>
          <CardHeader data-api-unique-id='appneworderview-skeleton-with-logic-r189aa64d2f680ebe-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic'>
            <CardTitle data-api-unique-id='appneworderview-skeleton-with-logic-r2b352eea526ead4d-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic'>1. Select Base (Required)</CardTitle>
          </CardHeader>
          <CardContent data-api-unique-id='appneworderview-skeleton-with-logic-r0b88183b634373cd-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic'>
            {bases.length === 0 ? <p data-api-unique-id='appneworderview-skeleton-with-logic-r2aa3110e65297dac-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic'>No bases available.</p> : <div data-api-unique-id='appneworderview-skeleton-with-logic-rfa921fba9f47cc84-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic'>
                {bases.map((item, index) => {
              const isSelected = (build[item.id] || 0) > 0;
              const isOOS = item.stockState === 'OUT_OF_STOCK';
              return <Card key={item.id} onClick={() => !isOOS && handleSetItemQuantity(item, isSelected ? -1 : 1)} data-api-unique-id='appneworderview-skeleton-with-logic-rf9dec43a57fa0981-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic' data-api-in-loop='1'>
                      <CardContent data-api-unique-id='appneworderview-skeleton-with-logic-r496b92da97f464e3-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic' data-api-in-loop='1'>
                        <p data-api-unique-id='appneworderview-skeleton-with-logic-r0331e73fc8429dfb-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`bases-${index}-name`} data-api-map-var-name='item'>{item.name}</p>
                        <p data-api-unique-id='appneworderview-skeleton-with-logic-r861dbde0912dd6ef-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic' data-api-in-loop='1'>£{item.price.toFixed(2)}</p>
                        {isSelected && <Badge data-api-unique-id='appneworderview-skeleton-with-logic-rb8d53e9ed2983ce1-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic' data-api-in-loop='1'>Selected</Badge>}
                        {isOOS && <Badge data-api-unique-id='appneworderview-skeleton-with-logic-rb03f96fa56f4ca8c-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic' data-api-in-loop='1'>{STOCK_STATE_LABELS[item.stockState]}</Badge>}
                      </CardContent>
                    </Card>;
            })}
              </div>}
          </CardContent>
        </Card>
      </section>

      {/* 5. Menu Section: Fillings & Toppings */}
      <section data-api-unique-id='appneworderview-skeleton-with-logic-r5511f38ca471c253-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic'>
        <Card data-api-unique-id='appneworderview-skeleton-with-logic-r112942790300b935-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic'>
          <CardHeader data-api-unique-id='appneworderview-skeleton-with-logic-rd8af6a2eb0dfeea5-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic'>
            <CardTitle data-api-unique-id='appneworderview-skeleton-with-logic-ra2cf3ca275827ee5-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic'>2. Add Toppings</CardTitle>
          </CardHeader>
          <CardContent data-api-unique-id='appneworderview-skeleton-with-logic-r6366d0624c665cb2-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic'>
            {toppings.length === 0 ? <p data-api-unique-id='appneworderview-skeleton-with-logic-r08ff5c673ba7934f-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic'>No toppings available.</p> : <ul data-api-unique-id='appneworderview-skeleton-with-logic-r566b5686c33a6df3-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic'>
                {toppings.map((item, index) => {
              const qty = build[item.id] || 0;
              const isOOS = item.stockState === 'OUT_OF_STOCK';
              const isFreeInstance = rewardApplied && orderSummary.freeRewardItemId === item.id;
              return <li key={item.id} data-api-unique-id='appneworderview-skeleton-with-logic-r2e016d8596af1aec-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic' data-api-in-loop='1'>
                      <div data-api-unique-id='appneworderview-skeleton-with-logic-r42ed6008fa825b6b-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic' data-api-in-loop='1'>
                        <span data-api-unique-id='appneworderview-skeleton-with-logic-r9dccdb68a1dfcb18-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`toppings-${index}-name`} data-api-map-var-name='item'>{item.name}</span>
                        <span data-api-unique-id='appneworderview-skeleton-with-logic-r7b487dd09df51c69-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic' data-api-in-loop='1'>+£{item.price.toFixed(2)}</span>
                        {item.isPremiumReward && <Badge data-api-unique-id='appneworderview-skeleton-with-logic-r777fe9f1f57a6add-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic' data-api-in-loop='1'>Premium</Badge>}
                        {isFreeInstance && <Badge data-api-unique-id='appneworderview-skeleton-with-logic-r9bbe26bb1dcb4d2a-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic' data-api-in-loop='1'>FREE</Badge>}
                        {isOOS && <Badge data-api-unique-id='appneworderview-skeleton-with-logic-re0d0fd190b729ca8-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic' data-api-in-loop='1'>{STOCK_STATE_LABELS[item.stockState]}</Badge>}
                      </div>
                      <div data-api-unique-id='appneworderview-skeleton-with-logic-r1470a90cc6ff828d-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic' data-api-in-loop='1'>
                        <Button disabled={isOOS || qty <= 0} onClick={() => handleSetItemQuantity(item, -1)} data-api-unique-id='appneworderview-skeleton-with-logic-r051cea43439973c8-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic' data-api-in-loop='1'>-</Button>
                        <span data-api-unique-id='appneworderview-skeleton-with-logic-r6301010e51e1afd4-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic' data-api-in-loop='1'>{qty}</span>
                        <Button disabled={isOOS} onClick={() => handleSetItemQuantity(item, 1)} data-api-unique-id='appneworderview-skeleton-with-logic-r32de327b738fd3f3-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic' data-api-in-loop='1'>+</Button>
                      </div>
                    </li>;
            })}
              </ul>}
          </CardContent>
        </Card>
      </section>

      {/* 6. Order Summary Sheet */}
      <section data-api-unique-id='appneworderview-skeleton-with-logic-r97e960f82df488fe-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic'>
        <Card data-api-unique-id='appneworderview-skeleton-with-logic-rd24bcabe7c99e88e-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic'>
          <CardHeader data-api-unique-id='appneworderview-skeleton-with-logic-rc50914e30b9297b1-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic'>
            <CardTitle data-api-unique-id='appneworderview-skeleton-with-logic-rbf2d4d4530b6014b-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic'>3. Build Summary</CardTitle>
          </CardHeader>
          <CardContent data-api-unique-id='appneworderview-skeleton-with-logic-rfbb15d435bc0f595-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic'>
            {orderSummary.lines.length === 0 ? <p data-api-unique-id='appneworderview-skeleton-with-logic-r852fafeed87b703d-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic'>Order is empty.</p> : <ul data-api-unique-id='appneworderview-skeleton-with-logic-r0fbc2ef9c6c1ffe3-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic'>
                {orderSummary.lines.map((line, index) => <li key={line.id} data-api-unique-id='appneworderview-skeleton-with-logic-rcae0affb1e32c89c-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`orderSummary.lines-${index}-name`} data-api-map-var-name='line'>
                    {line.name} x{line.qty} - £{(line.price * line.qty).toFixed(2)}
                  </li>)}
              </ul>}
            <div data-api-unique-id='appneworderview-skeleton-with-logic-r262666df9e4c3324-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic'>
              <p data-api-unique-id='appneworderview-skeleton-with-logic-r4bf63e1b6c6a65c0-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic'>Subtotal: £{orderSummary.subtotal.toFixed(2)}</p>
              {orderSummary.discount > 0 && <p data-api-unique-id='appneworderview-skeleton-with-logic-rc23dcbe93b284947-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic'>Loyalty Reward Applied: -£{orderSummary.discount.toFixed(2)}</p>}
              <h3 data-api-unique-id='appneworderview-skeleton-with-logic-r1b3d2f2f9f854bf9-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic'>Grand Total: £{orderSummary.total.toFixed(2)}</h3>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* 7. Payment Method Section */}
      <section data-api-unique-id='appneworderview-skeleton-with-logic-r12cbffc74a50f296-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic'>
        <Card data-api-unique-id='appneworderview-skeleton-with-logic-rc0b4ca9c7a1ad0ed-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic'>
          <CardHeader data-api-unique-id='appneworderview-skeleton-with-logic-rd062d9ea562f826d-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic'>
            <CardTitle data-api-unique-id='appneworderview-skeleton-with-logic-rdc26162b3671c645-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic'>4. Payment Method</CardTitle>
          </CardHeader>
          <CardContent data-api-unique-id='appneworderview-skeleton-with-logic-rb70bda9bc4a5b6be-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic'>
            <div data-api-unique-id='appneworderview-skeleton-with-logic-r334a362597644b48-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic'>
              {(['CASH', 'CREDIT_CARD', 'ZELLE'] as PaymentMethodType[]).map((method, index) => <Button key={method} variant={paymentMethod === method ? "default" : "outline"} onClick={() => setPaymentMethod(method)} data-api-unique-id='appneworderview-skeleton-with-logic-rbd26044b7fc56385-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic' data-api-in-loop='1'>
                  {PAYMENT_METHOD_LABELS[method]}
                </Button>)}
            </div>
          </CardContent>
        </Card>
      </section>

      {/* 8. Checkout Footer */}
      <footer data-api-unique-id='appneworderview-skeleton-with-logic-re60165e65ad6c90e-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic'>
        {!canPlaceOrder && <p data-api-unique-id='appneworderview-skeleton-with-logic-rd90722679f041876-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic'>
            {orderSummary.baseCount !== 1 && "Select exactly one Base. "}
            {paymentMethod === null && "Select a Payment Method. "}
            {rewardApplied && !orderSummary.hasPremiumForReward && "Select a premium topping for reward."}
          </p>}
        <Button disabled={!canPlaceOrder || isPlacingOrder} onClick={handlePlaceOrder} data-api-unique-id='appneworderview-skeleton-with-logic-rcfd5e453113ea3a2-s1296523439' data-api-unique-page-name='src/app/components/AppNewOrderView_skeleton_with_logic'>
          Place Order • £{orderSummary.total.toFixed(2)}
        </Button>
      </footer>
    </div>;
}