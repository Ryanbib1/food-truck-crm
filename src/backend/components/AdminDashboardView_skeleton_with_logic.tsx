'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { AdminDashboard, MenuToppingsManagement } from '@/backend/route-params';
import type { GetDashboardDataOutput, DashboardReportRange, DashboardMenuItemCategory } from '@/backend/actions/AdminDashboard';
import { getAdminDashboardData } from '@/backend/actions/AdminDashboard';
import { toast } from "sonner";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

// ===== Enum Mappings =====
const RANGE_LABELS: Record<DashboardReportRange, string> = {
  TODAY: 'Today',
  WEEK: 'This Week',
  MONTH: 'This Month'
};
const CATEGORY_LABELS: Record<DashboardMenuItemCategory, string> = {
  BASE: 'Base',
  TOPPING: 'Topping'
};

// ===== Formatters =====
const formatCurrency = (val: number) => `£${val.toFixed(2)}`;
const formatTrend = (val: number) => `${val > 0 ? '+' : ''}${val.toFixed(1)}%`;
export default function AdminDashboardPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const {
    reportRange
  } = AdminDashboard.getParams(searchParams);

  // ===== State =====
  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState<GetDashboardDataOutput | null>(null);
  const currentRange = useMemo<DashboardReportRange>(() => {
    return reportRange as DashboardReportRange || 'WEEK';
  }, [reportRange]);

  // ===== Handlers =====
  const handleRangeChange = useCallback((value: string) => {
    AdminDashboard.navigateToWithReportRange(router, {
      reportRange: value
    });
  }, [router]);
  const handleRestockClick = useCallback(() => {
    MenuToppingsManagement.navigateToDefault(router);
  }, [router]);

  // ===== Effects =====
  const fetchData = useCallback(async () => {
    setIsLoading(true);
    try {
      const responseData = await getAdminDashboardData({
        reportRange: currentRange
      });
      setData(responseData);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to load dashboard data');
    } finally {
      setIsLoading(false);
    }
  }, [currentRange]);
  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // ===== Render =====
  return <div data-api-unique-id='admindashboardview-skeleton-with-logic-r322f27c2e5741f13-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
      <header data-api-unique-id='admindashboardview-skeleton-with-logic-ra976add06d3ccbc3-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
        <Tabs value={currentRange} onValueChange={handleRangeChange} data-api-unique-id='admindashboardview-skeleton-with-logic-r391ebcf7848f9e39-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
          <TabsList data-api-unique-id='admindashboardview-skeleton-with-logic-r5a1ebb911c765b46-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
            <TabsTrigger value="TODAY" data-api-unique-id='admindashboardview-skeleton-with-logic-re8c00aeadb039bb3-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>{RANGE_LABELS.TODAY}</TabsTrigger>
            <TabsTrigger value="WEEK" data-api-unique-id='admindashboardview-skeleton-with-logic-r5e37e78068d9a404-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>{RANGE_LABELS.WEEK}</TabsTrigger>
            <TabsTrigger value="MONTH" data-api-unique-id='admindashboardview-skeleton-with-logic-rfc43cf776ff1b824-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>{RANGE_LABELS.MONTH}</TabsTrigger>
          </TabsList>
        </Tabs>
      </header>

      <main data-api-unique-id='admindashboardview-skeleton-with-logic-r79d2ce48c2e5f176-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
        {isLoading ? <div data-api-unique-id='admindashboardview-skeleton-with-logic-r697dab58fa307204-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
            <Skeleton data-api-unique-id='admindashboardview-skeleton-with-logic-r6284c60070ef5128-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic' />
            <Skeleton data-api-unique-id='admindashboardview-skeleton-with-logic-rb111f8cc7c11bbc5-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic' />
            <Skeleton data-api-unique-id='admindashboardview-skeleton-with-logic-r1c82488d94985a23-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic' />
            <Skeleton data-api-unique-id='admindashboardview-skeleton-with-logic-ra3acae163efe44da-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic' />
            <Skeleton data-api-unique-id='admindashboardview-skeleton-with-logic-re4ea653a9916aaf5-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic' />
          </div> : !data ? <div data-api-unique-id='admindashboardview-skeleton-with-logic-r6d97f34dc71ef98c-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
            <p data-api-unique-id='admindashboardview-skeleton-with-logic-r97608f5ed234ff31-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>No data available for the selected reporting range.</p>
            <Button onClick={fetchData} variant="outline" data-api-unique-id='admindashboardview-skeleton-with-logic-r290d97b8019b5c67-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>Retry</Button>
          </div> : <div data-api-unique-id='admindashboardview-skeleton-with-logic-r028064dfe07034fa-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
            {/* Row 1: Revenue Summary */}
            <section data-api-unique-id='admindashboardview-skeleton-with-logic-r250e8949a965e1af-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
              <Card data-api-unique-id='admindashboardview-skeleton-with-logic-r9bf6608fe53ae8bb-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
                <CardHeader data-api-unique-id='admindashboardview-skeleton-with-logic-r32d67c9df63a0dab-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
                  <CardTitle data-api-unique-id='admindashboardview-skeleton-with-logic-r64ed9ecb44031a01-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>Today's Revenue</CardTitle>
                </CardHeader>
                <CardContent data-api-unique-id='admindashboardview-skeleton-with-logic-r60607c573a7f93f0-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
                  <div data-api-unique-id='admindashboardview-skeleton-with-logic-rb5ca4082eea6f7ba-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>{formatCurrency(data.revenue.today)}</div>
                  <p data-api-unique-id='admindashboardview-skeleton-with-logic-ra331f0b9d1a4ef09-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
                    <span data-api-unique-id='admindashboardview-skeleton-with-logic-r8e099479413f2ce2-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>{data.revenue.todayTrend >= 0 ? '↑' : '↓'}</span>
                    <span data-api-unique-id='admindashboardview-skeleton-with-logic-r418ae007130b51ef-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>{formatTrend(data.revenue.todayTrend)}</span>
                    <span data-api-unique-id='admindashboardview-skeleton-with-logic-r8a20f4257dea606e-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'> vs previous day</span>
                  </p>
                </CardContent>
              </Card>

              <Card data-api-unique-id='admindashboardview-skeleton-with-logic-r6f682fab5fa835a7-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
                <CardHeader data-api-unique-id='admindashboardview-skeleton-with-logic-r79886ae21ea5238a-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
                  <CardTitle data-api-unique-id='admindashboardview-skeleton-with-logic-r77158260c2d42d8c-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>This Week</CardTitle>
                </CardHeader>
                <CardContent data-api-unique-id='admindashboardview-skeleton-with-logic-r4411b21ec4ebb150-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
                  <div data-api-unique-id='admindashboardview-skeleton-with-logic-rcfd23ae0ec732276-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>{formatCurrency(data.revenue.week)}</div>
                  <p data-api-unique-id='admindashboardview-skeleton-with-logic-r31864ebd51721da4-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
                    <span data-api-unique-id='admindashboardview-skeleton-with-logic-r0362c675c24fabbd-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>{data.revenue.weekTrend >= 0 ? '↑' : '↓'}</span>
                    <span data-api-unique-id='admindashboardview-skeleton-with-logic-r2c9ce18ce539d0d6-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>{formatTrend(data.revenue.weekTrend)}</span>
                    <span data-api-unique-id='admindashboardview-skeleton-with-logic-r4fe267f67a255354-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'> vs previous week</span>
                  </p>
                </CardContent>
              </Card>

              <Card data-api-unique-id='admindashboardview-skeleton-with-logic-re38a572c709d26a6-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
                <CardHeader data-api-unique-id='admindashboardview-skeleton-with-logic-r37f7702af185b388-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
                  <CardTitle data-api-unique-id='admindashboardview-skeleton-with-logic-rafaab4f7a0604d03-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>This Month</CardTitle>
                </CardHeader>
                <CardContent data-api-unique-id='admindashboardview-skeleton-with-logic-rd8a2d4387e9645cd-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
                  <div data-api-unique-id='admindashboardview-skeleton-with-logic-r823ca805e1410d7e-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>{formatCurrency(data.revenue.month)}</div>
                  <p data-api-unique-id='admindashboardview-skeleton-with-logic-r10f26dfccd551ab3-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
                    <span data-api-unique-id='admindashboardview-skeleton-with-logic-r3763a681e43ffa52-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>{data.revenue.monthTrend >= 0 ? '↑' : '↓'}</span>
                    <span data-api-unique-id='admindashboardview-skeleton-with-logic-r5fe8898b3344716d-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>{formatTrend(data.revenue.monthTrend)}</span>
                    <span data-api-unique-id='admindashboardview-skeleton-with-logic-rc6254538e69be461-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'> vs previous month</span>
                  </p>
                </CardContent>
              </Card>
            </section>

            {/* Row 2: Order Analytics */}
            <section data-api-unique-id='admindashboardview-skeleton-with-logic-r5cbe2163c3b774ee-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
              <Card data-api-unique-id='admindashboardview-skeleton-with-logic-rb00523608b9b4efa-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
                <CardHeader data-api-unique-id='admindashboardview-skeleton-with-logic-ra4849eb11547b726-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
                  <CardTitle data-api-unique-id='admindashboardview-skeleton-with-logic-r0e387884c2448fbe-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>Order Volume (Last 7 Days)</CardTitle>
                </CardHeader>
                <CardContent data-api-unique-id='admindashboardview-skeleton-with-logic-r29d1d3253ecb0e25-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
                  {data.orderVolume.length === 0 ? <p data-api-unique-id='admindashboardview-skeleton-with-logic-r8b4cba8f64caa0f0-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>No order volume data available.</p> : <ul data-api-unique-id='admindashboardview-skeleton-with-logic-rb410cb4d9ea16ac7-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
                      {data.orderVolume.map((point, index) => <li key={point.label} data-api-unique-id='admindashboardview-skeleton-with-logic-rf8faa2a997ba8388-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic' data-api-in-loop='1'>
                          <span data-api-unique-id='admindashboardview-skeleton-with-logic-ra5e1d7b6b5b3229e-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`data.orderVolume-${index}-label`} data-api-map-var-name='point'>{point.label}</span>
                          <span data-api-unique-id='admindashboardview-skeleton-with-logic-r606b17a50255db9d-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`data.orderVolume-${index}-value`} data-api-map-var-name='point'>{point.value}</span>
                        </li>)}
                    </ul>}
                </CardContent>
              </Card>

              <Card data-api-unique-id='admindashboardview-skeleton-with-logic-ra51443944718e046-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
                <CardHeader data-api-unique-id='admindashboardview-skeleton-with-logic-rd9cdcbe443386472-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
                  <CardTitle data-api-unique-id='admindashboardview-skeleton-with-logic-r00c5099b772b9506-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>Operational Status</CardTitle>
                </CardHeader>
                <CardContent data-api-unique-id='admindashboardview-skeleton-with-logic-rfca0ab410142aa06-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
                  <ul data-api-unique-id='admindashboardview-skeleton-with-logic-r29dcb67e9a66b1ce-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
                    <li data-api-unique-id='admindashboardview-skeleton-with-logic-r3a0a18c69fbf5343-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
                      <span data-api-unique-id='admindashboardview-skeleton-with-logic-r2eb80d0860068326-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>TODO</span>
                      <span data-api-unique-id='admindashboardview-skeleton-with-logic-r70353175454575d3-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>{data.statusDistribution.todo}</span>
                    </li>
                    <li data-api-unique-id='admindashboardview-skeleton-with-logic-r38c7cd5a7f130136-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
                      <span data-api-unique-id='admindashboardview-skeleton-with-logic-rbf5786b6e94c5d26-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>IN PROGRESS</span>
                      <span data-api-unique-id='admindashboardview-skeleton-with-logic-rff7fafa1fc6228a9-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>{data.statusDistribution.inProgress}</span>
                    </li>
                    <li data-api-unique-id='admindashboardview-skeleton-with-logic-r69ebc0ea1cc72f13-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
                      <span data-api-unique-id='admindashboardview-skeleton-with-logic-r977b6d2f374f5bbc-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>DONE</span>
                      <span data-api-unique-id='admindashboardview-skeleton-with-logic-r3b306504a4aca3f5-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>{data.statusDistribution.done}</span>
                    </li>
                    <li data-api-unique-id='admindashboardview-skeleton-with-logic-r6ab3649f98155cf6-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
                      <span data-api-unique-id='admindashboardview-skeleton-with-logic-r5da16affeeb8a646-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>CANCELLED</span>
                      <span data-api-unique-id='admindashboardview-skeleton-with-logic-r4b0193a03d385357-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>{data.statusDistribution.cancelled}</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </section>

            {/* Row 3: Operational Insights */}
            <section data-api-unique-id='admindashboardview-skeleton-with-logic-r4f9827ac61b32f47-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
              <Card data-api-unique-id='admindashboardview-skeleton-with-logic-r9c1391a444fb32be-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
                <CardHeader data-api-unique-id='admindashboardview-skeleton-with-logic-r102dca14473739b8-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
                  <CardTitle data-api-unique-id='admindashboardview-skeleton-with-logic-r50b6e875dd1f7bd5-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>Bestselling Toppings</CardTitle>
                </CardHeader>
                <CardContent data-api-unique-id='admindashboardview-skeleton-with-logic-r4b27b15cc9400152-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
                  {data.topToppings.length === 0 ? <p data-api-unique-id='admindashboardview-skeleton-with-logic-r7c69a0b99c13c6b6-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>No toppings data available for this period.</p> : <ol data-api-unique-id='admindashboardview-skeleton-with-logic-r7cc689ab45ff7372-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
                      {data.topToppings.map((topping, index) => <li key={topping.id} data-api-unique-id='admindashboardview-skeleton-with-logic-r9b428a2a53ddd842-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic' data-api-in-loop='1'>
                          <span data-api-unique-id='admindashboardview-skeleton-with-logic-r2cc3fd70c401f6aa-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`data.topToppings-${index}-rank`} data-api-map-var-name='topping'>#{topping.rank}</span>
                          <span data-api-unique-id='admindashboardview-skeleton-with-logic-r3d52deb0c16ac6ca-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`data.topToppings-${index}-name`} data-api-map-var-name='topping'>{topping.name}</span>
                          <span data-api-unique-id='admindashboardview-skeleton-with-logic-re8fdf07cc3d6d4c5-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`data.topToppings-${index}-quantitySold`} data-api-map-var-name='topping'>{topping.quantitySold} sold</span>
                        </li>)}
                    </ol>}
                </CardContent>
              </Card>

              <Card data-api-unique-id='admindashboardview-skeleton-with-logic-ra50979d8b082f8f3-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
                <CardHeader data-api-unique-id='admindashboardview-skeleton-with-logic-r90881adcc16c23ff-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
                  <CardTitle data-api-unique-id='admindashboardview-skeleton-with-logic-r13be8790ac6da418-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>Action Required: Out of Stock</CardTitle>
                </CardHeader>
                <CardContent data-api-unique-id='admindashboardview-skeleton-with-logic-rff5aef22f0e7134b-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
                  {data.lowStockAlerts.length === 0 ? <div data-api-unique-id='admindashboardview-skeleton-with-logic-r3cb6c40888417275-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
                      <span data-api-unique-id='admindashboardview-skeleton-with-logic-r985d21532387b664-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>✓</span>
                      <p data-api-unique-id='admindashboardview-skeleton-with-logic-re62573b5ff8fcac3-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>All items are fully stocked.</p>
                    </div> : <ul data-api-unique-id='admindashboardview-skeleton-with-logic-rc7d71fdc097066f0-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
                      {data.lowStockAlerts.map((item, index) => <li key={item.id} data-api-unique-id='admindashboardview-skeleton-with-logic-r5e5b7cb44811ad6f-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic' data-api-in-loop='1'>
                          <span data-api-unique-id='admindashboardview-skeleton-with-logic-r20569463876e18b9-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic' data-api-in-loop='1'>⚠️</span>
                          <span data-api-unique-id='admindashboardview-skeleton-with-logic-r1b2872b93841bfd5-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`data.lowStockAlerts-${index}-name`} data-api-map-var-name='item'>{item.name}</span>
                          <span data-api-unique-id='admindashboardview-skeleton-with-logic-r187d2e98dd575443-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic' data-api-in-loop='1'>[{CATEGORY_LABELS[item.category]}]</span>
                          <Button onClick={handleRestockClick} size="sm" data-api-unique-id='admindashboardview-skeleton-with-logic-race7a1f5722ad5f2-s4184812676' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic' data-api-in-loop='1'>
                            Restock
                          </Button>
                        </li>)}
                    </ul>}
                </CardContent>
              </Card>
            </section>
          </div>}
      </main>
    </div>;
}