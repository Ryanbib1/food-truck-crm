'use client';

import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { OrderManagement, AdminDashboard } from '@/backend/route-params';
import { getOrderList, searchCustomers, advanceOrderStatus, cancelOrder } from '@/backend/actions/OrderManagement';
import type { OrderStatus, PaymentMethod, MenuItemCategory, OrderData, CustomerOption, GetOrderListInput } from '@/backend/actions/OrderManagement';
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

// ===== 枚举映射 =====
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
export default function OrderManagementPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const routeParams = useMemo(() => OrderManagement.getParams(searchParams), [searchParams]);

  // ===== State =====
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

  // ===== Selectors & Derived State =====
  const selectedOrder = useMemo(() => {
    return orders.find(o => o.id === selectedOrderId) || null;
  }, [orders, selectedOrderId]);
  useEffect(() => {
    if (selectedOrderId && !orders.some(o => o.id === selectedOrderId)) {
      setSelectedOrderId(null);
    }
  }, [orders, selectedOrderId]);

  // ===== Handlers =====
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
  const handleStatusTabChange = (val: string) => {
    setPage(1);
    if (val === 'ALL') {
      OrderManagement.navigateToDefault(router);
    } else {
      OrderManagement.navigateToWithStatus(router, {
        status: val
      });
    }
  };
  const handleDateRangeApply = () => {
    if (startDateInput && endDateInput) {
      setPage(1);
      OrderManagement.navigateToWithDateRange(router, {
        startDate: startDateInput,
        endDate: endDateInput
      });
    } else {
      toast.error('Please specify both start and end dates');
    }
  };
  const handleClearFilters = () => {
    setPage(1);
    setStartDateInput('');
    setEndDateInput('');
    setCustomerKeyword('');
    setCustomerOptions([]);
    OrderManagement.navigateToDefault(router);
  };
  const fetchCustomers = useCallback(async (keyword: string) => {
    if (!keyword.trim()) {
      setCustomerOptions([]);
      return;
    }
    try {
      const {
        customers
      } = await searchCustomers({
        keyword
      });
      setCustomerOptions(customers);
    } catch (error: unknown) {
      toast.error((error as Error).message);
    }
  }, []);
  const handleCustomerKeywordChange = (val: string) => {
    setCustomerKeyword(val);
    if (!isComposingRef.current) {
      fetchCustomers(val);
    }
  };
  const handleCustomerSelect = (customerId: string) => {
    setPage(1);
    OrderManagement.navigateToWithCustomer(router, {
      customerId
    });
  };
  const handleAdvanceAction = async (orderId: string) => {
    try {
      await advanceOrderStatus({
        orderId
      });
      toast.success('Order status advanced successfully');
      loadOrders();
    } catch (error: unknown) {
      toast.error((error as Error).message);
    }
  };
  const handleCancelAction = async (orderId: string) => {
    try {
      await cancelOrder({
        orderId
      });
      toast.success('Order cancelled successfully');
      loadOrders();
    } catch (error: unknown) {
      toast.error((error as Error).message);
    }
  };
  const navigateToDashboardToday = () => {
    AdminDashboard.navigateToWithReportRange(router, {
      reportRange: 'TODAY'
    });
  };

  // ===== Render =====
  return <main data-api-unique-id='ordermanagementview-skeleton-with-logic-rbef3fe7e31186270-s448543306' data-api-unique-page-name='src/backend/components/OrderManagementView_skeleton_with_logic'>
      <header data-api-unique-id='ordermanagementview-skeleton-with-logic-r7a41a96c13444a80-s448543306' data-api-unique-page-name='src/backend/components/OrderManagementView_skeleton_with_logic'>
        <h2 data-api-unique-id='ordermanagementview-skeleton-with-logic-r18c17b4cb8064bff-s448543306' data-api-unique-page-name='src/backend/components/OrderManagementView_skeleton_with_logic'>Order Management</h2>
        <nav data-api-unique-id='ordermanagementview-skeleton-with-logic-rfc342bee6240d2ae-s448543306' data-api-unique-page-name='src/backend/components/OrderManagementView_skeleton_with_logic'>
           <Button onClick={() => AdminDashboard.navigateToDefault(router)} data-api-unique-id='ordermanagementview-skeleton-with-logic-r56f9c861fff86494-s448543306' data-api-unique-page-name='src/backend/components/OrderManagementView_skeleton_with_logic'>General Dashboard</Button>
           <Button onClick={navigateToDashboardToday} data-api-unique-id='ordermanagementview-skeleton-with-logic-r70bbaebe0c0f371f-s448543306' data-api-unique-page-name='src/backend/components/OrderManagementView_skeleton_with_logic'>Today's Dashboard</Button>
        </nav>
        
        <section data-api-unique-id='ordermanagementview-skeleton-with-logic-r9c7d0b707cddd9cc-s448543306' data-api-unique-page-name='src/backend/components/OrderManagementView_skeleton_with_logic'>
          <h3 data-api-unique-id='ordermanagementview-skeleton-with-logic-r36145d129e2655ac-s448543306' data-api-unique-page-name='src/backend/components/OrderManagementView_skeleton_with_logic'>Filters</h3>
          <Tabs onValueChange={handleStatusTabChange} value={routeParams.status || 'ALL'} data-api-unique-id='ordermanagementview-skeleton-with-logic-rd6020c4bb6264b16-s448543306' data-api-unique-page-name='src/backend/components/OrderManagementView_skeleton_with_logic'>
             <TabsList data-api-unique-id='ordermanagementview-skeleton-with-logic-r8bdfc157c6e92c8f-s448543306' data-api-unique-page-name='src/backend/components/OrderManagementView_skeleton_with_logic'>
               <TabsTrigger value="ALL" data-api-unique-id='ordermanagementview-skeleton-with-logic-r7113be7d4fcd8a44-s448543306' data-api-unique-page-name='src/backend/components/OrderManagementView_skeleton_with_logic'>All Status</TabsTrigger>
               <TabsTrigger value="TODO" data-api-unique-id='ordermanagementview-skeleton-with-logic-r97ecdb7add7b208d-s448543306' data-api-unique-page-name='src/backend/components/OrderManagementView_skeleton_with_logic'>{STATUS_LABELS.TODO}</TabsTrigger>
               <TabsTrigger value="IN_PROGRESS" data-api-unique-id='ordermanagementview-skeleton-with-logic-r11f17c6a63a6da31-s448543306' data-api-unique-page-name='src/backend/components/OrderManagementView_skeleton_with_logic'>{STATUS_LABELS.IN_PROGRESS}</TabsTrigger>
               <TabsTrigger value="DONE" data-api-unique-id='ordermanagementview-skeleton-with-logic-rd41159e2568a311a-s448543306' data-api-unique-page-name='src/backend/components/OrderManagementView_skeleton_with_logic'>{STATUS_LABELS.DONE}</TabsTrigger>
               <TabsTrigger value="CANCELLED" data-api-unique-id='ordermanagementview-skeleton-with-logic-r90dc9ae62a23c747-s448543306' data-api-unique-page-name='src/backend/components/OrderManagementView_skeleton_with_logic'>{STATUS_LABELS.CANCELLED}</TabsTrigger>
             </TabsList>
          </Tabs>

          <div data-api-unique-id='ordermanagementview-skeleton-with-logic-rc39b86e7456c789f-s448543306' data-api-unique-page-name='src/backend/components/OrderManagementView_skeleton_with_logic'>
            <label data-api-unique-id='ordermanagementview-skeleton-with-logic-r0772330fbaf44407-s448543306' data-api-unique-page-name='src/backend/components/OrderManagementView_skeleton_with_logic'>Date Range Filter</label>
            <Input type="date" value={startDateInput} onChange={e => setStartDateInput(e.target.value)} data-api-unique-id='ordermanagementview-skeleton-with-logic-rbf71343b3651dbc4-s448543306' data-api-unique-page-name='src/backend/components/OrderManagementView_skeleton_with_logic' />
            <Input type="date" value={endDateInput} onChange={e => setEndDateInput(e.target.value)} data-api-unique-id='ordermanagementview-skeleton-with-logic-r471b321eb761dbd2-s448543306' data-api-unique-page-name='src/backend/components/OrderManagementView_skeleton_with_logic' />
            <Button onClick={handleDateRangeApply} data-api-unique-id='ordermanagementview-skeleton-with-logic-r67a5bf01a84c9b25-s448543306' data-api-unique-page-name='src/backend/components/OrderManagementView_skeleton_with_logic'>Apply Dates</Button>
          </div>

          <div data-api-unique-id='ordermanagementview-skeleton-with-logic-r7e21e24f1f48cf1c-s448543306' data-api-unique-page-name='src/backend/components/OrderManagementView_skeleton_with_logic'>
            <label data-api-unique-id='ordermanagementview-skeleton-with-logic-r82d258659ab1ea56-s448543306' data-api-unique-page-name='src/backend/components/OrderManagementView_skeleton_with_logic'>Customer Search Filter</label>
            <Input placeholder="Search by name or phone..." value={customerKeyword} onChange={e => handleCustomerKeywordChange(e.target.value)} onCompositionStart={() => isComposingRef.current = true} onCompositionEnd={e => {
            isComposingRef.current = false;
            fetchCustomers(e.currentTarget.value);
          }} data-api-unique-id='ordermanagementview-skeleton-with-logic-rb13f5a0e57c9c217-s448543306' data-api-unique-page-name='src/backend/components/OrderManagementView_skeleton_with_logic' />
            {customerOptions.length > 0 && <Select onValueChange={handleCustomerSelect} data-api-unique-id='ordermanagementview-skeleton-with-logic-r0263e1232b7bfead-s448543306' data-api-unique-page-name='src/backend/components/OrderManagementView_skeleton_with_logic'>
                <SelectTrigger data-api-unique-id='ordermanagementview-skeleton-with-logic-r733a8ed16a534dc0-s448543306' data-api-unique-page-name='src/backend/components/OrderManagementView_skeleton_with_logic'>
                  <SelectValue placeholder="Select a customer to filter" data-api-unique-id='ordermanagementview-skeleton-with-logic-rce2d4030b492a36e-s448543306' data-api-unique-page-name='src/backend/components/OrderManagementView_skeleton_with_logic' />
                </SelectTrigger>
                <SelectContent data-api-unique-id='ordermanagementview-skeleton-with-logic-rb5ba36d35ffc64b9-s448543306' data-api-unique-page-name='src/backend/components/OrderManagementView_skeleton_with_logic'>
                  {customerOptions.map((opt, index) => <SelectItem key={opt.id} value={opt.id} data-api-unique-id='ordermanagementview-skeleton-with-logic-r0cfe146129cb1059-s448543306' data-api-unique-page-name='src/backend/components/OrderManagementView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`customerOptions-${index}-name`} data-api-map-var-name='opt'>
                      {opt.name} - {opt.phone}
                    </SelectItem>)}
                </SelectContent>
              </Select>}
          </div>

          <Button onClick={handleClearFilters} variant="secondary" data-api-unique-id='ordermanagementview-skeleton-with-logic-r0fbd578b069570d4-s448543306' data-api-unique-page-name='src/backend/components/OrderManagementView_skeleton_with_logic'>Clear All Filters</Button>
        </section>
      </header>

      <section data-api-unique-id='ordermanagementview-skeleton-with-logic-ra57a4261c90f4caf-s448543306' data-api-unique-page-name='src/backend/components/OrderManagementView_skeleton_with_logic'>
        <div data-api-unique-id='ordermanagementview-skeleton-with-logic-r3d465ed430e4a9fc-s448543306' data-api-unique-page-name='src/backend/components/OrderManagementView_skeleton_with_logic'>
          <h3 data-api-unique-id='ordermanagementview-skeleton-with-logic-r6545aebcc6a1ee40-s448543306' data-api-unique-page-name='src/backend/components/OrderManagementView_skeleton_with_logic'>Order List ({total} Total)</h3>
          {isLoading ? <p data-api-unique-id='ordermanagementview-skeleton-with-logic-ra1f48fce048a854b-s448543306' data-api-unique-page-name='src/backend/components/OrderManagementView_skeleton_with_logic'>Loading orders...</p> : orders.length === 0 ? <p data-api-unique-id='ordermanagementview-skeleton-with-logic-rcc5563df35b3f2e2-s448543306' data-api-unique-page-name='src/backend/components/OrderManagementView_skeleton_with_logic'>No orders found matching the criteria.</p> : <ul data-api-unique-id='ordermanagementview-skeleton-with-logic-r3b5536bf5c6db284-s448543306' data-api-unique-page-name='src/backend/components/OrderManagementView_skeleton_with_logic'>
              {orders.map((order, index) => <li key={order.id} data-api-unique-id='ordermanagementview-skeleton-with-logic-rd3b7d9788d399cf1-s448543306' data-api-unique-page-name='src/backend/components/OrderManagementView_skeleton_with_logic' data-api-in-loop='1'>
                  <Button variant={selectedOrderId === order.id ? "default" : "outline"} onClick={() => setSelectedOrderId(order.id)} data-api-unique-id='ordermanagementview-skeleton-with-logic-rb0d9054a41e12b0d-s448543306' data-api-unique-page-name='src/backend/components/OrderManagementView_skeleton_with_logic' data-api-in-loop='1'>
                    <div data-api-unique-id='ordermanagementview-skeleton-with-logic-r188ff4a5fe9c2401-s448543306' data-api-unique-page-name='src/backend/components/OrderManagementView_skeleton_with_logic' data-api-in-loop='1'>
                      <strong data-api-unique-id='ordermanagementview-skeleton-with-logic-rd0e54d0a21c415de-s448543306' data-api-unique-page-name='src/backend/components/OrderManagementView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`orders-${index}-orderNumber`} data-api-map-var-name='order'>{order.orderNumber}</strong> - {new Date(order.createdAt).toLocaleString()}
                    </div>
                    <div data-api-unique-id='ordermanagementview-skeleton-with-logic-r84d50b8e336d4449-s448543306' data-api-unique-page-name='src/backend/components/OrderManagementView_skeleton_with_logic' data-api-in-loop='1'>
                      {order.customerName ? order.customerName : 'Walk-in'} | £{order.totalPrice.toFixed(2)} | {PAYMENT_METHOD_LABELS[order.paymentMethod]}
                    </div>
                    <div data-api-unique-id='ordermanagementview-skeleton-with-logic-r37520db5db7cadab-s448543306' data-api-unique-page-name='src/backend/components/OrderManagementView_skeleton_with_logic' data-api-in-loop='1'>
                      Status: {STATUS_LABELS[order.status]}
                    </div>
                    {order.customerSnapshot?.dietaryTags && order.customerSnapshot.dietaryTags.length > 0 && <div data-api-unique-id='ordermanagementview-skeleton-with-logic-r564004f19098969d-s448543306' data-api-unique-page-name='src/backend/components/OrderManagementView_skeleton_with_logic' data-api-in-loop='1'>Tags: {order.customerSnapshot.dietaryTags.join(', ')}</div>}
                  </Button>
                </li>)}
            </ul>}

          <div data-api-unique-id='ordermanagementview-skeleton-with-logic-r534017ea54f3bfaa-s448543306' data-api-unique-page-name='src/backend/components/OrderManagementView_skeleton_with_logic'>
            <Button disabled={page <= 1} onClick={() => setPage(p => p - 1)} data-api-unique-id='ordermanagementview-skeleton-with-logic-ra614fdedea5bd839-s448543306' data-api-unique-page-name='src/backend/components/OrderManagementView_skeleton_with_logic'>
              Previous
            </Button>
            <span data-api-unique-id='ordermanagementview-skeleton-with-logic-r6ba282c1971c8d34-s448543306' data-api-unique-page-name='src/backend/components/OrderManagementView_skeleton_with_logic'>Page {page}</span>
            <Button disabled={orders.length < 20} onClick={() => setPage(p => p + 1)} data-api-unique-id='ordermanagementview-skeleton-with-logic-rdecfdbd7d461ee90-s448543306' data-api-unique-page-name='src/backend/components/OrderManagementView_skeleton_with_logic'>
              Next
            </Button>
          </div>
        </div>

        <aside data-api-unique-id='ordermanagementview-skeleton-with-logic-r38218a5e46d220ff-s448543306' data-api-unique-page-name='src/backend/components/OrderManagementView_skeleton_with_logic'>
          {selectedOrder ? <div data-api-unique-id='ordermanagementview-skeleton-with-logic-r25208f4ae22efecb-s448543306' data-api-unique-page-name='src/backend/components/OrderManagementView_skeleton_with_logic'>
              <h3 data-api-unique-id='ordermanagementview-skeleton-with-logic-r971be61141f23b3e-s448543306' data-api-unique-page-name='src/backend/components/OrderManagementView_skeleton_with_logic'>Order Detail (Ticket)</h3>
              <div data-api-unique-id='ordermanagementview-skeleton-with-logic-r86b47b9b53cbc265-s448543306' data-api-unique-page-name='src/backend/components/OrderManagementView_skeleton_with_logic'>
                <strong data-api-unique-id='ordermanagementview-skeleton-with-logic-rf4e9eab440fff0ae-s448543306' data-api-unique-page-name='src/backend/components/OrderManagementView_skeleton_with_logic'>{selectedOrder.orderNumber}</strong>
                <p data-api-unique-id='ordermanagementview-skeleton-with-logic-r62a9a8a7163ba91c-s448543306' data-api-unique-page-name='src/backend/components/OrderManagementView_skeleton_with_logic'>Created: {new Date(selectedOrder.createdAt).toLocaleString()}</p>
                <p data-api-unique-id='ordermanagementview-skeleton-with-logic-rd5f3d8d89a4ddf7b-s448543306' data-api-unique-page-name='src/backend/components/OrderManagementView_skeleton_with_logic'>Status: {STATUS_LABELS[selectedOrder.status]}</p>
              </div>

              {selectedOrder.customerSnapshot && <div data-api-unique-id='ordermanagementview-skeleton-with-logic-r6810c8e0589259c5-s448543306' data-api-unique-page-name='src/backend/components/OrderManagementView_skeleton_with_logic'>
                  <h4 data-api-unique-id='ordermanagementview-skeleton-with-logic-r6300ea6b9c6e4ef7-s448543306' data-api-unique-page-name='src/backend/components/OrderManagementView_skeleton_with_logic'>Customer Snapshot</h4>
                  <p data-api-unique-id='ordermanagementview-skeleton-with-logic-r7c956875fc2debaf-s448543306' data-api-unique-page-name='src/backend/components/OrderManagementView_skeleton_with_logic'>Name: {selectedOrder.customerSnapshot?.name}</p>
                  <p data-api-unique-id='ordermanagementview-skeleton-with-logic-r9a8f47c0b17a4bfb-s448543306' data-api-unique-page-name='src/backend/components/OrderManagementView_skeleton_with_logic'>Phone: {selectedOrder.customerSnapshot?.phone}</p>
                  {selectedOrder.customerSnapshot?.dietaryNotesText && <p data-api-unique-id='ordermanagementview-skeleton-with-logic-r1865d93c9e6e9274-s448543306' data-api-unique-page-name='src/backend/components/OrderManagementView_skeleton_with_logic'>Notes: {selectedOrder.customerSnapshot?.dietaryNotesText}</p>}
                  {selectedOrder.customerSnapshot?.dietaryTags && selectedOrder.customerSnapshot.dietaryTags.length > 0 && <p data-api-unique-id='ordermanagementview-skeleton-with-logic-r04a2a449d7c17b6c-s448543306' data-api-unique-page-name='src/backend/components/OrderManagementView_skeleton_with_logic'>Tags: {selectedOrder.customerSnapshot.dietaryTags.join(', ')}</p>}
                  <p data-api-unique-id='ordermanagementview-skeleton-with-logic-ra51f5f67c483f29a-s448543306' data-api-unique-page-name='src/backend/components/OrderManagementView_skeleton_with_logic'>Loyalty Earned: {selectedOrder.loyaltyPointsEarned}</p>
                  {selectedOrder.rewardApplied && <p data-api-unique-id='ordermanagementview-skeleton-with-logic-rec0b35971bb557dc-s448543306' data-api-unique-page-name='src/backend/components/OrderManagementView_skeleton_with_logic'>Points Redeemed: {selectedOrder.loyaltyPointsRedeemed}</p>}
                </div>}

              <div data-api-unique-id='ordermanagementview-skeleton-with-logic-rd37fffbc636ee474-s448543306' data-api-unique-page-name='src/backend/components/OrderManagementView_skeleton_with_logic'>
                <h4 data-api-unique-id='ordermanagementview-skeleton-with-logic-r6f6137ff7d4f2117-s448543306' data-api-unique-page-name='src/backend/components/OrderManagementView_skeleton_with_logic'>Build Snapshot</h4>
                <p data-api-unique-id='ordermanagementview-skeleton-with-logic-r0db17bf4988ac80e-s448543306' data-api-unique-page-name='src/backend/components/OrderManagementView_skeleton_with_logic'><strong data-api-unique-id='ordermanagementview-skeleton-with-logic-rf865a4eff236a1fd-s448543306' data-api-unique-page-name='src/backend/components/OrderManagementView_skeleton_with_logic'>{selectedOrder.buildTitle}</strong></p>
                <ul data-api-unique-id='ordermanagementview-skeleton-with-logic-r4b87f71fa7c3bee9-s448543306' data-api-unique-page-name='src/backend/components/OrderManagementView_skeleton_with_logic'>
                  {selectedOrder.items.map((item, index) => <li key={item.id} data-api-unique-id='ordermanagementview-skeleton-with-logic-r716f80458726e434-s448543306' data-api-unique-page-name='src/backend/components/OrderManagementView_skeleton_with_logic' data-api-in-loop='1'>
                      <span data-api-unique-id='ordermanagementview-skeleton-with-logic-r0ed0dff17975637e-s448543306' data-api-unique-page-name='src/backend/components/OrderManagementView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`selectedOrder.items-${index}-quantity`} data-api-map-var-name='item'>{item.quantity}x {item.itemName} ({CATEGORY_LABELS[item.category]})</span>
                      <span data-api-unique-id='ordermanagementview-skeleton-with-logic-r75c47946322e7cba-s448543306' data-api-unique-page-name='src/backend/components/OrderManagementView_skeleton_with_logic' data-api-in-loop='1'>
                        {item.isRewardFree ? 'FREE (Reward)' : `£${item.lineTotalPrice.toFixed(2)}`}
                      </span>
                    </li>)}
                </ul>
              </div>

              <div data-api-unique-id='ordermanagementview-skeleton-with-logic-rcfdefffceb0d3d3b-s448543306' data-api-unique-page-name='src/backend/components/OrderManagementView_skeleton_with_logic'>
                <h4 data-api-unique-id='ordermanagementview-skeleton-with-logic-rc9d9347dea9d4880-s448543306' data-api-unique-page-name='src/backend/components/OrderManagementView_skeleton_with_logic'>Pricing Breakdown</h4>
                <p data-api-unique-id='ordermanagementview-skeleton-with-logic-rfb8697b8faf0e4f1-s448543306' data-api-unique-page-name='src/backend/components/OrderManagementView_skeleton_with_logic'>Subtotal: £{selectedOrder.subtotalPrice.toFixed(2)}</p>
                {selectedOrder.rewardDiscountPrice > 0 && <p data-api-unique-id='ordermanagementview-skeleton-with-logic-r6a6e96047b1e3719-s448543306' data-api-unique-page-name='src/backend/components/OrderManagementView_skeleton_with_logic'>Reward Discount: -£{selectedOrder.rewardDiscountPrice.toFixed(2)}</p>}
                <p data-api-unique-id='ordermanagementview-skeleton-with-logic-r5a8af5e5ff820978-s448543306' data-api-unique-page-name='src/backend/components/OrderManagementView_skeleton_with_logic'><strong data-api-unique-id='ordermanagementview-skeleton-with-logic-r9edc41bc6272e9ed-s448543306' data-api-unique-page-name='src/backend/components/OrderManagementView_skeleton_with_logic'>Total: £{selectedOrder.totalPrice.toFixed(2)}</strong></p>
                <p data-api-unique-id='ordermanagementview-skeleton-with-logic-rea0daf9e20d2193b-s448543306' data-api-unique-page-name='src/backend/components/OrderManagementView_skeleton_with_logic'>Payment via {PAYMENT_METHOD_LABELS[selectedOrder.paymentMethod]}</p>
              </div>

              <div data-api-unique-id='ordermanagementview-skeleton-with-logic-r021ba1233645f844-s448543306' data-api-unique-page-name='src/backend/components/OrderManagementView_skeleton_with_logic'>
                {selectedOrder.status === 'TODO' && <>
                    <Button onClick={() => handleAdvanceAction(selectedOrder.id)} data-api-unique-id='ordermanagementview-skeleton-with-logic-r1f76f0490cef0e34-s448543306' data-api-unique-page-name='src/backend/components/OrderManagementView_skeleton_with_logic'>Start Order</Button>
                    <Button variant="destructive" onClick={() => handleCancelAction(selectedOrder.id)} data-api-unique-id='ordermanagementview-skeleton-with-logic-rdde6f14a22457aca-s448543306' data-api-unique-page-name='src/backend/components/OrderManagementView_skeleton_with_logic'>Cancel</Button>
                  </>}
                {selectedOrder.status === 'IN_PROGRESS' && <>
                    <Button onClick={() => handleAdvanceAction(selectedOrder.id)} data-api-unique-id='ordermanagementview-skeleton-with-logic-rde1a44519520e957-s448543306' data-api-unique-page-name='src/backend/components/OrderManagementView_skeleton_with_logic'>Complete</Button>
                    <Button variant="destructive" onClick={() => handleCancelAction(selectedOrder.id)} data-api-unique-id='ordermanagementview-skeleton-with-logic-r22406d33e5b0925d-s448543306' data-api-unique-page-name='src/backend/components/OrderManagementView_skeleton_with_logic'>Cancel</Button>
                  </>}
                {(selectedOrder.status === 'DONE' || selectedOrder.status === 'CANCELLED') && <p data-api-unique-id='ordermanagementview-skeleton-with-logic-ra83971cc9cfe6743-s448543306' data-api-unique-page-name='src/backend/components/OrderManagementView_skeleton_with_logic'>No further actions available for {STATUS_LABELS[selectedOrder.status]} orders.</p>}
              </div>
            </div> : <div data-api-unique-id='ordermanagementview-skeleton-with-logic-r332b93b5e0a7ce73-s448543306' data-api-unique-page-name='src/backend/components/OrderManagementView_skeleton_with_logic'>
              <p data-api-unique-id='ordermanagementview-skeleton-with-logic-ra89935e2ef3f9c46-s448543306' data-api-unique-page-name='src/backend/components/OrderManagementView_skeleton_with_logic'>Select an order from the list to view details and available actions.</p>
            </div>}
        </aside>
      </section>
    </main>;
}