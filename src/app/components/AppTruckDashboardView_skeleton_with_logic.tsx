'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { AppTruckDashboard, AppNewOrder, AppOrderDetail } from '@/app/route-params';
import type { DashboardStats, OrderQueueItem, OrderStatus, PaymentMethod } from '@/app/actions/AppTruckDashboard';
import { getDashboardStats, getLiveOrders } from '@/app/actions/AppTruckDashboard';
import { toast } from "sonner";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';

// ===== Enumeration Mappings =====
const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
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

// ===== Page Parameters =====
// Even though Dashboard doesn't need params, we preserve the pattern
const getParams = (sp: URLSearchParams) => AppTruckDashboard.getParams(sp);
export default function AppTruckDashboardPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const params = getParams(searchParams);

  // ===== State =====
  const [isInitializing, setIsInitializing] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [orders, setOrders] = useState<OrderQueueItem[]>([]);

  // ===== Handlers =====
  const fetchDashboardData = useCallback(async () => {
    try {
      const [statsResult, ordersResult] = await Promise.all([getDashboardStats({}), getLiveOrders({})]);
      setStats(statsResult.stats);
      setOrders(ordersResult.list);
    } catch (error) {
      console.error('Failed to fetch dashboard data', error);
    }
  }, []);
  const handleRefreshQueue = async () => {
    try {
      setIsRefreshing(true);
      const ordersResult = await getLiveOrders({});
      setOrders(ordersResult.list);
      toast.success('Live queue updated');
    } catch (error) {
      console.error('Failed to refresh queue', error);
    } finally {
      setIsRefreshing(false);
    }
  };
  const handleNewOrder = () => {
    AppNewOrder.navigateToBlankOrder(router);
  };
  const handleOrderCardClick = (orderId: string) => {
    AppOrderDetail.navigateToDetail(router, {
      orderId
    });
  };

  // ===== Effects =====
  useEffect(() => {
    const initializeData = async () => {
      setIsInitializing(true);
      await fetchDashboardData();
      setIsInitializing(false);
    };
    initializeData();
  }, [fetchDashboardData]);

  // ===== Derived Data (Memoized) =====
  const todoOrders = useMemo(() => orders.filter(o => o.status === 'TODO'), [orders]);
  const inProgressOrders = useMemo(() => orders.filter(o => o.status === 'IN_PROGRESS'), [orders]);
  const doneOrders = useMemo(() => orders.filter(o => o.status === 'DONE'), [orders]);
  const hasOutOfStockItems = stats?.out_of_stock_items && stats.out_of_stock_items.length > 0;

  // ===== Helper =====
  const formatOrderAge = (createdAtStr: string) => {
    const ms = Date.now() - new Date(createdAtStr).getTime();
    const mins = Math.floor(ms / 60000);
    if (mins < 60) return `${mins}m ago`;
    const hrs = Math.floor(mins / 60);
    return `${hrs}h ago`;
  };

  // ===== Render =====
  if (isInitializing) {
    return <main data-api-unique-id='apptruckdashboardview-skeleton-with-logic-r4d6038e0aead5bb3-s778136267' data-api-unique-page-name='src/app/components/AppTruckDashboardView_skeleton_with_logic'>
        <p data-api-unique-id='apptruckdashboardview-skeleton-with-logic-r292f8de5a5a3034a-s778136267' data-api-unique-page-name='src/app/components/AppTruckDashboardView_skeleton_with_logic'>Loading Truck Dashboard...</p>
      </main>;
  }
  return <main data-api-unique-id='apptruckdashboardview-skeleton-with-logic-rff6fce8225d5a6ca-s778136267' data-api-unique-page-name='src/app/components/AppTruckDashboardView_skeleton_with_logic'>
      {/* 1. Operational Alert Banner */}
      {hasOutOfStockItems && <section data-api-unique-id='apptruckdashboardview-skeleton-with-logic-r156d810521443084-s778136267' data-api-unique-page-name='src/app/components/AppTruckDashboardView_skeleton_with_logic'>
          <span data-api-unique-id='apptruckdashboardview-skeleton-with-logic-rfffc1fdceaf060d5-s778136267' data-api-unique-page-name='src/app/components/AppTruckDashboardView_skeleton_with_logic'>Out of Stock:</span>
          <ul data-api-unique-id='apptruckdashboardview-skeleton-with-logic-r44c393df967148ac-s778136267' data-api-unique-page-name='src/app/components/AppTruckDashboardView_skeleton_with_logic'>
            {stats.out_of_stock_items.map((item, index) => <li key={item.item_id} data-api-unique-id='apptruckdashboardview-skeleton-with-logic-r82f1ac6a0486e8fb-s778136267' data-api-unique-page-name='src/app/components/AppTruckDashboardView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`stats.out_of_stock_items-${index}-item_name`} data-api-map-var-name='item'>{item.item_name}</li>)}
          </ul>
        </section>}

      {/* 2. Daily Quick Stats Section */}
      <section data-api-unique-id='apptruckdashboardview-skeleton-with-logic-r0abc48f6a4187708-s778136267' data-api-unique-page-name='src/app/components/AppTruckDashboardView_skeleton_with_logic'>
        <Card data-api-unique-id='apptruckdashboardview-skeleton-with-logic-r0e2c3817d09a993f-s778136267' data-api-unique-page-name='src/app/components/AppTruckDashboardView_skeleton_with_logic'>
          <CardHeader data-api-unique-id='apptruckdashboardview-skeleton-with-logic-r8958880ab2648727-s778136267' data-api-unique-page-name='src/app/components/AppTruckDashboardView_skeleton_with_logic'>
            <CardTitle data-api-unique-id='apptruckdashboardview-skeleton-with-logic-r47641d03cf1b35d4-s778136267' data-api-unique-page-name='src/app/components/AppTruckDashboardView_skeleton_with_logic'>Total Revenue</CardTitle>
          </CardHeader>
          <CardContent data-api-unique-id='apptruckdashboardview-skeleton-with-logic-rf87ac8b777557437-s778136267' data-api-unique-page-name='src/app/components/AppTruckDashboardView_skeleton_with_logic'>
            <p data-api-unique-id='apptruckdashboardview-skeleton-with-logic-rec1f26f9eb0d2492-s778136267' data-api-unique-page-name='src/app/components/AppTruckDashboardView_skeleton_with_logic'>£{stats?.total_revenue.toFixed(2) ?? '0.00'}</p>
          </CardContent>
        </Card>
        <Card data-api-unique-id='apptruckdashboardview-skeleton-with-logic-rbb22e4ee783e64c6-s778136267' data-api-unique-page-name='src/app/components/AppTruckDashboardView_skeleton_with_logic'>
          <CardHeader data-api-unique-id='apptruckdashboardview-skeleton-with-logic-re6a3e4c7264a8135-s778136267' data-api-unique-page-name='src/app/components/AppTruckDashboardView_skeleton_with_logic'>
            <CardTitle data-api-unique-id='apptruckdashboardview-skeleton-with-logic-r7848c17cb76dcbde-s778136267' data-api-unique-page-name='src/app/components/AppTruckDashboardView_skeleton_with_logic'>Orders Count</CardTitle>
          </CardHeader>
          <CardContent data-api-unique-id='apptruckdashboardview-skeleton-with-logic-r3c06397aaebd8413-s778136267' data-api-unique-page-name='src/app/components/AppTruckDashboardView_skeleton_with_logic'>
            <p data-api-unique-id='apptruckdashboardview-skeleton-with-logic-r34cc2b4fb166cdac-s778136267' data-api-unique-page-name='src/app/components/AppTruckDashboardView_skeleton_with_logic'>{stats?.orders_count ?? 0}</p>
          </CardContent>
        </Card>
        <Card data-api-unique-id='apptruckdashboardview-skeleton-with-logic-r22a5d594d4b0f7bb-s778136267' data-api-unique-page-name='src/app/components/AppTruckDashboardView_skeleton_with_logic'>
          <CardHeader data-api-unique-id='apptruckdashboardview-skeleton-with-logic-r06f429ded64e11c9-s778136267' data-api-unique-page-name='src/app/components/AppTruckDashboardView_skeleton_with_logic'>
            <CardTitle data-api-unique-id='apptruckdashboardview-skeleton-with-logic-r8b666b35f52591b8-s778136267' data-api-unique-page-name='src/app/components/AppTruckDashboardView_skeleton_with_logic'>Average Ticket</CardTitle>
          </CardHeader>
          <CardContent data-api-unique-id='apptruckdashboardview-skeleton-with-logic-r70228c9ea8cd82d6-s778136267' data-api-unique-page-name='src/app/components/AppTruckDashboardView_skeleton_with_logic'>
            <p data-api-unique-id='apptruckdashboardview-skeleton-with-logic-rde1a3d3b99faffbd-s778136267' data-api-unique-page-name='src/app/components/AppTruckDashboardView_skeleton_with_logic'>£{stats?.average_ticket.toFixed(2) ?? '0.00'}</p>
          </CardContent>
        </Card>
        <Card data-api-unique-id='apptruckdashboardview-skeleton-with-logic-rcc5f554e3fb1d67c-s778136267' data-api-unique-page-name='src/app/components/AppTruckDashboardView_skeleton_with_logic'>
          <CardHeader data-api-unique-id='apptruckdashboardview-skeleton-with-logic-r1a33d7dcb4c65a2c-s778136267' data-api-unique-page-name='src/app/components/AppTruckDashboardView_skeleton_with_logic'>
            <CardTitle data-api-unique-id='apptruckdashboardview-skeleton-with-logic-r6ec0d0a9303c0e25-s778136267' data-api-unique-page-name='src/app/components/AppTruckDashboardView_skeleton_with_logic'>Top Topping</CardTitle>
          </CardHeader>
          <CardContent data-api-unique-id='apptruckdashboardview-skeleton-with-logic-r81ab9904e3be56a9-s778136267' data-api-unique-page-name='src/app/components/AppTruckDashboardView_skeleton_with_logic'>
            <p data-api-unique-id='apptruckdashboardview-skeleton-with-logic-r358b18df7c856962-s778136267' data-api-unique-page-name='src/app/components/AppTruckDashboardView_skeleton_with_logic'>{stats?.top_topping ?? 'N/A'}</p>
          </CardContent>
        </Card>
      </section>

      {/* 3 & 4. Live Order Queue Board & Cards */}
      <section data-api-unique-id='apptruckdashboardview-skeleton-with-logic-r4cda29f2e5fbe44c-s778136267' data-api-unique-page-name='src/app/components/AppTruckDashboardView_skeleton_with_logic'>
        <header data-api-unique-id='apptruckdashboardview-skeleton-with-logic-r11d1813c3a1cf8f4-s778136267' data-api-unique-page-name='src/app/components/AppTruckDashboardView_skeleton_with_logic'>
          <h2 data-api-unique-id='apptruckdashboardview-skeleton-with-logic-rc0c75ac0d1435856-s778136267' data-api-unique-page-name='src/app/components/AppTruckDashboardView_skeleton_with_logic'>Live Queue</h2>
          <Button variant="outline" onClick={handleRefreshQueue} disabled={isRefreshing} data-api-unique-id='apptruckdashboardview-skeleton-with-logic-re33f329b9d029763-s778136267' data-api-unique-page-name='src/app/components/AppTruckDashboardView_skeleton_with_logic'>
            {isRefreshing ? 'Refreshing...' : 'Refresh'}
          </Button>
        </header>

        <Tabs defaultValue="TODO" data-api-unique-id='apptruckdashboardview-skeleton-with-logic-r08f90a8e142a3707-s778136267' data-api-unique-page-name='src/app/components/AppTruckDashboardView_skeleton_with_logic'>
          <TabsList data-api-unique-id='apptruckdashboardview-skeleton-with-logic-r11a241f385112be4-s778136267' data-api-unique-page-name='src/app/components/AppTruckDashboardView_skeleton_with_logic'>
            <TabsTrigger value="TODO" data-api-unique-id='apptruckdashboardview-skeleton-with-logic-r5b4c50ed04a291d8-s778136267' data-api-unique-page-name='src/app/components/AppTruckDashboardView_skeleton_with_logic'>
              {ORDER_STATUS_LABELS['TODO']} ({todoOrders.length})
            </TabsTrigger>
            <TabsTrigger value="IN_PROGRESS" data-api-unique-id='apptruckdashboardview-skeleton-with-logic-r4613a731e12fa946-s778136267' data-api-unique-page-name='src/app/components/AppTruckDashboardView_skeleton_with_logic'>
              {ORDER_STATUS_LABELS['IN_PROGRESS']} ({inProgressOrders.length})
            </TabsTrigger>
            <TabsTrigger value="DONE" data-api-unique-id='apptruckdashboardview-skeleton-with-logic-r06138fa64b609502-s778136267' data-api-unique-page-name='src/app/components/AppTruckDashboardView_skeleton_with_logic'>
              {ORDER_STATUS_LABELS['DONE']} ({doneOrders.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="TODO" data-api-unique-id='apptruckdashboardview-skeleton-with-logic-r019f1d631a59bdd1-s778136267' data-api-unique-page-name='src/app/components/AppTruckDashboardView_skeleton_with_logic'>
            {todoOrders.length === 0 ? <p data-api-unique-id='apptruckdashboardview-skeleton-with-logic-rbef7d82a2d5c9bd5-s778136267' data-api-unique-page-name='src/app/components/AppTruckDashboardView_skeleton_with_logic'>No orders in To Do queue.</p> : <ul data-api-unique-id='apptruckdashboardview-skeleton-with-logic-rd38b549689637a54-s778136267' data-api-unique-page-name='src/app/components/AppTruckDashboardView_skeleton_with_logic'>
                {todoOrders.map((order, index) => <li key={order.order_id} data-api-unique-id='apptruckdashboardview-skeleton-with-logic-ra5a0483902bcaded-s778136267' data-api-unique-page-name='src/app/components/AppTruckDashboardView_skeleton_with_logic' data-api-in-loop='1'>
                    <Card onClick={() => handleOrderCardClick(order.order_id)} data-api-unique-id='apptruckdashboardview-skeleton-with-logic-rd5806f278011f932-s778136267' data-api-unique-page-name='src/app/components/AppTruckDashboardView_skeleton_with_logic' data-api-in-loop='1'>
                      <CardHeader data-api-unique-id='apptruckdashboardview-skeleton-with-logic-rb564a9bd4b2643eb-s778136267' data-api-unique-page-name='src/app/components/AppTruckDashboardView_skeleton_with_logic' data-api-in-loop='1'>
                        <CardTitle data-api-unique-id='apptruckdashboardview-skeleton-with-logic-r3d218552cdcf2617-s778136267' data-api-unique-page-name='src/app/components/AppTruckDashboardView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`todoOrders-${index}-order_number`} data-api-map-var-name='order'>{order.order_number}</CardTitle>
                        <span data-api-unique-id='apptruckdashboardview-skeleton-with-logic-rffc9d69193aa3f6a-s778136267' data-api-unique-page-name='src/app/components/AppTruckDashboardView_skeleton_with_logic' data-api-in-loop='1'>{formatOrderAge(order.created_at)}</span>
                      </CardHeader>
                      <CardContent data-api-unique-id='apptruckdashboardview-skeleton-with-logic-re9762c348022bf65-s778136267' data-api-unique-page-name='src/app/components/AppTruckDashboardView_skeleton_with_logic' data-api-in-loop='1'>
                        {order.customer_name ? <p data-api-unique-id='apptruckdashboardview-skeleton-with-logic-r47b0053b4963d042-s778136267' data-api-unique-page-name='src/app/components/AppTruckDashboardView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`todoOrders-${index}-customer_name`} data-api-map-var-name='order'>{order.customer_name}</p> : <Badge variant="secondary" data-api-unique-id='apptruckdashboardview-skeleton-with-logic-r98587da8620692cb-s778136267' data-api-unique-page-name='src/app/components/AppTruckDashboardView_skeleton_with_logic' data-api-in-loop='1'>WALK-IN</Badge>}
                      </CardContent>
                      <CardFooter data-api-unique-id='apptruckdashboardview-skeleton-with-logic-rc339b20ec69b1042-s778136267' data-api-unique-page-name='src/app/components/AppTruckDashboardView_skeleton_with_logic' data-api-in-loop='1'>
                        <span data-api-unique-id='apptruckdashboardview-skeleton-with-logic-rf92804a3b4d2d4b4-s778136267' data-api-unique-page-name='src/app/components/AppTruckDashboardView_skeleton_with_logic' data-api-in-loop='1'>{PAYMENT_METHOD_LABELS[order.payment_method]}</span>
                        <span data-api-unique-id='apptruckdashboardview-skeleton-with-logic-ra4344e0539e4c010-s778136267' data-api-unique-page-name='src/app/components/AppTruckDashboardView_skeleton_with_logic' data-api-in-loop='1'>£{order.total_price.toFixed(2)}</span>
                      </CardFooter>
                    </Card>
                  </li>)}
              </ul>}
          </TabsContent>

          <TabsContent value="IN_PROGRESS" data-api-unique-id='apptruckdashboardview-skeleton-with-logic-rd4588cfd1a00ed9c-s778136267' data-api-unique-page-name='src/app/components/AppTruckDashboardView_skeleton_with_logic'>
            {inProgressOrders.length === 0 ? <p data-api-unique-id='apptruckdashboardview-skeleton-with-logic-r0dab9ef5931c80b2-s778136267' data-api-unique-page-name='src/app/components/AppTruckDashboardView_skeleton_with_logic'>No orders currently in progress.</p> : <ul data-api-unique-id='apptruckdashboardview-skeleton-with-logic-rc03b127cd777c897-s778136267' data-api-unique-page-name='src/app/components/AppTruckDashboardView_skeleton_with_logic'>
                {inProgressOrders.map((order, index) => <li key={order.order_id} data-api-unique-id='apptruckdashboardview-skeleton-with-logic-r078b92eb2c11e0b5-s778136267' data-api-unique-page-name='src/app/components/AppTruckDashboardView_skeleton_with_logic' data-api-in-loop='1'>
                    <Card onClick={() => handleOrderCardClick(order.order_id)} data-api-unique-id='apptruckdashboardview-skeleton-with-logic-rc69fd38f3f64584d-s778136267' data-api-unique-page-name='src/app/components/AppTruckDashboardView_skeleton_with_logic' data-api-in-loop='1'>
                      <CardHeader data-api-unique-id='apptruckdashboardview-skeleton-with-logic-r17436f6908fea38b-s778136267' data-api-unique-page-name='src/app/components/AppTruckDashboardView_skeleton_with_logic' data-api-in-loop='1'>
                        <CardTitle data-api-unique-id='apptruckdashboardview-skeleton-with-logic-r74606d0e19ff2d01-s778136267' data-api-unique-page-name='src/app/components/AppTruckDashboardView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`inProgressOrders-${index}-order_number`} data-api-map-var-name='order'>{order.order_number}</CardTitle>
                        <span data-api-unique-id='apptruckdashboardview-skeleton-with-logic-rc3faa61437883407-s778136267' data-api-unique-page-name='src/app/components/AppTruckDashboardView_skeleton_with_logic' data-api-in-loop='1'>{formatOrderAge(order.created_at)}</span>
                      </CardHeader>
                      <CardContent data-api-unique-id='apptruckdashboardview-skeleton-with-logic-re5538f3d3baf6926-s778136267' data-api-unique-page-name='src/app/components/AppTruckDashboardView_skeleton_with_logic' data-api-in-loop='1'>
                        {order.customer_name ? <p data-api-unique-id='apptruckdashboardview-skeleton-with-logic-rc4c3aa7fb638133f-s778136267' data-api-unique-page-name='src/app/components/AppTruckDashboardView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`inProgressOrders-${index}-customer_name`} data-api-map-var-name='order'>{order.customer_name}</p> : <Badge variant="secondary" data-api-unique-id='apptruckdashboardview-skeleton-with-logic-r21507c1c002defb6-s778136267' data-api-unique-page-name='src/app/components/AppTruckDashboardView_skeleton_with_logic' data-api-in-loop='1'>WALK-IN</Badge>}
                      </CardContent>
                      <CardFooter data-api-unique-id='apptruckdashboardview-skeleton-with-logic-r9528afb483bc37a3-s778136267' data-api-unique-page-name='src/app/components/AppTruckDashboardView_skeleton_with_logic' data-api-in-loop='1'>
                        <span data-api-unique-id='apptruckdashboardview-skeleton-with-logic-rb218f2de811065e9-s778136267' data-api-unique-page-name='src/app/components/AppTruckDashboardView_skeleton_with_logic' data-api-in-loop='1'>{PAYMENT_METHOD_LABELS[order.payment_method]}</span>
                        <span data-api-unique-id='apptruckdashboardview-skeleton-with-logic-r23e063163e446575-s778136267' data-api-unique-page-name='src/app/components/AppTruckDashboardView_skeleton_with_logic' data-api-in-loop='1'>£{order.total_price.toFixed(2)}</span>
                      </CardFooter>
                    </Card>
                  </li>)}
              </ul>}
          </TabsContent>

          <TabsContent value="DONE" data-api-unique-id='apptruckdashboardview-skeleton-with-logic-r848c491718fcbaa8-s778136267' data-api-unique-page-name='src/app/components/AppTruckDashboardView_skeleton_with_logic'>
            {doneOrders.length === 0 ? <p data-api-unique-id='apptruckdashboardview-skeleton-with-logic-r5931708255e4ec54-s778136267' data-api-unique-page-name='src/app/components/AppTruckDashboardView_skeleton_with_logic'>No completed orders today.</p> : <ul data-api-unique-id='apptruckdashboardview-skeleton-with-logic-rc8d4cfcaa3b14f02-s778136267' data-api-unique-page-name='src/app/components/AppTruckDashboardView_skeleton_with_logic'>
                {doneOrders.map((order, index) => <li key={order.order_id} data-api-unique-id='apptruckdashboardview-skeleton-with-logic-r3eb2e7063db023e8-s778136267' data-api-unique-page-name='src/app/components/AppTruckDashboardView_skeleton_with_logic' data-api-in-loop='1'>
                    <Card onClick={() => handleOrderCardClick(order.order_id)} data-api-unique-id='apptruckdashboardview-skeleton-with-logic-r45f21863ee3b703b-s778136267' data-api-unique-page-name='src/app/components/AppTruckDashboardView_skeleton_with_logic' data-api-in-loop='1'>
                      <CardHeader data-api-unique-id='apptruckdashboardview-skeleton-with-logic-re7dcaf3417453859-s778136267' data-api-unique-page-name='src/app/components/AppTruckDashboardView_skeleton_with_logic' data-api-in-loop='1'>
                        <CardTitle data-api-unique-id='apptruckdashboardview-skeleton-with-logic-r3254d003fc9e1cc1-s778136267' data-api-unique-page-name='src/app/components/AppTruckDashboardView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`doneOrders-${index}-order_number`} data-api-map-var-name='order'>{order.order_number}</CardTitle>
                        <span data-api-unique-id='apptruckdashboardview-skeleton-with-logic-r635d2e5d569f0428-s778136267' data-api-unique-page-name='src/app/components/AppTruckDashboardView_skeleton_with_logic' data-api-in-loop='1'>{formatOrderAge(order.created_at)}</span>
                      </CardHeader>
                      <CardContent data-api-unique-id='apptruckdashboardview-skeleton-with-logic-r8579a3531c79383c-s778136267' data-api-unique-page-name='src/app/components/AppTruckDashboardView_skeleton_with_logic' data-api-in-loop='1'>
                        {order.customer_name ? <p data-api-unique-id='apptruckdashboardview-skeleton-with-logic-r1efc3438e23c2ea8-s778136267' data-api-unique-page-name='src/app/components/AppTruckDashboardView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`doneOrders-${index}-customer_name`} data-api-map-var-name='order'>{order.customer_name}</p> : <Badge variant="secondary" data-api-unique-id='apptruckdashboardview-skeleton-with-logic-rf361a028b6979b3a-s778136267' data-api-unique-page-name='src/app/components/AppTruckDashboardView_skeleton_with_logic' data-api-in-loop='1'>WALK-IN</Badge>}
                      </CardContent>
                      <CardFooter data-api-unique-id='apptruckdashboardview-skeleton-with-logic-r7dbf7b7bf16a5926-s778136267' data-api-unique-page-name='src/app/components/AppTruckDashboardView_skeleton_with_logic' data-api-in-loop='1'>
                        <span data-api-unique-id='apptruckdashboardview-skeleton-with-logic-re7f89664aa874259-s778136267' data-api-unique-page-name='src/app/components/AppTruckDashboardView_skeleton_with_logic' data-api-in-loop='1'>{PAYMENT_METHOD_LABELS[order.payment_method]}</span>
                        <span data-api-unique-id='apptruckdashboardview-skeleton-with-logic-r2a1c744ec9e104ab-s778136267' data-api-unique-page-name='src/app/components/AppTruckDashboardView_skeleton_with_logic' data-api-in-loop='1'>£{order.total_price.toFixed(2)}</span>
                      </CardFooter>
                    </Card>
                  </li>)}
              </ul>}
          </TabsContent>
        </Tabs>
      </section>

      {/* 5. Massive Floating Action Button (FAB) */}
      <aside data-api-unique-id='apptruckdashboardview-skeleton-with-logic-rf065aafa1806543e-s778136267' data-api-unique-page-name='src/app/components/AppTruckDashboardView_skeleton_with_logic'>
        <Button size="lg" onClick={handleNewOrder} data-api-unique-id='apptruckdashboardview-skeleton-with-logic-r7e1fc36d48285846-s778136267' data-api-unique-page-name='src/app/components/AppTruckDashboardView_skeleton_with_logic'>
          New Order
        </Button>
      </aside>
    </main>;
}