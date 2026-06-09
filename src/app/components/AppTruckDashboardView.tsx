'use client';

import React from 'react';
import { TrendingUp, ShoppingBag, Ticket, Flame, RefreshCw, Plus, Clock, User, AlertCircle } from 'lucide-react';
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
export const AppTruckDashboardView = ({
  state,
  handlers
}: Props) => {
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
    return <main className="min-h-full flex items-center justify-center bg-background p-6" data-api-unique-id="apptruckdashboardview-rc1885c28e0aca400-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView">
        <div className="flex flex-col items-center gap-4 animate-float-gentle" data-api-unique-id="apptruckdashboardview-r3f456a0c6ff389f7-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView">
          <div className="size-16 rounded-full bg-secondary flex items-center justify-center shadow-glow" data-api-unique-id="apptruckdashboardview-r8416aae2b1c49fa9-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView">
            <RefreshCw className="size-8 text-primary animate-spin" strokeWidth={2.5} data-api-unique-id="apptruckdashboardview-re6bbcdd8d58c91fd-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView" />
          </div>
          <p className="text-h3 text-foreground text-center" data-api-unique-id="apptruckdashboardview-re2d00ab2829c274b-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView">Firing up the oven...</p>
        </div>
      </main>;
  }
  return <main className="min-h-full bg-background font-body text-foreground pb-32" data-api-unique-id="apptruckdashboardview-r368bfa3d62432091-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView">
      {/* 1. Operational Alert Banner */}
      {hasOutOfStockItems && stats?.out_of_stock_items && <section data-controller-name="Stock Alerts" className="px-4 pt-6" data-api-unique-id="apptruckdashboardview-r12bf5b8c1336150e-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView">
          <div className="bg-destructive/10 border-2 border-destructive rounded-md p-4 flex items-start gap-3" data-api-unique-id="apptruckdashboardview-r2cc822c0d3a33e61-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView">
            <AlertCircle className="size-5 text-destructive shrink-0 mt-0.5" strokeWidth={2.5} data-api-unique-id="apptruckdashboardview-r44241a3ecbeb98e4-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView" />
            <div className="flex-1" data-api-unique-id="apptruckdashboardview-r0aa8aa9a3e311834-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView">
              <p className="text-sm font-bold text-destructive uppercase tracking-wider mb-2" data-api-unique-id="apptruckdashboardview-r1cf056ca777d8ed4-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView">Out of Stock Items</p>
              <div className="flex flex-wrap gap-2" data-api-unique-id="apptruckdashboardview-r1f96cc5aecdc7190-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView">
                {stats.out_of_stock_items.map((item, index) => <Badge key={item.item_id} variant="destructive" className="rounded-full px-3 py-1 text-xs font-bold" data-api-unique-id="apptruckdashboardview-r8bb5b341bf85c914-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView" data-api-in-loop="1" data-api-bind-info={`stats.out_of_stock_items-${index}-item_name`} data-api-map-var-name='item'>
                    {item.item_name}
                  </Badge>)}
              </div>
            </div>
          </div>
        </section>}

      {/* 2. Daily Quick Stats Section */}
      <section data-controller-name="Daily Performance" className="px-4 pt-6 grid grid-cols-2 gap-4" data-api-unique-id="apptruckdashboardview-r2f97f3cfbddb34a0-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView">
        <Card className="gap-0 border-none shadow-md bg-card overflow-hidden" data-api-unique-id="apptruckdashboardview-r2b1586ef851741d5-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView">
          <CardContent className="p-4 flex flex-col gap-1" data-api-unique-id="apptruckdashboardview-rdb7faef5ed438820-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView">
            <div className="flex items-center gap-2 text-muted-foreground" data-api-unique-id="apptruckdashboardview-rce647d85514357b3-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView">
              <TrendingUp size={16} strokeWidth={2.5} data-api-unique-id="apptruckdashboardview-rdad4445726ab57a6-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView" />
              <span className="text-caption truncate" data-api-unique-id="apptruckdashboardview-r31d46bc68867198c-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView">Revenue</span>
            </div>
            <p className="text-h3 text-primary truncate" data-api-unique-id="apptruckdashboardview-r3708b89252bcaed4-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView">£{stats?.total_revenue.toFixed(2) ?? '0.00'}</p>
          </CardContent>
        </Card>

        <Card className="gap-0 border-none shadow-md bg-card overflow-hidden" data-api-unique-id="apptruckdashboardview-r67a40756e54164f2-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView">
          <CardContent className="p-4 flex flex-col gap-1" data-api-unique-id="apptruckdashboardview-r882ac67666ac47c0-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView">
            <div className="flex items-center gap-2 text-muted-foreground" data-api-unique-id="apptruckdashboardview-rf633867a09909484-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView">
              <ShoppingBag size={16} strokeWidth={2.5} data-api-unique-id="apptruckdashboardview-r937aad73a84cad65-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView" />
              <span className="text-caption truncate" data-api-unique-id="apptruckdashboardview-ra564e6d88abaf7d4-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView">Orders</span>
            </div>
            <p className="text-h3 text-foreground truncate" data-api-unique-id="apptruckdashboardview-r1467b0eb860cc86a-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView">{stats?.orders_count ?? 0}</p>
          </CardContent>
        </Card>

        <Card className="gap-0 border-none shadow-md bg-card overflow-hidden" data-api-unique-id="apptruckdashboardview-r0820d12a26eb47b4-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView">
          <CardContent className="p-4 flex flex-col gap-1" data-api-unique-id="apptruckdashboardview-r63bc008bb68e9235-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView">
            <div className="flex items-center gap-2 text-muted-foreground" data-api-unique-id="apptruckdashboardview-r91a9d40ac77d1f90-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView">
              <Ticket size={16} strokeWidth={2.5} data-api-unique-id="apptruckdashboardview-r18ca563e66ad82ee-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView" />
              <span className="text-caption truncate" data-api-unique-id="apptruckdashboardview-rc6bed6f5fdcf7378-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView">Avg Ticket</span>
            </div>
            <p className="text-h3 text-foreground truncate" data-api-unique-id="apptruckdashboardview-re63f843c3cae720a-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView">£{stats?.average_ticket.toFixed(2) ?? '0.00'}</p>
          </CardContent>
        </Card>

        <Card className="gap-0 border-none shadow-md bg-card overflow-hidden" data-api-unique-id="apptruckdashboardview-rf2f60eb72e9999c9-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView">
          <CardContent className="p-4 flex flex-col gap-1" data-api-unique-id="apptruckdashboardview-r93ea094db09b369a-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView">
            <div className="flex items-center gap-2 text-muted-foreground" data-api-unique-id="apptruckdashboardview-rfd08a872b2d69efc-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView">
              <Flame size={16} strokeWidth={2.5} data-api-unique-id="apptruckdashboardview-rbca8fa0643510444-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView" />
              <span className="text-caption truncate" data-api-unique-id="apptruckdashboardview-r36f701e3cb0ac6d5-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView">Top Topping</span>
            </div>
            <p className="text-h3 text-accent truncate" data-api-unique-id="apptruckdashboardview-rc91703e42e828b9a-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView">{stats?.top_topping ?? 'N/A'}</p>
          </CardContent>
        </Card>
      </section>

      {/* 3 & 4. Live Order Queue Board & Cards */}
      <section data-controller-name="Order Queue" className="mt-8" data-api-unique-id="apptruckdashboardview-r8d45089ee21ec32f-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView">
        <div className="px-4 mb-4 flex items-center justify-between" data-api-unique-id="apptruckdashboardview-rccc3180fc68935cd-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView">
          <h2 className="text-h2 text-foreground" data-api-unique-id="apptruckdashboardview-r76f911ee082a63a4-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView">Live Queue</h2>
          <MobileButton variant="outline" size="sm" onClick={handleRefreshQueue} disabled={isRefreshing} className="rounded-full h-10 px-4" data-api-unique-id="apptruckdashboardview-r3d7f264490eac3a7-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView">
            <RefreshCw className={`size-4 mr-2 ${isRefreshing ? 'animate-spin' : ''}`} strokeWidth={2.5} data-api-unique-id="apptruckdashboardview-r8bf70b7cddc08f1e-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView" />
            {isRefreshing ? 'Syncing' : 'Refresh'}
          </MobileButton>
        </div>

        <Tabs defaultValue="TODO" className="w-full" data-api-unique-id="apptruckdashboardview-r9a42965878659521-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView">
          <div className="px-4 mb-6" data-api-unique-id="apptruckdashboardview-r59cb07007e8d1960-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView">
            <TabsList className="tab-bar w-full h-14 p-1.5 flex bg-tab-bar border-2 border-border rounded-full" data-api-unique-id="apptruckdashboardview-r856991cdb5f9bff3-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView">
              <TabsTrigger value="TODO" className="flex-1 rounded-full text-sm font-bold data-[state=active]:bg-tab-bar-active-background data-[state=active]:text-tab-bar-active transition-all" data-api-unique-id="apptruckdashboardview-r79261132b7d6c351-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView">
                To Do ({todoOrders.length})
              </TabsTrigger>
              <TabsTrigger value="IN_PROGRESS" className="flex-1 rounded-full text-sm font-bold data-[state=active]:bg-tab-bar-active-background data-[state=active]:text-tab-bar-active transition-all" data-api-unique-id="apptruckdashboardview-r74c57749f876c621-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView">
                Cooking ({inProgressOrders.length})
              </TabsTrigger>
              <TabsTrigger value="DONE" className="flex-1 rounded-full text-sm font-bold data-[state=active]:bg-tab-bar-active-background data-[state=active]:text-tab-bar-active transition-all" data-api-unique-id="apptruckdashboardview-rcd554ff5beae48dd-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView">
                Ready ({doneOrders.length})
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="TODO" className="px-4 space-y-4 outline-none" data-api-unique-id="apptruckdashboardview-r11c0a22004b8b1d7-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView">
            {todoOrders.length === 0 ? <EmptyQueue message="No potatoes waiting to be prepped." data-api-unique-id="apptruckdashboardview-rbd6ed11304002e65-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView" /> : <ul className="space-y-4" data-api-unique-id="apptruckdashboardview-r23949fc496958f01-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView">
                {todoOrders.map((order, index) => <OrderCard key={order.order_id} order={order} onClick={() => handleOrderCardClick(order.order_id)} formatAge={formatOrderAge} data-api-unique-id="apptruckdashboardview-r5fd387b8e431b6e7-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView" data-api-in-loop="1" />)}
              </ul>}
          </TabsContent>

          <TabsContent value="IN_PROGRESS" className="px-4 space-y-4 outline-none" data-api-unique-id="apptruckdashboardview-r386e828c699ff35b-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView">
            {inProgressOrders.length === 0 ? <EmptyQueue message="Nothing in the oven right now." data-api-unique-id="apptruckdashboardview-r6151741567f5d17a-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView" /> : <ul className="space-y-4" data-api-unique-id="apptruckdashboardview-r4f4a74de2d94edda-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView">
                {inProgressOrders.map((order, index) => <OrderCard key={order.order_id} order={order} onClick={() => handleOrderCardClick(order.order_id)} formatAge={formatOrderAge} data-api-unique-id="apptruckdashboardview-r20c885157e49793d-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView" data-api-in-loop="1" />)}
              </ul>}
          </TabsContent>

          <TabsContent value="DONE" className="px-4 space-y-4 outline-none" data-api-unique-id="apptruckdashboardview-rd2fe5a41d83585ea-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView">
            {doneOrders.length === 0 ? <EmptyQueue message="No orders ready for pickup yet." data-api-unique-id="apptruckdashboardview-r7f21fad3e6f1ab82-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView" /> : <ul className="space-y-4" data-api-unique-id="apptruckdashboardview-r336644b697e29766-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView">
                {doneOrders.map((order, index) => <OrderCard key={order.order_id} order={order} onClick={() => handleOrderCardClick(order.order_id)} formatAge={formatOrderAge} data-api-unique-id="apptruckdashboardview-r5ac208da2a43c179-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView" data-api-in-loop="1" />)}
              </ul>}
          </TabsContent>
        </Tabs>
      </section>

      {/* 5. Massive Floating Action Button (FAB) */}
      {/* Explicitly avoiding bottom tab bar by using bottom-28 (tab bar ~64px + padding) */}
      <aside className="fixed bottom-28 right-6 z-40" data-api-unique-id="apptruckdashboardview-r559a4e201a24e98d-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView">
        <MobileButton size="lg" onClick={handleNewOrder} className="btn-primary h-16 w-16 rounded-full shadow-glow flex items-center justify-center p-0" data-api-unique-id="apptruckdashboardview-raf8dbf8007e11b0c-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView">
          <Plus className="size-8" strokeWidth={3} data-api-unique-id="apptruckdashboardview-r54f03c2a549610b7-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView" />
        </MobileButton>
      </aside>
    </main>;
};

// Sub-component for Order Cards
const OrderCard = ({
  order,
  onClick,
  formatAge
}: {
  order: any;
  onClick: () => void;
  formatAge: (d: string) => string;
}) => <li className="list-none" data-api-unique-id="apptruckdashboardview-rcaa74fe04c8b4095-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView">
    <Card onClick={onClick} className="gap-0 border-none shadow-md bg-card active:scale-[0.98] transition-transform overflow-hidden" data-api-unique-id="apptruckdashboardview-r58b24bee95678645-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView">
      <CardContent className="p-4" data-api-unique-id="apptruckdashboardview-rd534fc3bb9404b76-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView">
        <div className="flex justify-between items-start mb-3" data-api-unique-id="apptruckdashboardview-r41b7dcd0ccfde465-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView">
          <div className="flex flex-col gap-0.5" data-api-unique-id="apptruckdashboardview-r170cad8ae9e11688-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView">
            <span className="text-caption text-muted-foreground uppercase" data-api-unique-id="apptruckdashboardview-r9251df020832822b-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView">Order No.</span>
            <p className="text-h3 text-foreground line-clamp-1" data-api-unique-id="apptruckdashboardview-r4917acccdd872a17-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView">#{order.order_number}</p>
          </div>
          <div className="flex flex-col items-end gap-1" data-api-unique-id="apptruckdashboardview-rcabe81fe3760ab85-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView">
            <div className="flex items-center gap-1.5 text-accent" data-api-unique-id="apptruckdashboardview-r2310675429ff783a-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView">
              <Clock size={14} strokeWidth={2.5} data-api-unique-id="apptruckdashboardview-r18c318c75343f442-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView" />
              <span className="text-xs font-bold" data-api-unique-id="apptruckdashboardview-r816dc1a2ca5fa3eb-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView">{formatAge(order.created_at)}</span>
            </div>
            <Badge className="bg-secondary text-secondary-foreground border-none font-bold rounded-full px-2 py-0.5 text-[10px]" data-api-unique-id="apptruckdashboardview-r6db1c4519277f73e-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView">
              {PAYMENT_METHOD_LABELS[order.payment_method as PaymentMethod]}
            </Badge>
          </div>
        </div>

        <div className="flex items-center gap-3 py-3 border-y border-border/50" data-api-unique-id="apptruckdashboardview-r56db7e59542a87f6-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView">
          <div className="size-10 rounded-full bg-muted flex items-center justify-center shrink-0" data-api-unique-id="apptruckdashboardview-re7d21e369db26342-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView">
            <User className="size-5 text-muted-foreground" strokeWidth={2.5} data-api-unique-id="apptruckdashboardview-r981c2f4effefe8d3-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView" />
          </div>
          <div className="flex-1 min-w-0" data-api-unique-id="apptruckdashboardview-r78b81c0f55eff240-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView">
            {order.customer_name ? <p className="text-body font-bold text-foreground truncate" data-api-unique-id="apptruckdashboardview-rcbc0c881bea84e04-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView">{order.customer_name}</p> : <Badge variant="outline" className="border-2 border-border text-muted-foreground font-bold rounded-full" data-api-unique-id="apptruckdashboardview-re69fdad95407960d-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView">
                WALK-IN
              </Badge>}
          </div>
          <p className="text-h3 text-primary shrink-0" data-api-unique-id="apptruckdashboardview-r0bb1df18e60cab19-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView">£{order.total_price.toFixed(2)}</p>
        </div>
        
        <div className="mt-3 flex items-center justify-between" data-api-unique-id="apptruckdashboardview-rabf21a0800d934c1-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView">
          <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest" data-api-unique-id="apptruckdashboardview-r58bbc3a910e9a905-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView">Tap to view items</span>
          <div className="size-2 rounded-full bg-primary animate-pulse" data-api-unique-id="apptruckdashboardview-r5f7b2b3a089a1d8c-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView" />
        </div>
      </CardContent>
    </Card>
  </li>;

// Sub-component for Empty States
const EmptyQueue = ({
  message
}: {
  message: string;
}) => <div className="flex flex-col items-center justify-center py-16 px-8 text-center bg-card/30 rounded-3xl border-2 border-dashed border-border/40" data-api-unique-id="apptruckdashboardview-r5510ae751834ed96-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView">
    <div className="size-16 rounded-full bg-muted flex items-center justify-center mb-4" data-api-unique-id="apptruckdashboardview-rea36295b6491594e-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView">
      <ShoppingBag className="size-8 text-muted-foreground opacity-40" strokeWidth={2} data-api-unique-id="apptruckdashboardview-r29b5887e490d5153-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView" />
    </div>
    <p className="text-body text-muted-foreground max-w-[200px] leading-snug font-semibold italic" data-api-unique-id="apptruckdashboardview-rdef1d07fba4c4836-s789561375" data-api-unique-page-name="src/app/components/AppTruckDashboardView">
      {message}
    </p>
  </div>;