'use client'

import React from 'react';
import { MobileButton } from "@/components/ui/mobileButton";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import EditableImg from '@/@base/EditableImg';
import { 
  ShoppingBag, 
  User, 
  CreditCard, 
  Leaf, 
  ClipboardList, 
  Star,
  CheckCircle2,
  Clock,
  Package
} from 'lucide-react';
import type { AppOrderDetailState, AppOrderDetailHandlers } from '@/app/hooks/useAppOrderDetail';

interface Props {
  state: AppOrderDetailState;
  handlers: AppOrderDetailHandlers;
}

export const AppOrderDetailView = ({ state, handlers }: Props) => {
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

  const { handleAdvanceStatus } = handlers;

  // 1. Loading State (Visual Centered)
  if (isLoading) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center min-h-[70vh] p-6 text-center">
        <div className="w-16 h-16 border-4 border-primary/20 border-t-primary rounded-full animate-spin mb-4" />
        <p className="text-h3 text-foreground animate-pulse">Preparing details...</p>
        <p className="text-muted-foreground text-body mt-2">Just a moment while we fetch your order</p>
      </div>
    );
  }

  // 2. Error / Not Found State (Visual Centered)
  if (!orderData) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center min-h-[70vh] p-6 text-center">
        <div className="icon-pill mb-6">
          <ClipboardList size={32} strokeWidth={2.5} />
        </div>
        <h2 className="text-h2 mb-2">Order Not Found</h2>
        <p className="text-muted-foreground text-body max-w-[20rem]">
          We couldn't find the order details you're looking for. Please try again later.
        </p>
        {/* handleBackToDashboard removed per Rule 11 */}
      </div>
    );
  }

  return (
    <main className="flex flex-col min-h-full bg-background font-body pb-36">
      {/* Header Section: Order Identity */}
      <header 
        className="px-5 pt-8 pb-4 flex flex-col gap-1"
        data-controller-name="Order Header"
      >
        <div className="flex items-center justify-between">
          <h1 className="text-h2 truncate">Order #{orderData.order_number}</h1>
        </div>
        <p className="text-muted-foreground text-caption uppercase tracking-wider">
          {dateFormatter.format(new Date(orderData.order_created_at))}
        </p>
      </header>

      <div className="px-4 space-y-4">
        
        {/* A. Customer & Context Card */}
        <section data-controller-name="Customer Information">
          <Card className="gap-0 border-none shadow-lg overflow-hidden">
            <CardContent className="px-4 py-5 flex flex-col gap-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="size-10 rounded-full bg-secondary flex items-center justify-center text-secondary-foreground">
                    <User size={20} strokeWidth={2.5} />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-foreground line-clamp-1">
                      {orderData.customer_snapshot?.name || 'Walk-in Customer'}
                    </h3>
                    <p className="text-xs text-muted-foreground">Customer Profile</p>
                  </div>
                </div>
                <Badge 
                  variant="outline" 
                  className="rounded-full border-2 border-primary text-primary font-bold px-3 py-1"
                >
                  {STATUS_LABELS[orderData.order_status]}
                </Badge>
              </div>

              <div className="flex flex-wrap gap-2">
                {orderData.customer_snapshot?.paymentPreference && (
                  <Badge variant="secondary" className="rounded-full flex items-center gap-1.5 px-3 py-1 text-xs font-bold border-2 border-transparent">
                    <CreditCard size={14} strokeWidth={2.5} />
                    {PAYMENT_METHOD_LABELS[orderData.customer_snapshot.paymentPreference]}
                  </Badge>
                )}
                {orderData.customer_snapshot?.dietaryTags?.map((tag) => (
                  <Badge key={tag} variant="secondary" className="rounded-full flex items-center gap-1.5 px-3 py-1 text-xs font-bold border-2 border-transparent">
                    <Leaf size={14} strokeWidth={2.5} />
                    {tag}
                  </Badge>
                ))}
              </div>

              {orderData.customer_snapshot?.dietaryNotesText && (
                <div className="bg-muted p-3 rounded-sm border-l-4 border-accent">
                  <p className="text-xs font-bold text-muted-foreground uppercase mb-1">Dietary Notes</p>
                  <p className="text-sm text-foreground italic line-clamp-3">
                    "{orderData.customer_snapshot.dietaryNotesText}"
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </section>

        {/* B. Order Build Breakdown */}
        <section data-controller-name="Order Contents">
          <Card className="gap-0 border-none shadow-lg overflow-hidden">
            <div className="bg-secondary/30 px-4 py-3 border-b border-border flex items-center gap-2">
              <ShoppingBag size={18} className="text-secondary-foreground" strokeWidth={2.5} />
              <h3 className="text-sm font-extrabold uppercase tracking-tight text-secondary-foreground">Order Build</h3>
            </div>
            <CardContent className="px-4 py-4">
              {/* Base Item */}
              {baseItem && (
                <div className="flex items-center gap-4 mb-4">
                  <div className="size-16 rounded-md overflow-hidden bg-muted flex-shrink-0 border-2 border-border shadow-sm">
                    <EditableImg 
                      propKey={`base_item_${baseItem.item_id}`}
                      keywords={baseItem.item_name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-base font-bold text-foreground truncate">{baseItem.item_name}</h4>
                    <p className="text-primary font-extrabold">{currencyFormatter.format(baseItem.item_unit_price)}</p>
                  </div>
                </div>
              )}

              {/* Toppings List */}
              {toppings.length > 0 && (
                <div className="space-y-3 mb-4">
                  <p className="text-xs font-bold text-muted-foreground uppercase">Toppings & Extras</p>
                  <ul className="space-y-2">
                    {toppings.map((topping) => (
                      <li key={topping.item_id} className="flex items-center justify-between text-sm gap-2">
                        <span className="text-foreground font-medium truncate">
                          <span className="text-accent mr-1">+</span> {topping.item_name} (x{topping.item_quantity})
                        </span>
                        {topping.item_is_reward_free ? (
                          <Badge className="bg-primary text-primary-foreground text-[10px] uppercase font-black px-1.5 rounded-sm">FREE</Badge>
                        ) : (
                          <span className="text-foreground font-bold tabular-nums">
                            {currencyFormatter.format(topping.item_line_total)}
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="divider my-4" />

              {/* Totals Area */}
              <dl className="space-y-2">
                <div className="flex justify-between text-sm">
                  <dt className="text-muted-foreground">Subtotal</dt>
                  <dd className="text-foreground font-bold tabular-nums">{currencyFormatter.format(orderData.order_subtotal_price)}</dd>
                </div>

                {orderData.order_reward_discount > 0 && (
                  <div className="flex justify-between text-sm">
                    <dt className="text-destructive font-bold">Reward Discount</dt>
                    <dd className="text-destructive font-bold tabular-nums">-{currencyFormatter.format(orderData.order_reward_discount)}</dd>
                  </div>
                )}

                <div className="flex justify-between items-center pt-2">
                  <dt className="text-h3">Total Price</dt>
                  <dd className="text-h3 text-primary tabular-nums">{currencyFormatter.format(orderData.order_total_price)}</dd>
                </div>
              </dl>
            </CardContent>
          </Card>
        </section>

        {/* C. Loyalty Ledger */}
        <section data-controller-name="Loyalty Rewards">
          <Card className="gap-0 border-none shadow-lg bg-accent/5 overflow-hidden">
            <CardContent className="px-4 py-4">
              <div className="flex items-center gap-2 mb-4">
                <Star size={20} className="text-accent" fill="currentColor" strokeWidth={2.5} />
                <h3 className="text-sm font-extrabold uppercase tracking-tight text-accent-foreground">Loyalty Ledger</h3>
              </div>
              
              <dl className="space-y-3">
                {orderData.order_reward_applied && (
                  <div className="flex justify-between text-sm">
                    <dt className="text-muted-foreground">Reward Cost</dt>
                    <dd className="text-destructive font-bold">-{orderData.order_loyalty_redeemed} pts</dd>
                  </div>
                )}
                
                <div className="flex justify-between text-sm">
                  <dt className="text-muted-foreground">Order Completion</dt>
                  <dd className="text-primary font-bold">+{orderData.order_loyalty_earned} pts</dd>
                </div>
                
                {orderData.customer_current_points !== null && (
                  <>
                    <div className="divider opacity-50" />
                    <div className="flex justify-between items-center">
                      <dt className="text-base font-bold text-foreground">New Balance</dt>
                      <dd className="text-xl font-black text-accent tabular-nums">{orderData.customer_current_points} pts</dd>
                    </div>
                  </>
                )}
              </dl>
            </CardContent>
          </Card>
        </section>

      </div>

      {/* 3. Sticky Action Footer */}
      <footer className="!fixed bottom-0 left-0 right-0 z-50 bg-card border-t-2 border-border shadow-[0_-8px_30px_rgba(74,51,32,0.1)] p-4 pt-5 pb-8">
        <div className="max-w-md mx-auto space-y-5">
          {/* Preparation Progress Tracker */}
          <nav className="flex items-center justify-between px-2">
            {[
              { status: 'TODO', icon: <Package size={16} /> },
              { status: 'IN_PROGRESS', icon: <Clock size={16} /> },
              { status: 'DONE', icon: <CheckCircle2 size={16} /> }
            ].map((step, idx, arr) => (
              <React.Fragment key={step.status}>
                <div className="flex flex-col items-center gap-1.5">
                  <div className={`size-8 rounded-full flex items-center justify-center border-2 transition-all ${
                    orderData.order_status === step.status 
                      ? 'bg-primary border-primary text-primary-foreground shadow-glow scale-110' 
                      : 'bg-muted border-border text-muted-foreground'
                  }`}>
                    {step.icon}
                  </div>
                  <span className={`text-[10px] font-black uppercase tracking-tighter ${
                    orderData.order_status === step.status ? 'text-primary' : 'text-muted-foreground'
                  }`}>
                    {STATUS_LABELS[step.status as keyof typeof STATUS_LABELS]}
                  </span>
                </div>
                {idx < arr.length - 1 && (
                  <div className={`flex-1 h-0.5 mx-2 rounded-full ${
                    // Check if current status is further than this connector
                    (orderData.order_status === 'IN_PROGRESS' && idx === 0) || (orderData.order_status === 'DONE')
                      ? 'bg-primary' 
                      : 'bg-border'
                  }`} />
                )}
              </React.Fragment>
            ))}
          </nav>

          {/* Main Action Button */}
          <MobileButton 
            variant={buttonActionConfig.variant as any}
            disabled={buttonActionConfig.disabled || isActionLoading}
            onClick={handleAdvanceStatus}
            className="w-full h-14 text-lg btn-primary"
          >
            {isActionLoading ? (
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                <span>Processing...</span>
              </div>
            ) : (
              buttonActionConfig.text
            )}
          </MobileButton>
        </div>
      </footer>
    </main>
  );
};
