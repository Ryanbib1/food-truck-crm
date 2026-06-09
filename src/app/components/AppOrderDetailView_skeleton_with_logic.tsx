'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { AppOrderDetail, AppTruckDashboard } from '@/app/route-params';
import { getOrderDetail, advanceOrderStatus } from '@/app/actions/AppOrderDetail';
import type { OrderDetailData, OrderStatus, PaymentMethod, MenuItemCategory } from '@/app/actions/AppOrderDetail';
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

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
  currency: 'GBP'
});
const dateFormatter = new Intl.DateTimeFormat('en-GB', {
  dateStyle: 'medium',
  timeStyle: 'short'
});
export default function AppOrderDetailPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const {
    orderId
  } = AppOrderDetail.getParams(searchParams);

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
        const data = await getOrderDetail({
          order_id: orderId
        });
        setOrderData(data.order);
      } catch (error) {
        // Framework handles toast and throws, we just catch to stop local loading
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

    // Safety check matching backend rules
    if (orderData.order_status === 'DONE' || orderData.order_status === 'CANCELLED') {
      return;
    }
    try {
      setIsActionLoading(true);
      const data = await advanceOrderStatus({
        order_id: orderId
      });
      setOrderData(data.order);
      toast.success(`Order advanced to ${STATUS_LABELS[data.order.order_status]}`);
    } catch (error) {
      // Handled by withResult and RPC framework
    } finally {
      setIsActionLoading(false);
    }
  };

  // ===== Derived State =====
  const baseItem = useMemo(() => {
    return orderData?.items.find(item => item.item_category === 'BASE');
  }, [orderData?.items]);
  const toppings = useMemo(() => {
    return orderData?.items.filter(item => item.item_category === 'TOPPING') || [];
  }, [orderData?.items]);
  const buttonActionConfig = useMemo(() => {
    if (!orderData) return {
      text: '',
      disabled: true,
      variant: 'default' as const
    };
    switch (orderData.order_status) {
      case 'TODO':
        return {
          text: 'Start Preparation',
          disabled: false,
          variant: 'default' as const
        };
      case 'IN_PROGRESS':
        return {
          text: 'Mark as Done & Award Points',
          disabled: false,
          variant: 'default' as const
        };
      case 'DONE':
        return {
          text: 'Order Completed',
          disabled: true,
          variant: 'secondary' as const
        };
      case 'CANCELLED':
        return {
          text: 'Order Cancelled',
          disabled: true,
          variant: 'destructive' as const
        };
      default:
        return {
          text: 'Unknown State',
          disabled: true,
          variant: 'secondary' as const
        };
    }
  }, [orderData?.order_status]);

  // ===== Render =====
  if (isLoading) {
    return <div data-api-unique-id='apporderdetailview-skeleton-with-logic-r4af5a4824350093a-s3017932807' data-api-unique-page-name='src/app/components/AppOrderDetailView_skeleton_with_logic'>
        <p data-api-unique-id='apporderdetailview-skeleton-with-logic-re1caaed049544216-s3017932807' data-api-unique-page-name='src/app/components/AppOrderDetailView_skeleton_with_logic'>Loading order details...</p>
      </div>;
  }
  if (!orderData) {
    return <div data-api-unique-id='apporderdetailview-skeleton-with-logic-r8cf01745e85233b3-s3017932807' data-api-unique-page-name='src/app/components/AppOrderDetailView_skeleton_with_logic'>
        <p data-api-unique-id='apporderdetailview-skeleton-with-logic-rc02e87a0e9e88ef1-s3017932807' data-api-unique-page-name='src/app/components/AppOrderDetailView_skeleton_with_logic'>Order not found or an error occurred.</p>
        <Button onClick={() => AppTruckDashboard.navigateTo(router)} data-api-unique-id='apporderdetailview-skeleton-with-logic-r97d702abf6a2d10a-s3017932807' data-api-unique-page-name='src/app/components/AppOrderDetailView_skeleton_with_logic'>
          Return to Dashboard
        </Button>
      </div>;
  }
  return <main data-api-unique-id='apporderdetailview-skeleton-with-logic-rfcc6340f86a89936-s3017932807' data-api-unique-page-name='src/app/components/AppOrderDetailView_skeleton_with_logic'>
      {/* 1. Implicit Header Information via raw text */}
      <header data-api-unique-id='apporderdetailview-skeleton-with-logic-r515fc829f76a36f6-s3017932807' data-api-unique-page-name='src/app/components/AppOrderDetailView_skeleton_with_logic'>
        <h2 data-api-unique-id='apporderdetailview-skeleton-with-logic-red59b02c36db45a1-s3017932807' data-api-unique-page-name='src/app/components/AppOrderDetailView_skeleton_with_logic'>Order #{orderData.order_number}</h2>
        <span data-api-unique-id='apporderdetailview-skeleton-with-logic-rabd1b6ef7fd6e494-s3017932807' data-api-unique-page-name='src/app/components/AppOrderDetailView_skeleton_with_logic'>{dateFormatter.format(new Date(orderData.order_created_at))}</span>
      </header>

      {/* 2. Main Scrollable Content */}
      <article data-api-unique-id='apporderdetailview-skeleton-with-logic-re397de39c572dc17-s3017932807' data-api-unique-page-name='src/app/components/AppOrderDetailView_skeleton_with_logic'>
        
        {/* A. Customer & Context Card */}
        <section data-api-unique-id='apporderdetailview-skeleton-with-logic-rc970435bbc9b80ee-s3017932807' data-api-unique-page-name='src/app/components/AppOrderDetailView_skeleton_with_logic'>
          <header data-api-unique-id='apporderdetailview-skeleton-with-logic-r7b1a6dd5e747c549-s3017932807' data-api-unique-page-name='src/app/components/AppOrderDetailView_skeleton_with_logic'>
            <h3 data-api-unique-id='apporderdetailview-skeleton-with-logic-r39e6bff33c43f67c-s3017932807' data-api-unique-page-name='src/app/components/AppOrderDetailView_skeleton_with_logic'>{orderData.customer_snapshot?.name || 'Walk-in Customer'}</h3>
            <Badge variant="outline" data-api-unique-id='apporderdetailview-skeleton-with-logic-r724bb266e2a4452c-s3017932807' data-api-unique-page-name='src/app/components/AppOrderDetailView_skeleton_with_logic'>{STATUS_LABELS[orderData.order_status]}</Badge>
          </header>
          
          <ul data-api-unique-id='apporderdetailview-skeleton-with-logic-ra0a29dcdba7e5fdf-s3017932807' data-api-unique-page-name='src/app/components/AppOrderDetailView_skeleton_with_logic'>
            {orderData.customer_snapshot?.paymentPreference && <li data-api-unique-id='apporderdetailview-skeleton-with-logic-re5b706a0fe0549e2-s3017932807' data-api-unique-page-name='src/app/components/AppOrderDetailView_skeleton_with_logic'>
                <Badge variant="secondary" data-api-unique-id='apporderdetailview-skeleton-with-logic-r92a3fa6cba47b202-s3017932807' data-api-unique-page-name='src/app/components/AppOrderDetailView_skeleton_with_logic'>
                  💳 {PAYMENT_METHOD_LABELS[orderData.customer_snapshot.paymentPreference]}
                </Badge>
              </li>}
            {orderData.customer_snapshot?.dietaryTags?.map(tag => <li key={tag} data-api-unique-id='apporderdetailview-skeleton-with-logic-rc6b99487a01e8d0b-s3017932807' data-api-unique-page-name='src/app/components/AppOrderDetailView_skeleton_with_logic'>
                <Badge variant="secondary" data-api-unique-id='apporderdetailview-skeleton-with-logic-r6fb01cefd42eca2f-s3017932807' data-api-unique-page-name='src/app/components/AppOrderDetailView_skeleton_with_logic'>🌱 {tag}</Badge>
              </li>)}
          </ul>

          {orderData.customer_snapshot?.dietaryNotesText && <aside data-api-unique-id='apporderdetailview-skeleton-with-logic-r16a3cc662a585d8e-s3017932807' data-api-unique-page-name='src/app/components/AppOrderDetailView_skeleton_with_logic'>
              <p data-api-unique-id='apporderdetailview-skeleton-with-logic-ra8356eb593391e7c-s3017932807' data-api-unique-page-name='src/app/components/AppOrderDetailView_skeleton_with_logic'><strong data-api-unique-id='apporderdetailview-skeleton-with-logic-rcaf5e70367f23666-s3017932807' data-api-unique-page-name='src/app/components/AppOrderDetailView_skeleton_with_logic'>Dietary Notes:</strong> {orderData.customer_snapshot.dietaryNotesText}</p>
            </aside>}
        </section>

        {/* B. The Build Breakdown Card */}
        <section data-api-unique-id='apporderdetailview-skeleton-with-logic-r7e76d3514522080e-s3017932807' data-api-unique-page-name='src/app/components/AppOrderDetailView_skeleton_with_logic'>
          <h3 data-api-unique-id='apporderdetailview-skeleton-with-logic-rc56276400526d287-s3017932807' data-api-unique-page-name='src/app/components/AppOrderDetailView_skeleton_with_logic'>Order Build</h3>
          
          {/* Base Item */}
          {baseItem && <div data-api-unique-id='apporderdetailview-skeleton-with-logic-r75b813c841eb5d5d-s3017932807' data-api-unique-page-name='src/app/components/AppOrderDetailView_skeleton_with_logic'>
              <strong data-api-unique-id='apporderdetailview-skeleton-with-logic-r660a0b0dcb8a6572-s3017932807' data-api-unique-page-name='src/app/components/AppOrderDetailView_skeleton_with_logic'>{baseItem.item_name}</strong>
              <span data-api-unique-id='apporderdetailview-skeleton-with-logic-r8e341b23a2175f50-s3017932807' data-api-unique-page-name='src/app/components/AppOrderDetailView_skeleton_with_logic'>{currencyFormatter.format(baseItem.item_unit_price)}</span>
            </div>}

          {/* Toppings List */}
          {toppings.length > 0 && <ul data-api-unique-id='apporderdetailview-skeleton-with-logic-r67dc2b082271d723-s3017932807' data-api-unique-page-name='src/app/components/AppOrderDetailView_skeleton_with_logic'>
              {toppings.map((topping, index) => <li key={topping.item_id} data-api-unique-id='apporderdetailview-skeleton-with-logic-r5f1e0502c5aa072c-s3017932807' data-api-unique-page-name='src/app/components/AppOrderDetailView_skeleton_with_logic' data-api-in-loop='1'>
                  <span data-api-unique-id='apporderdetailview-skeleton-with-logic-r54d695013cc55fc5-s3017932807' data-api-unique-page-name='src/app/components/AppOrderDetailView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`toppings-${index}-item_name`} data-api-map-var-name='topping'>+ {topping.item_name} (x{topping.item_quantity})</span>
                  {topping.item_is_reward_free ? <Badge variant="default" data-api-unique-id='apporderdetailview-skeleton-with-logic-r2ee25acdf6b5b066-s3017932807' data-api-unique-page-name='src/app/components/AppOrderDetailView_skeleton_with_logic' data-api-in-loop='1'>Reward Applied (Free)</Badge> : <span data-api-unique-id='apporderdetailview-skeleton-with-logic-r1909d936d462fba3-s3017932807' data-api-unique-page-name='src/app/components/AppOrderDetailView_skeleton_with_logic' data-api-in-loop='1'>{currencyFormatter.format(topping.item_line_total)}</span>}
                </li>)}
            </ul>}

          <Separator data-api-unique-id='apporderdetailview-skeleton-with-logic-r78b46563b664a98d-s3017932807' data-api-unique-page-name='src/app/components/AppOrderDetailView_skeleton_with_logic' />

          {/* Totals Area */}
          <dl data-api-unique-id='apporderdetailview-skeleton-with-logic-r9a56df078928e02b-s3017932807' data-api-unique-page-name='src/app/components/AppOrderDetailView_skeleton_with_logic'>
            <dt data-api-unique-id='apporderdetailview-skeleton-with-logic-r137827e95f2e0941-s3017932807' data-api-unique-page-name='src/app/components/AppOrderDetailView_skeleton_with_logic'>Subtotal</dt>
            <dd data-api-unique-id='apporderdetailview-skeleton-with-logic-r0a5cc27a128f9ae8-s3017932807' data-api-unique-page-name='src/app/components/AppOrderDetailView_skeleton_with_logic'>{currencyFormatter.format(orderData.order_subtotal_price)}</dd>

            {orderData.order_reward_discount > 0 && <>
                <dt data-api-unique-id='apporderdetailview-skeleton-with-logic-r6744488c972ef0bb-s3017932807' data-api-unique-page-name='src/app/components/AppOrderDetailView_skeleton_with_logic'>Reward Discount</dt>
                <dd data-api-unique-id='apporderdetailview-skeleton-with-logic-r80d720a3c8f96d28-s3017932807' data-api-unique-page-name='src/app/components/AppOrderDetailView_skeleton_with_logic'>-{currencyFormatter.format(orderData.order_reward_discount)}</dd>
              </>}

            <dt data-api-unique-id='apporderdetailview-skeleton-with-logic-ra515a573eee514b1-s3017932807' data-api-unique-page-name='src/app/components/AppOrderDetailView_skeleton_with_logic'><strong data-api-unique-id='apporderdetailview-skeleton-with-logic-rf45e6d89973c93ba-s3017932807' data-api-unique-page-name='src/app/components/AppOrderDetailView_skeleton_with_logic'>Total Price</strong></dt>
            <dd data-api-unique-id='apporderdetailview-skeleton-with-logic-r35695f49f8b7557e-s3017932807' data-api-unique-page-name='src/app/components/AppOrderDetailView_skeleton_with_logic'><strong data-api-unique-id='apporderdetailview-skeleton-with-logic-r7c88bb2b807a4d40-s3017932807' data-api-unique-page-name='src/app/components/AppOrderDetailView_skeleton_with_logic'>{currencyFormatter.format(orderData.order_total_price)}</strong></dd>
          </dl>
        </section>

        {/* C. Loyalty Scheme Ledger Card */}
        <section data-api-unique-id='apporderdetailview-skeleton-with-logic-r5e08352e9b32941b-s3017932807' data-api-unique-page-name='src/app/components/AppOrderDetailView_skeleton_with_logic'>
          <h3 data-api-unique-id='apporderdetailview-skeleton-with-logic-r1fc7755e0b1d97bb-s3017932807' data-api-unique-page-name='src/app/components/AppOrderDetailView_skeleton_with_logic'>Loyalty Ledger</h3>
          <dl data-api-unique-id='apporderdetailview-skeleton-with-logic-r547711425758bd45-s3017932807' data-api-unique-page-name='src/app/components/AppOrderDetailView_skeleton_with_logic'>
            {orderData.order_reward_applied && <>
                <dt data-api-unique-id='apporderdetailview-skeleton-with-logic-r2af4792e473646f9-s3017932807' data-api-unique-page-name='src/app/components/AppOrderDetailView_skeleton_with_logic'>Reward Cost</dt>
                <dd data-api-unique-id='apporderdetailview-skeleton-with-logic-rc73a78404eb60ef0-s3017932807' data-api-unique-page-name='src/app/components/AppOrderDetailView_skeleton_with_logic'>-{orderData.order_loyalty_redeemed} pts</dd>
              </>}
            
            <dt data-api-unique-id='apporderdetailview-skeleton-with-logic-rea272c4e79e466df-s3017932807' data-api-unique-page-name='src/app/components/AppOrderDetailView_skeleton_with_logic'>Order Completion</dt>
            <dd data-api-unique-id='apporderdetailview-skeleton-with-logic-re8c3a773091af18e-s3017932807' data-api-unique-page-name='src/app/components/AppOrderDetailView_skeleton_with_logic'>+{orderData.order_loyalty_earned} pts</dd>
            
            {orderData.customer_current_points !== null && <>
                <dt data-api-unique-id='apporderdetailview-skeleton-with-logic-rcd6befbee2af4f42-s3017932807' data-api-unique-page-name='src/app/components/AppOrderDetailView_skeleton_with_logic'><strong data-api-unique-id='apporderdetailview-skeleton-with-logic-r40a52567cbf28f2f-s3017932807' data-api-unique-page-name='src/app/components/AppOrderDetailView_skeleton_with_logic'>New Balance</strong></dt>
                <dd data-api-unique-id='apporderdetailview-skeleton-with-logic-r1f1fe4aa4e5c692d-s3017932807' data-api-unique-page-name='src/app/components/AppOrderDetailView_skeleton_with_logic'><strong data-api-unique-id='apporderdetailview-skeleton-with-logic-rfd3bac11096a5686-s3017932807' data-api-unique-page-name='src/app/components/AppOrderDetailView_skeleton_with_logic'>{orderData.customer_current_points} pts</strong></dd>
              </>}
          </dl>
        </section>

      </article>

      {/* 3. Sticky Preparation & Action Footer */}
      <footer data-api-unique-id='apporderdetailview-skeleton-with-logic-r58447de55f529bfe-s3017932807' data-api-unique-page-name='src/app/components/AppOrderDetailView_skeleton_with_logic'>
        {/* Preparation Progress Tracker */}
        <nav data-api-unique-id='apporderdetailview-skeleton-with-logic-ra359bee1a244e150-s3017932807' data-api-unique-page-name='src/app/components/AppOrderDetailView_skeleton_with_logic'>
          <ol data-api-unique-id='apporderdetailview-skeleton-with-logic-rd6961d271ad2eb10-s3017932807' data-api-unique-page-name='src/app/components/AppOrderDetailView_skeleton_with_logic'>
            <li data-api-unique-id='apporderdetailview-skeleton-with-logic-r513548172967a49d-s3017932807' data-api-unique-page-name='src/app/components/AppOrderDetailView_skeleton_with_logic'>
              <Badge variant={orderData.order_status === 'TODO' ? 'default' : 'outline'} data-api-unique-id='apporderdetailview-skeleton-with-logic-r5042317819206da8-s3017932807' data-api-unique-page-name='src/app/components/AppOrderDetailView_skeleton_with_logic'>
                {STATUS_LABELS['TODO']}
              </Badge>
            </li>
            <li data-api-unique-id='apporderdetailview-skeleton-with-logic-rd2391986342f461d-s3017932807' data-api-unique-page-name='src/app/components/AppOrderDetailView_skeleton_with_logic'>
              <Badge variant={orderData.order_status === 'IN_PROGRESS' ? 'default' : 'outline'} data-api-unique-id='apporderdetailview-skeleton-with-logic-r79763809b6bca7eb-s3017932807' data-api-unique-page-name='src/app/components/AppOrderDetailView_skeleton_with_logic'>
                {STATUS_LABELS['IN_PROGRESS']}
              </Badge>
            </li>
            <li data-api-unique-id='apporderdetailview-skeleton-with-logic-rd73b0a2eeb036d27-s3017932807' data-api-unique-page-name='src/app/components/AppOrderDetailView_skeleton_with_logic'>
              <Badge variant={orderData.order_status === 'DONE' ? 'default' : 'outline'} data-api-unique-id='apporderdetailview-skeleton-with-logic-rb57d3dd5c87e20a0-s3017932807' data-api-unique-page-name='src/app/components/AppOrderDetailView_skeleton_with_logic'>
                {STATUS_LABELS['DONE']}
              </Badge>
            </li>
          </ol>
        </nav>

        {/* Main Action Button */}
        <Button variant={buttonActionConfig.variant} disabled={buttonActionConfig.disabled || isActionLoading} onClick={handleAdvanceStatus} data-api-unique-id='apporderdetailview-skeleton-with-logic-r33b97977a3515e1f-s3017932807' data-api-unique-page-name='src/app/components/AppOrderDetailView_skeleton_with_logic'>
          {isActionLoading ? 'Processing...' : buttonActionConfig.text}
        </Button>
      </footer>
    </main>;
}