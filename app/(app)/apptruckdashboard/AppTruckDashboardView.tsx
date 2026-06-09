'use client'

import React from 'react';
import { 
  TrendingUp, 
  ShoppingBag, 
  Ticket, 
  Flame, 
  RefreshCw, 
  Plus, 
  Clock, 
  User, 
  AlertCircle 
} from 'lucide-react';
import type { OrderStatus, PaymentMethod } from '@/app/actions/AppTruckDashboard';
import { Card, CardContent } from '@/components/ui/card';
import { MobileButton } from '@/components/ui/mobileButton';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import type { AppTruckDashboardState, AppTruckDashboardHandlers } from '@/app/hooks/useAppTruckDashboard';

interface Props {
  state: AppTruckDashboardState;
  handlers: AppTruckDashboardHandlers;
}

// ===== Enumeration Mappings =====
const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  TODO: 'To Do',
  IN_PROGRESS: 'Cooking',
  DONE: 'Ready',
  CANCELLED: 'Cancelled'
};

const PAYMENT_METHOD_LABELS: Record<PaymentMethod, string> = {
  CASH: 'Cash',
  CREDIT_CARD: 'Card',
  ZELLE: 'Zelle'
};

export const AppTruckDashboardView = ({ state, handlers }: Props) => {
  const {
    isInitializing,
    isRefreshing,
    stats,
    todoOrders,
    inProgressOrders,
    doneOrders,
    hasOutOfStockItems
  } = state;

  const {
    handleRefreshQueue,
    handleNewOrder,
    handleOrderCardClick,
    formatOrderAge
  } = handlers;

  if (isInitializing) {
    return (
      <main className="min-h-full flex items-center justify-center bg-background p-6">
        <div className="flex flex-col items-center gap-4 animate-float-gentle">
          <div className="size-16 rounded-full bg-secondary flex items-center justify-center shadow-glow">
            <RefreshCw className="size-8 text-primary animate-spin" strokeWidth={2.5} />
          </div>
          <p className="text-h3 text-foreground text-center">Firing up the oven...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-full bg-background font-body text-foreground pb-32">
      {/* 1. Operational Alert Banner */}
      {hasOutOfStockItems && stats?.out_of_stock_items && (
        <section 
          data-controller-name="Stock Alerts"
          className="px-4 pt-6"
        >
          <div className="bg-destructive/10 border-2 border-destructive rounded-md p-4 flex items-start gap-3">
            <AlertCircle className="size-5 text-destructive shrink-0 mt-0.5" strokeWidth={2.5} />
            <div className="flex-1">
              <p className="text-sm font-bold text-destructive uppercase tracking-wider mb-2">Out of Stock Items</p>
              <div className="flex flex-wrap gap-2">
                {stats.out_of_stock_items.map((item) => (
                  <Badge 
                    key={item.item_id} 
                    variant="destructive" 
                    className="rounded-full px-3 py-1 text-xs font-bold"
                  >
                    {item.item_name}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 2. Daily Quick Stats Section */}
      <section 
        data-controller-name="Daily Performance"
        className="px-4 pt-6 grid grid-cols-2 gap-4"
      >
        <Card className="gap-0 border-none shadow-md bg-card overflow-hidden">
          <CardContent className="p-4 flex flex-col gap-1">
            <div className="flex items-center gap-2 text-muted-foreground">
              <TrendingUp size={16} strokeWidth={2.5} />
              <span className="text-caption truncate">Revenue</span>
            </div>
            <p className="text-h3 text-primary truncate">£{stats?.total_revenue.toFixed(2) ?? '0.00'}</p>
          </CardContent>
        </Card>

        <Card className="gap-0 border-none shadow-md bg-card overflow-hidden">
          <CardContent className="p-4 flex flex-col gap-1">
            <div className="flex items-center gap-2 text-muted-foreground">
              <ShoppingBag size={16} strokeWidth={2.5} />
              <span className="text-caption truncate">Orders</span>
            </div>
            <p className="text-h3 text-foreground truncate">{stats?.orders_count ?? 0}</p>
          </CardContent>
        </Card>

        <Card className="gap-0 border-none shadow-md bg-card overflow-hidden">
          <CardContent className="p-4 flex flex-col gap-1">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Ticket size={16} strokeWidth={2.5} />
              <span className="text-caption truncate">Avg Ticket</span>
            </div>
            <p className="text-h3 text-foreground truncate">£{stats?.average_ticket.toFixed(2) ?? '0.00'}</p>
          </CardContent>
        </Card>

        <Card className="gap-0 border-none shadow-md bg-card overflow-hidden">
          <CardContent className="p-4 flex flex-col gap-1">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Flame size={16} strokeWidth={2.5} />
              <span className="text-caption truncate">Top Topping</span>
            </div>
            <p className="text-h3 text-accent truncate">{stats?.top_topping ?? 'N/A'}</p>
          </CardContent>
        </Card>
      </section>

      {/* 3 & 4. Live Order Queue Board & Cards */}
      <section 
        data-controller-name="Order Queue"
        className="mt-8"
      >
        <div className="px-4 mb-4 flex items-center justify-between">
          <h2 className="text-h2 text-foreground">Live Queue</h2>
          <MobileButton 
            variant="outline" 
            size="sm"
            onClick={handleRefreshQueue}
            disabled={isRefreshing}
            className="rounded-full h-10 px-4"
          >
            <RefreshCw className={`size-4 mr-2 ${isRefreshing ? 'animate-spin' : ''}`} strokeWidth={2.5} />
            {isRefreshing ? 'Syncing' : 'Refresh'}
          </MobileButton>
        </div>

        <Tabs defaultValue="TODO" className="w-full">
          <div className="px-4 mb-6">
            <TabsList className="tab-bar w-full h-14 p-1.5 flex bg-tab-bar border-2 border-border rounded-full">
              <TabsTrigger 
                value="TODO" 
                className="flex-1 rounded-full text-sm font-bold data-[state=active]:bg-tab-bar-active-background data-[state=active]:text-tab-bar-active transition-all"
              >
                To Do ({todoOrders.length})
              </TabsTrigger>
              <TabsTrigger 
                value="IN_PROGRESS"
                className="flex-1 rounded-full text-sm font-bold data-[state=active]:bg-tab-bar-active-background data-[state=active]:text-tab-bar-active transition-all"
              >
                Cooking ({inProgressOrders.length})
              </TabsTrigger>
              <TabsTrigger 
                value="DONE"
                className="flex-1 rounded-full text-sm font-bold data-[state=active]:bg-tab-bar-active-background data-[state=active]:text-tab-bar-active transition-all"
              >
                Ready ({doneOrders.length})
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="TODO" className="px-4 space-y-4 outline-none">
            {todoOrders.length === 0 ? (
              <EmptyQueue message="No potatoes waiting to be prepped." />
            ) : (
              <ul className="space-y-4">
                {todoOrders.map(order => (
                  <OrderCard 
                    key={order.order_id} 
                    order={order} 
                    onClick={() => handleOrderCardClick(order.order_id)}
                    formatAge={formatOrderAge}
                  />
                ))}
              </ul>
            )}
          </TabsContent>

          <TabsContent value="IN_PROGRESS" className="px-4 space-y-4 outline-none">
            {inProgressOrders.length === 0 ? (
              <EmptyQueue message="Nothing in the oven right now." />
            ) : (
              <ul className="space-y-4">
                {inProgressOrders.map(order => (
                  <OrderCard 
                    key={order.order_id} 
                    order={order} 
                    onClick={() => handleOrderCardClick(order.order_id)}
                    formatAge={formatOrderAge}
                  />
                ))}
              </ul>
            )}
          </TabsContent>

          <TabsContent value="DONE" className="px-4 space-y-4 outline-none">
            {doneOrders.length === 0 ? (
              <EmptyQueue message="No orders ready for pickup yet." />
            ) : (
              <ul className="space-y-4">
                {doneOrders.map(order => (
                  <OrderCard 
                    key={order.order_id} 
                    order={order} 
                    onClick={() => handleOrderCardClick(order.order_id)}
                    formatAge={formatOrderAge}
                  />
                ))}
              </ul>
            )}
          </TabsContent>
        </Tabs>
      </section>

      {/* 5. Massive Floating Action Button (FAB) */}
      {/* Explicitly avoiding bottom tab bar by using bottom-28 (tab bar ~64px + padding) */}
      <aside className="fixed bottom-28 right-6 z-40">
        <MobileButton 
          size="lg" 
          onClick={handleNewOrder}
          className="btn-primary h-16 w-16 rounded-full shadow-glow flex items-center justify-center p-0"
        >
          <Plus className="size-8" strokeWidth={3} />
        </MobileButton>
      </aside>
    </main>
  );
};

// Sub-component for Order Cards
const OrderCard = ({ order, onClick, formatAge }: { 
  order: any, 
  onClick: () => void, 
  formatAge: (d: string) => string 
}) => (
  <li className="list-none">
    <Card 
      onClick={onClick}
      className="gap-0 border-none shadow-md bg-card active:scale-[0.98] transition-transform overflow-hidden"
    >
      <CardContent className="p-4">
        <div className="flex justify-between items-start mb-3">
          <div className="flex flex-col gap-0.5">
            <span className="text-caption text-muted-foreground uppercase">Order No.</span>
            <p className="text-h3 text-foreground line-clamp-1">#{order.order_number}</p>
          </div>
          <div className="flex flex-col items-end gap-1">
            <div className="flex items-center gap-1.5 text-accent">
              <Clock size={14} strokeWidth={2.5} />
              <span className="text-xs font-bold">{formatAge(order.created_at)}</span>
            </div>
            <Badge className="bg-secondary text-secondary-foreground border-none font-bold rounded-full px-2 py-0.5 text-[10px]">
              {PAYMENT_METHOD_LABELS[order.payment_method as PaymentMethod]}
            </Badge>
          </div>
        </div>

        <div className="flex items-center gap-3 py-3 border-y border-border/50">
          <div className="size-10 rounded-full bg-muted flex items-center justify-center shrink-0">
            <User className="size-5 text-muted-foreground" strokeWidth={2.5} />
          </div>
          <div className="flex-1 min-w-0">
            {order.customer_name ? (
              <p className="text-body font-bold text-foreground truncate">{order.customer_name}</p>
            ) : (
              <Badge variant="outline" className="border-2 border-border text-muted-foreground font-bold rounded-full">
                WALK-IN
              </Badge>
            )}
          </div>
          <p className="text-h3 text-primary shrink-0">£{order.total_price.toFixed(2)}</p>
        </div>
        
        <div className="mt-3 flex items-center justify-between">
          <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Tap to view items</span>
          <div className="size-2 rounded-full bg-primary animate-pulse" />
        </div>
      </CardContent>
    </Card>
  </li>
);

// Sub-component for Empty States
const EmptyQueue = ({ message }: { message: string }) => (
  <div className="flex flex-col items-center justify-center py-16 px-8 text-center bg-card/30 rounded-3xl border-2 border-dashed border-border/40">
    <div className="size-16 rounded-full bg-muted flex items-center justify-center mb-4">
      <ShoppingBag className="size-8 text-muted-foreground opacity-40" strokeWidth={2} />
    </div>
    <p className="text-body text-muted-foreground max-w-[200px] leading-snug font-semibold italic">
      {message}
    </p>
  </div>
);
