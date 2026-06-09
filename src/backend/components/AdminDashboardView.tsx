'use client';

import React from 'react';
import { TrendingUp, TrendingDown, AlertTriangle, CheckCircle2, Trophy, RefreshCcw, BarChart3, PieChart, ShoppingBag } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import type { AdminDashboardState, AdminDashboardHandlers } from '@/backend/hooks/useAdminDashboard';
interface Props {
  state: AdminDashboardState;
  handlers: AdminDashboardHandlers;
}

// ===== Formatters =====
const formatCurrency = (val: number) => `£${val.toLocaleString('en-GB', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2
})}`;
const formatTrend = (val: number) => `${val > 0 ? '+' : ''}${val.toFixed(1)}%`;
export const AdminDashboardView = ({
  state,
  handlers
}: Props) => {
  const {
    isLoading,
    data,
    currentRange,
    rangeLabels,
    categoryLabels
  } = state;
  const {
    handleRangeChange,
    handleRestockClick,
    fetchData
  } = handlers;

  // Loading State
  if (isLoading) {
    /* Extracted array: _items */
    const _items = [1, 2, 3];
    return <div className="min-h-screen bg-background" data-api-unique-id="admindashboardview-rc47f0c1ec7e60aac-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView">
        <section data-controller-name="Header Section" className="w-full bg-muted/30 border-b" data-api-unique-id="admindashboardview-r19655a7e61749c95-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView">
          <div className="container mx-auto px-8 py-8" data-api-unique-id="admindashboardview-rcb04db82f4cba88e-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6" data-api-unique-id="admindashboardview-re8eaaf58323b86c0-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView">
              <Skeleton className="h-10 w-64 rounded-lg" data-api-unique-id="admindashboardview-r42ce21512bf59c67-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView" />
              <Skeleton className="h-12 w-80 rounded-xl" data-api-unique-id="admindashboardview-rf769c810ccbfaa2a-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView" />
            </div>
          </div>
        </section>
        <section data-controller-name="Loading Content" className="w-full" data-api-unique-id="admindashboardview-ra3ca3df8a9e784ba-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView">
          <div className="container mx-auto px-8 py-8 space-y-8" data-api-unique-id="admindashboardview-r9a96e7572f0e4d60-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6" data-api-unique-id="admindashboardview-r478e74c451313afd-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView">
              {_items.map((i, index) => <Skeleton key={i} className="h-40 rounded-lg" data-api-unique-id="admindashboardview-r18349202473e5e73-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView" data-api-in-loop="1" />)}
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6" data-api-unique-id="admindashboardview-r48939d695e0138c9-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView">
              <Skeleton className="lg:col-span-2 h-80 rounded-lg" data-api-unique-id="admindashboardview-r1dbb9a8245908470-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView" />
              <Skeleton className="h-80 rounded-lg" data-api-unique-id="admindashboardview-r631dd501c829818b-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView" />
            </div>
          </div>
        </section>
      </div>;
  }

  // Error/Empty State
  if (!data) {
    return <div className="min-h-screen flex items-center justify-center bg-background p-8" data-api-unique-id="admindashboardview-rbcd4eb5336917866-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView">
        <Card className="max-w-md w-full text-center p-8 shadow-lg border-2" data-api-unique-id="admindashboardview-rccf3fcbda25ac5fa-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView">
          <div className="flex justify-center mb-6" data-api-unique-id="admindashboardview-r91e2008a9130631a-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView">
            <div className="p-4 rounded-full bg-muted" data-api-unique-id="admindashboardview-ra2dedecdffd0648a-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView">
              <RefreshCcw className="w-12 h-12 text-muted-foreground" data-api-unique-id="admindashboardview-rc0cb61a9f25ac1b5-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView" />
            </div>
          </div>
          <CardTitle className="text-2xl font-display mb-2" data-api-unique-id="admindashboardview-rff543bd30c16ad85-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView">No Data Available</CardTitle>
          <p className="text-muted-foreground mb-6 font-body" data-api-unique-id="admindashboardview-rf2f0230a008b4df0-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView">
            We couldn't retrieve the reporting data for the selected range.
          </p>
          <Button onClick={fetchData} className="w-full h-12 rounded-xl text-lg font-semibold bg-primary text-primary-foreground hover:bg-primary/90" data-api-unique-id="admindashboardview-r287cdcd4d2d84e42-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView">
            Retry Connection
          </Button>
        </Card>
      </div>;
  }
  return <div className="min-h-screen bg-background font-body" data-api-unique-id="admindashboardview-rbf3aa36eb2a3a882-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView">
      {/* Top Bar / Header Section */}
      <section data-controller-name="Dashboard Header" className="w-full bg-card border-b shadow-sm sticky top-0 z-10" data-api-unique-id="admindashboardview-r81c0c5ef840b6f79-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView">
        <div className="container mx-auto px-8 py-6" data-api-unique-id="admindashboardview-rf3fe86ba26fadcfe-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6" data-api-unique-id="admindashboardview-r71b0bdd0126217d0-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView">
            <div data-api-unique-id="admindashboardview-rf9a062f0e3d780b4-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView">
              <h1 className="text-3xl font-bold font-display tracking-tight text-foreground" data-api-unique-id="admindashboardview-r09e270af617d15de-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView">Dashboard Overview</h1>
              <p className="text-muted-foreground mt-1" data-api-unique-id="admindashboardview-r945c880d8b1b38be-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView">Monitor your food truck's performance in real-time.</p>
            </div>
            <Tabs value={currentRange} onValueChange={handleRangeChange} className="w-auto" data-api-unique-id="admindashboardview-rb3cdde7f6a59e0c5-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView">
              <TabsList className="bg-muted p-1 h-14 rounded-xl border-2" data-api-unique-id="admindashboardview-r683ea6e106dac72b-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView">
                <TabsTrigger value="TODAY" className="px-8 h-11 rounded-lg text-base font-semibold data-[state=active]:bg-card data-[state=active]:shadow-sm data-[state=active]:text-foreground" data-api-unique-id="admindashboardview-r85051f9810e89d90-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView">
                  {rangeLabels.TODAY}
                </TabsTrigger>
                <TabsTrigger value="WEEK" className="px-8 h-11 rounded-lg text-base font-semibold data-[state=active]:bg-card data-[state=active]:shadow-sm data-[state=active]:text-foreground" data-api-unique-id="admindashboardview-rb7571d602074ff3d-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView">
                  {rangeLabels.WEEK}
                </TabsTrigger>
                <TabsTrigger value="MONTH" className="px-8 h-11 rounded-lg text-base font-semibold data-[state=active]:bg-card data-[state=active]:shadow-sm data-[state=active]:text-foreground" data-api-unique-id="admindashboardview-r16316b8b0879599d-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView">
                  {rangeLabels.MONTH}
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </div>
      </section>

      <main className="container mx-auto px-8 py-8 space-y-8" data-api-unique-id="admindashboardview-r32d5a6a2ea41e86b-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView">
        
        {/* Row 1: Revenue Summary */}
        <section data-controller-name="Revenue Statistics" className="grid grid-cols-1 md:grid-cols-3 gap-6" data-api-unique-id="admindashboardview-r206f83a403e07279-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView">
          {[{
          title: "Today's Revenue",
          value: data.revenue.today,
          trend: data.revenue.todayTrend,
          label: "previous day"
        }, {
          title: "This Week",
          value: data.revenue.week,
          trend: data.revenue.weekTrend,
          label: "previous week"
        }, {
          title: "This Month",
          value: data.revenue.month,
          trend: data.revenue.monthTrend,
          label: "previous month"
        }].map((item, index) => <Card key={index} className="border-2 shadow-md hover:shadow-lg transition-all overflow-hidden group" data-api-unique-id="admindashboardview-r2a7c51caead0010c-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView" data-api-in-loop="1">
              <CardContent className="p-6" data-api-unique-id="admindashboardview-r706e8df0e2f761dc-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView" data-api-in-loop="1">
                <p className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-2" data-api-unique-id="admindashboardview-r345160eb461be169-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView" data-api-in-loop="1" data-api-bind-info={`list-${index}-title`} data-api-map-var-name='item'>{item.title}</p>
                <div className="flex items-baseline gap-2" data-api-unique-id="admindashboardview-r76b74e66877fa209-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView" data-api-in-loop="1">
                  <span className="text-4xl font-bold font-display text-foreground leading-none" data-api-unique-id="admindashboardview-r9a539aa85eed9e5f-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView" data-api-in-loop="1">
                    {formatCurrency(item.value)}
                  </span>
                </div>
                <div className={`mt-4 flex items-center gap-1.5 font-semibold text-sm ${item.trend >= 0 ? 'text-accent' : 'text-destructive'}`} data-api-unique-id="admindashboardview-r92a265d5134a389d-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView" data-api-in-loop="1">
                  {item.trend >= 0 ? <TrendingUp className="w-4 h-4" data-api-unique-id="admindashboardview-r4bc6cc9dd7493800-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView" data-api-in-loop="1" /> : <TrendingDown className="w-4 h-4" data-api-unique-id="admindashboardview-r39e88704482981a7-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView" data-api-in-loop="1" />}
                  <span data-api-unique-id="admindashboardview-rbe5a71e35c293a7d-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView" data-api-in-loop="1">{formatTrend(item.trend)}</span>
                  <span className="text-muted-foreground font-normal italic" data-api-unique-id="admindashboardview-rd81f3583cd0080ea-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView" data-api-in-loop="1" data-api-bind-info={`list-${index}-label`} data-api-map-var-name='item'>vs {item.label}</span>
                </div>
              </CardContent>
              <div className={`h-1.5 w-full ${item.trend >= 0 ? 'bg-accent' : 'bg-destructive'}`} data-api-unique-id="admindashboardview-r5f37f943e3b9c8cd-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView" data-api-in-loop="1" />
            </Card>)}
        </section>

        {/* Row 2: Order Analytics */}
        <section data-controller-name="Order Analytics" className="grid grid-cols-1 lg:grid-cols-3 gap-6" data-api-unique-id="admindashboardview-r536f8fffee652085-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView">
          {/* Order Volume */}
          <Card className="lg:col-span-2 border-2 shadow-md" data-api-unique-id="admindashboardview-re39b0fb3126e68ad-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView">
            <CardHeader className="flex flex-row items-center justify-between pb-4 border-b" data-api-unique-id="admindashboardview-r4dd2f043ea72c16a-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView">
              <div className="flex items-center gap-2" data-api-unique-id="admindashboardview-r99c295f161821028-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView">
                <div className="p-2 bg-primary rounded-lg" data-api-unique-id="admindashboardview-rb8520ab7786d3436-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView">
                  <BarChart3 className="w-5 h-5 text-primary-foreground" data-api-unique-id="admindashboardview-r46b7102b48566142-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView" />
                </div>
                <CardTitle className="text-xl font-header" data-api-unique-id="admindashboardview-r509ad5ff247a712f-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView">Order Volume (Last 7 Days)</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="pt-6" data-api-unique-id="admindashboardview-r80dcb2b020ad2d9e-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView">
              {data.orderVolume.length === 0 ? <div className="h-64 flex flex-col items-center justify-center text-muted-foreground border-2 border-dashed rounded-xl" data-api-unique-id="admindashboardview-r9d243f2593441568-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView">
                  <ShoppingBag className="w-10 h-10 mb-2 opacity-20" data-api-unique-id="admindashboardview-r6d825ac06215cc74-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView" />
                  <p data-api-unique-id="admindashboardview-r6b5bc6064a7cbd6e-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView">No order volume data available.</p>
                </div> : <div className="space-y-4" data-api-unique-id="admindashboardview-r0e745ef39a5cc3df-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView">
                  {data.orderVolume.map((point, index) => <div key={point.label} className="space-y-1.5" data-api-unique-id="admindashboardview-rbc9b56c802ea0140-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView" data-api-in-loop="1">
                      <div className="flex justify-between text-sm font-semibold" data-api-unique-id="admindashboardview-r8bb584fb31ce05d9-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView" data-api-in-loop="1">
                        <span data-api-unique-id="admindashboardview-rb12c3237ea0aabc9-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView" data-api-in-loop="1" data-api-bind-info={`data.orderVolume-${index}-label`} data-api-map-var-name='point'>{point.label}</span>
                        <span data-api-unique-id="admindashboardview-re9e6a829b418deea-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView" data-api-in-loop="1" data-api-bind-info={`data.orderVolume-${index}-value`} data-api-map-var-name='point'>{point.value} orders</span>
                      </div>
                      <div className="h-4 bg-muted rounded-full overflow-hidden" data-api-unique-id="admindashboardview-r73e47ce8fb6500ce-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView" data-api-in-loop="1">
                        <div className="h-full bg-primary transition-all duration-500" style={{
                    width: `${Math.min(point.value / Math.max(...data.orderVolume.map((p, index1) => p.value)) * 100, 100)}%`
                  }} data-api-unique-id="admindashboardview-r60cba874cc90f05d-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView" data-api-in-loop="1" />
                      </div>
                    </div>)}
                </div>}
            </CardContent>
          </Card>

          {/* Operational Status */}
          <Card className="border-2 shadow-md" data-api-unique-id="admindashboardview-r4978fce1fdfa28f2-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView">
            <CardHeader className="flex flex-row items-center justify-between pb-4 border-b" data-api-unique-id="admindashboardview-r0058ab5b34406550-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView">
              <div className="flex items-center gap-2" data-api-unique-id="admindashboardview-r76a54775378313be-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView">
                <div className="p-2 bg-secondary rounded-lg" data-api-unique-id="admindashboardview-rbb80614ed0a8b02c-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView">
                  <PieChart className="w-5 h-5 text-secondary-foreground" data-api-unique-id="admindashboardview-r2f0dc71af6f9f171-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView" />
                </div>
                <CardTitle className="text-xl font-header" data-api-unique-id="admindashboardview-r4e6ce5694b0e9229-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView">Operational Status</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="pt-6 space-y-6" data-api-unique-id="admindashboardview-r7e965ec8b01d6c10-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView">
              {[{
              label: "TODO",
              count: data.statusDistribution.todo,
              color: "bg-muted-foreground",
              text: "text-muted-foreground"
            }, {
              label: "IN PROGRESS",
              count: data.statusDistribution.inProgress,
              color: "bg-primary",
              text: "text-primary-foreground"
            }, {
              label: "DONE",
              count: data.statusDistribution.done,
              color: "bg-accent",
              text: "text-accent-foreground"
            }, {
              label: "CANCELLED",
              count: data.statusDistribution.cancelled,
              color: "bg-destructive",
              text: "text-destructive-foreground"
            }].map((status, index) => <div key={status.label} className="flex items-center justify-between group" data-api-unique-id="admindashboardview-r1c47edea89ee81f2-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView" data-api-in-loop="1">
                  <div className="flex items-center gap-3" data-api-unique-id="admindashboardview-rc3f9a753136e89db-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView" data-api-in-loop="1">
                    <div className={`w-3 h-3 rounded-full ${status.color.replace('text-', 'bg-')}`} data-api-unique-id="admindashboardview-rb5418cd5dc8ca33e-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView" data-api-in-loop="1" />
                    <span className="font-bold text-sm tracking-wide" data-api-unique-id="admindashboardview-r7561b3aaf68158e6-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView" data-api-in-loop="1" data-api-bind-info={`list-${index}-label`} data-api-map-var-name='status'>{status.label}</span>
                  </div>
                  <Badge variant="secondary" className="text-lg px-4 py-0.5 rounded-lg font-display bg-muted text-foreground border-2" data-api-unique-id="admindashboardview-r1da2f4a491f80507-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView" data-api-in-loop="1" data-api-bind-info={`list-${index}-count`} data-api-map-var-name='status'>
                    {status.count}
                  </Badge>
                </div>)}
              <div className="pt-4 border-t" data-api-unique-id="admindashboardview-rb6a6d8b8f9f320fe-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView">
                <div className="flex h-3 w-full rounded-full overflow-hidden bg-muted" data-api-unique-id="admindashboardview-rf2d05a2b438bca4e-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView">
                  <div className="bg-muted-foreground" style={{
                  width: `${data.statusDistribution.todo / (Object.values(data.statusDistribution).reduce((a, b) => a + b, 0) || 1) * 100}%`
                }} data-api-unique-id="admindashboardview-rc969c781ac053cf4-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView" />
                  <div className="bg-primary" style={{
                  width: `${data.statusDistribution.inProgress / (Object.values(data.statusDistribution).reduce((a, b) => a + b, 0) || 1) * 100}%`
                }} data-api-unique-id="admindashboardview-rff7e764ee00b3d2e-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView" />
                  <div className="bg-accent" style={{
                  width: `${data.statusDistribution.done / (Object.values(data.statusDistribution).reduce((a, b) => a + b, 0) || 1) * 100}%`
                }} data-api-unique-id="admindashboardview-r59e7d11cd0327e97-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView" />
                  <div className="bg-destructive" style={{
                  width: `${data.statusDistribution.cancelled / (Object.values(data.statusDistribution).reduce((a, b) => a + b, 0) || 1) * 100}%`
                }} data-api-unique-id="admindashboardview-r44a6710164467eba-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView" />
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Row 3: Operational Insights */}
        <section data-controller-name="Inventory Insights" className="grid grid-cols-1 lg:grid-cols-2 gap-6" data-api-unique-id="admindashboardview-r9ba9005e5f13153a-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView">
          {/* Bestselling Toppings */}
          <Card className="border-2 shadow-md" data-api-unique-id="admindashboardview-rb96ee371405be418-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView">
            <CardHeader className="flex flex-row items-center gap-2 border-b" data-api-unique-id="admindashboardview-r1e24599408e4a325-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView">
              <div className="p-2 bg-yellow-500/10 rounded-lg" data-api-unique-id="admindashboardview-r4d74dd1600281a89-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView">
                <Trophy className="w-5 h-5 text-yellow-600" data-api-unique-id="admindashboardview-r1d34560ebf1cec00-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView" />
              </div>
              <CardTitle className="text-xl font-header" data-api-unique-id="admindashboardview-r2c00ed1b15b9d4db-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView">Bestselling Toppings</CardTitle>
            </CardHeader>
            <CardContent className="p-0" data-api-unique-id="admindashboardview-r559df08e77ffc484-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView">
              {data.topToppings.length === 0 ? <div className="p-12 text-center text-muted-foreground italic font-body" data-api-unique-id="admindashboardview-rb299c3833f39ae60-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView">
                  No toppings data available for this period.
                </div> : <div className="divide-y divide-border" data-api-unique-id="admindashboardview-r54a1262434249895-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView">
                  {data.topToppings.map((topping, index) => <div key={topping.id} className="flex items-center justify-between p-4 hover:bg-muted/30 transition-colors" data-api-unique-id="admindashboardview-r5a069fc175809078-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView" data-api-in-loop="1">
                      <div className="flex items-center gap-4" data-api-unique-id="admindashboardview-r8b7e6f0963bc27de-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView" data-api-in-loop="1">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center font-display font-bold text-sm ${topping.rank === 1 ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground border-2'}`} data-api-unique-id="admindashboardview-ra472e85227684f70-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView" data-api-in-loop="1" data-api-bind-info={`data.topToppings-${index}-rank`} data-api-map-var-name='topping'>
                          {topping.rank}
                        </div>
                        <span className="font-semibold text-foreground truncate max-w-[200px]" data-api-unique-id="admindashboardview-r0f6e27f343114794-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView" data-api-in-loop="1" data-api-bind-info={`data.topToppings-${index}-name`} data-api-map-var-name='topping'>{topping.name}</span>
                      </div>
                      <Badge variant="outline" className="font-bold border-2 px-3 py-1 rounded-md" data-api-unique-id="admindashboardview-re1e819f321d081dd-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView" data-api-in-loop="1" data-api-bind-info={`data.topToppings-${index}-quantitySold`} data-api-map-var-name='topping'>
                        {topping.quantitySold} sold
                      </Badge>
                    </div>)}
                </div>}
            </CardContent>
          </Card>

          {/* Low Stock Alerts */}
          <Card className="border-2 shadow-md flex flex-col" data-api-unique-id="admindashboardview-r54b72314cc7e0965-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView">
            <CardHeader className="flex flex-row items-center gap-2 border-b" data-api-unique-id="admindashboardview-r770b81b7f50fe328-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView">
              <div className="p-2 bg-destructive rounded-lg" data-api-unique-id="admindashboardview-r1846e66828117abb-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView">
                <AlertTriangle className="w-5 h-5 text-destructive-foreground" data-api-unique-id="admindashboardview-rc28471528e369a6c-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView" />
              </div>
              <CardTitle className="text-xl font-header" data-api-unique-id="admindashboardview-r5a2432f45cd3e882-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView">Action Required: Stock Alert</CardTitle>
            </CardHeader>
            <CardContent className="flex-1 p-0 overflow-auto max-h-[400px]" data-api-unique-id="admindashboardview-r8fb35c3c5490a01a-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView">
              {data.lowStockAlerts.length === 0 ? <div className="h-full flex flex-col items-center justify-center p-12 text-center" data-api-unique-id="admindashboardview-r81d282876a4f5658-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView">
                  <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mb-4" data-api-unique-id="admindashboardview-r82be6556c340db33-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView">
                    <CheckCircle2 className="w-10 h-10 text-accent" data-api-unique-id="admindashboardview-r84ca121bf82606d0-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView" />
                  </div>
                  <h3 className="text-lg font-bold font-display text-foreground" data-api-unique-id="admindashboardview-r6045ac780a4eb1ee-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView">Perfect Balance!</h3>
                  <p className="text-muted-foreground font-body" data-api-unique-id="admindashboardview-rdad3da1255d43703-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView">All items are fully stocked.</p>
                </div> : <div className="divide-y divide-border" data-api-unique-id="admindashboardview-r70d44d299246c11d-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView">
                  {data.lowStockAlerts.map((item, index) => <div key={item.id} className="flex items-center justify-between p-4 bg-destructive/5 hover:bg-destructive/10 transition-colors group" data-api-unique-id="admindashboardview-rc64c359a6e0031aa-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView" data-api-in-loop="1">
                      <div className="flex items-center gap-3 overflow-hidden" data-api-unique-id="admindashboardview-rb3b335ef825ed8d6-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView" data-api-in-loop="1">
                        <AlertTriangle className="w-5 h-5 text-destructive shrink-0" data-api-unique-id="admindashboardview-r250409dd79872255-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView" data-api-in-loop="1" />
                        <div className="flex flex-col min-w-0" data-api-unique-id="admindashboardview-r4866fc8de1f2711e-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView" data-api-in-loop="1">
                          <span className="font-bold text-foreground truncate" data-api-unique-id="admindashboardview-r76d2bc450b2ff25a-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView" data-api-in-loop="1" data-api-bind-info={`data.lowStockAlerts-${index}-name`} data-api-map-var-name='item'>{item.name}</span>
                          <span className="text-xs font-semibold text-muted-foreground uppercase" data-api-unique-id="admindashboardview-r13eab3af23a0f5ba-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView" data-api-in-loop="1">{categoryLabels[item.category]}</span>
                        </div>
                      </div>
                      <Button onClick={handleRestockClick} size="sm" className="h-9 px-4 rounded-lg bg-secondary text-secondary-foreground hover:bg-secondary/90 shadow-sm" data-api-unique-id="admindashboardview-r27313ea3a0702076-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView" data-api-in-loop="1">
                        Restock
                      </Button>
                    </div>)}
                </div>}
            </CardContent>
            {data.lowStockAlerts.length > 0 && <div className="p-4 border-t bg-muted/20" data-api-unique-id="admindashboardview-r513a897fd4c3d7d5-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView">
                <Alert variant="destructive" className="border-2 bg-card" data-api-unique-id="admindashboardview-r581eb4bbb2a6d98f-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView">
                  <AlertTriangle className="h-4 w-4" data-api-unique-id="admindashboardview-r1cf5894c084304bf-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView" />
                  <AlertTitle className="font-bold" data-api-unique-id="admindashboardview-r0c27879ee1e136b7-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView">Critical Level</AlertTitle>
                  <AlertDescription data-api-unique-id="admindashboardview-reb5d9f5c7c3a8433-s375191342" data-api-unique-page-name="src/backend/components/AdminDashboardView">
                    {data.lowStockAlerts.length} items require immediate attention to avoid service disruption.
                  </AlertDescription>
                </Alert>
              </div>}
          </Card>
        </section>
      </main>
    </div>;
};