'use client';

import React from 'react';
import { MobileButton } from "@/components/ui/mobileButton";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import EditableImg from '@/@base/EditableImg';
import { ShoppingBag, User, CreditCard, Leaf, ClipboardList, Star, CheckCircle2, Clock, Package } from 'lucide-react';
import type { AppOrderDetailState, AppOrderDetailHandlers } from '@/app/hooks/useAppOrderDetail';
interface Props {
  state: AppOrderDetailState;
  handlers: AppOrderDetailHandlers;
}
export const AppOrderDetailView = ({
  state,
  handlers
}: Props) => {
  const {
    isLoading,
    isActionLoading,
    orderData,
    baseItem,
    toppings,
    buttonActionConfig,
    STATUS_LABELS,
    PAYMENT_METHOD_LABELS,
    currencyFormatter,
    dateFormatter
  } = state;
  const {
    handleAdvanceStatus
  } = handlers;

  // 1. Loading State (Visual Centered)
  if (isLoading) {
    return <div className="flex flex-1 flex-col items-center justify-center min-h-[70vh] p-6 text-center" data-api-unique-id="apporderdetailview-ra3bb417116ff8c77-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView">
        <div className="w-16 h-16 border-4 border-primary/20 border-t-primary rounded-full animate-spin mb-4" data-api-unique-id="apporderdetailview-r692d52744b1a4d64-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView" />
        <p className="text-h3 text-foreground animate-pulse" data-api-unique-id="apporderdetailview-r052dae388b4fcfba-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView">Preparing details...</p>
        <p className="text-muted-foreground text-body mt-2" data-api-unique-id="apporderdetailview-r0b245b43ee8ce29b-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView">Just a moment while we fetch your order</p>
      </div>;
  }

  // 2. Error / Not Found State (Visual Centered)
  if (!orderData) {
    return <div className="flex flex-1 flex-col items-center justify-center min-h-[70vh] p-6 text-center" data-api-unique-id="apporderdetailview-r4d9988e124abd600-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView">
        <div className="icon-pill mb-6" data-api-unique-id="apporderdetailview-r9b4d7a443e254f76-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView">
          <ClipboardList size={32} strokeWidth={2.5} data-api-unique-id="apporderdetailview-rd3cb60a490ccb7e3-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView" />
        </div>
        <h2 className="text-h2 mb-2" data-api-unique-id="apporderdetailview-rc5253adfb85f5c0d-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView">Order Not Found</h2>
        <p className="text-muted-foreground text-body max-w-[20rem]" data-api-unique-id="apporderdetailview-r4e6c75383063cc07-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView">
          We couldn't find the order details you're looking for. Please try again later.
        </p>
        {/* handleBackToDashboard removed per Rule 11 */}
      </div>;
  }
  /* Extracted array: _icons */
  const _icons = [{
    status: 'TODO',
    icon: <Package size={16} data-api-unique-id="apporderdetailview-r9c467e112e8a447c-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView" />
  }, {
    status: 'IN_PROGRESS',
    icon: <Clock size={16} data-api-unique-id="apporderdetailview-rc112e98e85f9ea94-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView" />
  }, {
    status: 'DONE',
    icon: <CheckCircle2 size={16} data-api-unique-id="apporderdetailview-r39cb695ff772ca72-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView" />
  }];
  return <main className="flex flex-col min-h-full bg-background font-body pb-36" data-api-unique-id="apporderdetailview-r9541a6f1252f13dd-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView">
      {/* Header Section: Order Identity */}
      <header className="px-5 pt-8 pb-4 flex flex-col gap-1" data-controller-name="Order Header" data-api-unique-id="apporderdetailview-r50e0c84d03fb047b-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView">
        <div className="flex items-center justify-between" data-api-unique-id="apporderdetailview-r22dc1bf11258aae1-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView">
          <h1 className="text-h2 truncate" data-api-unique-id="apporderdetailview-rf5ac1dfa1c70f887-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView">Order #{orderData.order_number}</h1>
        </div>
        <p className="text-muted-foreground text-caption uppercase tracking-wider" data-api-unique-id="apporderdetailview-r4aecdcce99a3a00f-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView">
          {dateFormatter.format(new Date(orderData.order_created_at))}
        </p>
      </header>

      <div className="px-4 space-y-4" data-api-unique-id="apporderdetailview-rd70a7f6c95cdb4ef-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView">
        
        {/* A. Customer & Context Card */}
        <section data-controller-name="Customer Information" data-api-unique-id="apporderdetailview-r276d2314dcf50108-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView">
          <Card className="gap-0 border-none shadow-lg overflow-hidden" data-api-unique-id="apporderdetailview-r3c552d6a6512dd74-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView">
            <CardContent className="px-4 py-5 flex flex-col gap-4" data-api-unique-id="apporderdetailview-rcf49cde6784c97cd-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView">
              <div className="flex items-start justify-between gap-3" data-api-unique-id="apporderdetailview-r6bded754d3225c28-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView">
                <div className="flex items-center gap-3" data-api-unique-id="apporderdetailview-rf014ec0e7a0274c0-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView">
                  <div className="size-10 rounded-full bg-secondary flex items-center justify-center text-secondary-foreground" data-api-unique-id="apporderdetailview-r3532ded91b5668dc-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView">
                    <User size={20} strokeWidth={2.5} data-api-unique-id="apporderdetailview-r0f85fea3b757ca9c-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView" />
                  </div>
                  <div data-api-unique-id="apporderdetailview-rb2bf49f7bcdc3ef9-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView">
                    <h3 className="text-base font-bold text-foreground line-clamp-1" data-api-unique-id="apporderdetailview-r1beec9a3bcfa96ac-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView">
                      {orderData.customer_snapshot?.name || 'Walk-in Customer'}
                    </h3>
                    <p className="text-xs text-muted-foreground" data-api-unique-id="apporderdetailview-r003ee0511057e915-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView">Customer Profile</p>
                  </div>
                </div>
                <Badge variant="outline" className="rounded-full border-2 border-primary text-primary font-bold px-3 py-1" data-api-unique-id="apporderdetailview-r21b7f4fc5bfb4d94-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView">
                  {STATUS_LABELS[orderData.order_status]}
                </Badge>
              </div>

              <div className="flex flex-wrap gap-2" data-api-unique-id="apporderdetailview-r875775805f2602ed-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView">
                {orderData.customer_snapshot?.paymentPreference && <Badge variant="secondary" className="rounded-full flex items-center gap-1.5 px-3 py-1 text-xs font-bold border-2 border-transparent" data-api-unique-id="apporderdetailview-r105d740e452f0bd2-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView">
                    <CreditCard size={14} strokeWidth={2.5} data-api-unique-id="apporderdetailview-r5b9a1a09def4a5b2-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView" />
                    {PAYMENT_METHOD_LABELS[orderData.customer_snapshot.paymentPreference]}
                  </Badge>}
                {orderData.customer_snapshot?.dietaryTags?.map(tag => <Badge key={tag} variant="secondary" className="rounded-full flex items-center gap-1.5 px-3 py-1 text-xs font-bold border-2 border-transparent" data-api-unique-id="apporderdetailview-rcd87c8340ace3a78-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView">
                    <Leaf size={14} strokeWidth={2.5} data-api-unique-id="apporderdetailview-r194b3d0bee19d92f-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView" />
                    {tag}
                  </Badge>)}
              </div>

              {orderData.customer_snapshot?.dietaryNotesText && <div className="bg-muted p-3 rounded-sm border-l-4 border-accent" data-api-unique-id="apporderdetailview-r74e46a562a50ea00-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView">
                  <p className="text-xs font-bold text-muted-foreground uppercase mb-1" data-api-unique-id="apporderdetailview-r979aaa56b54d2f94-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView">Dietary Notes</p>
                  <p className="text-sm text-foreground italic line-clamp-3" data-api-unique-id="apporderdetailview-r9efe42f9a3b8554b-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView">
                    "{orderData.customer_snapshot.dietaryNotesText}"
                  </p>
                </div>}
            </CardContent>
          </Card>
        </section>

        {/* B. Order Build Breakdown */}
        <section data-controller-name="Order Contents" data-api-unique-id="apporderdetailview-r466faf8d197643be-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView">
          <Card className="gap-0 border-none shadow-lg overflow-hidden" data-api-unique-id="apporderdetailview-r8cffb3a4d710e827-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView">
            <div className="bg-secondary/30 px-4 py-3 border-b border-border flex items-center gap-2" data-api-unique-id="apporderdetailview-r7eaafc17e1b1178a-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView">
              <ShoppingBag size={18} className="text-secondary-foreground" strokeWidth={2.5} data-api-unique-id="apporderdetailview-rc99d3a3d22f54a12-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView" />
              <h3 className="text-sm font-extrabold uppercase tracking-tight text-secondary-foreground" data-api-unique-id="apporderdetailview-rcfc3a82065da3c4f-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView">Order Build</h3>
            </div>
            <CardContent className="px-4 py-4" data-api-unique-id="apporderdetailview-r2d0081a3818cb1dd-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView">
              {/* Base Item */}
              {baseItem && <div className="flex items-center gap-4 mb-4" data-api-unique-id="apporderdetailview-r51d90557c68a2ff3-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView">
                  <div className="size-16 rounded-md overflow-hidden bg-muted flex-shrink-0 border-2 border-border shadow-sm" data-api-unique-id="apporderdetailview-r06d7fd3d6b8528dc-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView">
                    <EditableImg propKey={`base_item_${baseItem.item_id}`} keywords={baseItem.item_name} className="w-full h-full object-cover" data-api-unique-id="apporderdetailview-r6d62613cb5659f7d-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView" />
                  </div>
                  <div className="flex-1 min-w-0" data-api-unique-id="apporderdetailview-r12739742da171c95-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView">
                    <h4 className="text-base font-bold text-foreground truncate" data-api-unique-id="apporderdetailview-r6ef99ca16eb6c598-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView">{baseItem.item_name}</h4>
                    <p className="text-primary font-extrabold" data-api-unique-id="apporderdetailview-r39f20074dfac61e6-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView">{currencyFormatter.format(baseItem.item_unit_price)}</p>
                  </div>
                </div>}

              {/* Toppings List */}
              {toppings.length > 0 && <div className="space-y-3 mb-4" data-api-unique-id="apporderdetailview-rb4761f29d596fcec-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView">
                  <p className="text-xs font-bold text-muted-foreground uppercase" data-api-unique-id="apporderdetailview-rb6cdbd3b72e95ff0-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView">Toppings & Extras</p>
                  <ul className="space-y-2" data-api-unique-id="apporderdetailview-r7e9e22d914255a13-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView">
                    {toppings.map((topping, index) => <li key={topping.item_id} className="flex items-center justify-between text-sm gap-2" data-api-unique-id="apporderdetailview-r88b717ce16d990c8-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView" data-api-in-loop="1">
                        <span className="text-foreground font-medium truncate" data-api-unique-id="apporderdetailview-r3ac9746acba27b6b-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView" data-api-in-loop="1" data-api-bind-info={`toppings-${index}-item_name`} data-api-map-var-name='topping'>
                          <span className="text-accent mr-1" data-api-unique-id="apporderdetailview-r2b4e90a780c7c3ca-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView" data-api-in-loop="1">+</span> {topping.item_name} (x{topping.item_quantity})
                        </span>
                        {topping.item_is_reward_free ? <Badge className="bg-primary text-primary-foreground text-[10px] uppercase font-black px-1.5 rounded-sm" data-api-unique-id="apporderdetailview-rde388763908da701-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView" data-api-in-loop="1">FREE</Badge> : <span className="text-foreground font-bold tabular-nums" data-api-unique-id="apporderdetailview-ree121332b1ddf10d-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView" data-api-in-loop="1">
                            {currencyFormatter.format(topping.item_line_total)}
                          </span>}
                      </li>)}
                  </ul>
                </div>}

              <div className="divider my-4" data-api-unique-id="apporderdetailview-r54e3287273d605d8-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView" />

              {/* Totals Area */}
              <dl className="space-y-2" data-api-unique-id="apporderdetailview-r5a5cefd6b49e83e0-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView">
                <div className="flex justify-between text-sm" data-api-unique-id="apporderdetailview-r0f8316e194410542-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView">
                  <dt className="text-muted-foreground" data-api-unique-id="apporderdetailview-r6d7312900e726818-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView">Subtotal</dt>
                  <dd className="text-foreground font-bold tabular-nums" data-api-unique-id="apporderdetailview-r29ca95962ab095cb-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView">{currencyFormatter.format(orderData.order_subtotal_price)}</dd>
                </div>

                {orderData.order_reward_discount > 0 && <div className="flex justify-between text-sm" data-api-unique-id="apporderdetailview-r42b13779fe4cf58e-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView">
                    <dt className="text-destructive font-bold" data-api-unique-id="apporderdetailview-r3bc79a6872461fe0-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView">Reward Discount</dt>
                    <dd className="text-destructive font-bold tabular-nums" data-api-unique-id="apporderdetailview-rb481ead39611e28d-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView">-{currencyFormatter.format(orderData.order_reward_discount)}</dd>
                  </div>}

                <div className="flex justify-between items-center pt-2" data-api-unique-id="apporderdetailview-r14a1579547494f43-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView">
                  <dt className="text-h3" data-api-unique-id="apporderdetailview-r3f53d28de0e7a9e4-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView">Total Price</dt>
                  <dd className="text-h3 text-primary tabular-nums" data-api-unique-id="apporderdetailview-r362449ef2eff58b9-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView">{currencyFormatter.format(orderData.order_total_price)}</dd>
                </div>
              </dl>
            </CardContent>
          </Card>
        </section>

        {/* C. Loyalty Ledger */}
        <section data-controller-name="Loyalty Rewards" data-api-unique-id="apporderdetailview-rda171875f8146d7d-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView">
          <Card className="gap-0 border-none shadow-lg bg-accent/5 overflow-hidden" data-api-unique-id="apporderdetailview-raa505067152cffd5-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView">
            <CardContent className="px-4 py-4" data-api-unique-id="apporderdetailview-r2b9fdcfb71b87737-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView">
              <div className="flex items-center gap-2 mb-4" data-api-unique-id="apporderdetailview-r17fe3a5889c54785-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView">
                <Star size={20} className="text-accent" fill="currentColor" strokeWidth={2.5} data-api-unique-id="apporderdetailview-rce1b89a78a617f1e-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView" />
                <h3 className="text-sm font-extrabold uppercase tracking-tight text-accent-foreground" data-api-unique-id="apporderdetailview-r3dbba476c99bdd7d-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView">Loyalty Ledger</h3>
              </div>
              
              <dl className="space-y-3" data-api-unique-id="apporderdetailview-r6caef27271856a81-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView">
                {orderData.order_reward_applied && <div className="flex justify-between text-sm" data-api-unique-id="apporderdetailview-r4481dba15a4fbc6b-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView">
                    <dt className="text-muted-foreground" data-api-unique-id="apporderdetailview-r1c1cd15dbd199d1d-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView">Reward Cost</dt>
                    <dd className="text-destructive font-bold" data-api-unique-id="apporderdetailview-r97ee86ccfa4bc0b4-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView">-{orderData.order_loyalty_redeemed} pts</dd>
                  </div>}
                
                <div className="flex justify-between text-sm" data-api-unique-id="apporderdetailview-r5302647eabd57180-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView">
                  <dt className="text-muted-foreground" data-api-unique-id="apporderdetailview-r58c880b520d34a84-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView">Order Completion</dt>
                  <dd className="text-primary font-bold" data-api-unique-id="apporderdetailview-rbcf2462b1a8541e0-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView">+{orderData.order_loyalty_earned} pts</dd>
                </div>
                
                {orderData.customer_current_points !== null && <>
                    <div className="divider opacity-50" data-api-unique-id="apporderdetailview-r2f3d8bff0a8e2f0d-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView" />
                    <div className="flex justify-between items-center" data-api-unique-id="apporderdetailview-r97667aedca37e44c-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView">
                      <dt className="text-base font-bold text-foreground" data-api-unique-id="apporderdetailview-reb4b6c934edf1811-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView">New Balance</dt>
                      <dd className="text-xl font-black text-accent tabular-nums" data-api-unique-id="apporderdetailview-r3f7423d1bd79e774-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView">{orderData.customer_current_points} pts</dd>
                    </div>
                  </>}
              </dl>
            </CardContent>
          </Card>
        </section>

      </div>

      {/* 3. Sticky Action Footer */}
      <footer className="!fixed bottom-0 left-0 right-0 z-50 bg-card border-t-2 border-border shadow-[0_-8px_30px_rgba(74,51,32,0.1)] p-4 pt-5 pb-8" data-api-unique-id="apporderdetailview-rafa38701a750b59c-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView">
        <div className="max-w-md mx-auto space-y-5" data-api-unique-id="apporderdetailview-re4708959d588f0b9-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView">
          {/* Preparation Progress Tracker */}
          <nav className="flex items-center justify-between px-2" data-api-unique-id="apporderdetailview-r48c8a9ad151d7e8b-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView">
            {_icons.map((step, index, arr) => <React.Fragment key={step.status}>
                <div className="flex flex-col items-center gap-1.5" data-api-unique-id="apporderdetailview-r10b96e59a2797a5d-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView" data-api-in-loop="1">
                  <div className={`size-8 rounded-full flex items-center justify-center border-2 transition-all ${orderData.order_status === step.status ? 'bg-primary border-primary text-primary-foreground shadow-glow scale-110' : 'bg-muted border-border text-muted-foreground'}`} data-api-unique-id="apporderdetailview-r37126eeac7922d17-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView" data-api-in-loop="1" data-api-bind-info={`_icons-${index}-icon`} data-api-map-var-name='step'>
                    {step.icon}
                  </div>
                  <span className={`text-[10px] font-black uppercase tracking-tighter ${orderData.order_status === step.status ? 'text-primary' : 'text-muted-foreground'}`} data-api-unique-id="apporderdetailview-r349749d97aa141ad-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView" data-api-in-loop="1">
                    {STATUS_LABELS[step.status as keyof typeof STATUS_LABELS]}
                  </span>
                </div>
                {index < arr.length - 1 && <div className={`flex-1 h-0.5 mx-2 rounded-full ${
            // Check if current status is further than this connector
            orderData.order_status === 'IN_PROGRESS' && index === 0 || orderData.order_status === 'DONE' ? 'bg-primary' : 'bg-border'}`} data-api-unique-id="apporderdetailview-r49c8f61f4c3be9b7-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView" data-api-in-loop="1" />}
              </React.Fragment>)}
          </nav>

          {/* Main Action Button */}
          <MobileButton variant={buttonActionConfig.variant as any} disabled={buttonActionConfig.disabled || isActionLoading} onClick={handleAdvanceStatus} className="w-full h-14 text-lg btn-primary" data-api-unique-id="apporderdetailview-r1f5007d6d3dd1687-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView">
            {isActionLoading ? <div className="flex items-center gap-2" data-api-unique-id="apporderdetailview-reefaf9b520089f92-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView">
                <div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" data-api-unique-id="apporderdetailview-rab1c9126068536a3-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView" />
                <span data-api-unique-id="apporderdetailview-r709444d989effce1-s595831784" data-api-unique-page-name="src/app/components/AppOrderDetailView">Processing...</span>
              </div> : buttonActionConfig.text}
          </MobileButton>
        </div>
      </footer>
    </main>;
};