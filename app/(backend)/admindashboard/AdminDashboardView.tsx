'use client'

import React from 'react'
import { 
  TrendingUp, 
  TrendingDown, 
  AlertTriangle, 
  CheckCircle2, 
  Trophy, 
  RefreshCcw,
  BarChart3,
  PieChart,
  ShoppingBag
} from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert"
import type { AdminDashboardState, AdminDashboardHandlers } from '@/backend/hooks/useAdminDashboard'

interface Props {
  state: AdminDashboardState
  handlers: AdminDashboardHandlers
}

// ===== Formatters =====
const formatCurrency = (val: number) => `£${val.toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
const formatTrend = (val: number) => `${val > 0 ? '+' : ''}${val.toFixed(1)}%`

export const AdminDashboardView = ({ state, handlers }: Props) => {
  const { isLoading, data, currentRange, rangeLabels, categoryLabels } = state
  const { handleRangeChange, handleRestockClick, fetchData } = handlers

  // Loading State
  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <section data-controller-name="Header Section" className="w-full bg-muted/30 border-b">
          <div className="container mx-auto px-8 py-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <Skeleton className="h-10 w-64 rounded-lg" />
              <Skeleton className="h-12 w-80 rounded-xl" />
            </div>
          </div>
        </section>
        <section data-controller-name="Loading Content" className="w-full">
          <div className="container mx-auto px-8 py-8 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => <Skeleton key={i} className="h-40 rounded-lg" />)}
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <Skeleton className="lg:col-span-2 h-80 rounded-lg" />
              <Skeleton className="h-80 rounded-lg" />
            </div>
          </div>
        </section>
      </div>
    )
  }

  // Error/Empty State
  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background p-8">
        <Card className="max-w-md w-full text-center p-8 shadow-lg border-2">
          <div className="flex justify-center mb-6">
            <div className="p-4 rounded-full bg-muted">
              <RefreshCcw className="w-12 h-12 text-muted-foreground" />
            </div>
          </div>
          <CardTitle className="text-2xl font-display mb-2">No Data Available</CardTitle>
          <p className="text-muted-foreground mb-6 font-body">
            We couldn't retrieve the reporting data for the selected range.
          </p>
          <Button onClick={fetchData} className="w-full h-12 rounded-xl text-lg font-semibold bg-primary text-primary-foreground hover:bg-primary/90">
            Retry Connection
          </Button>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background font-body">
      {/* Top Bar / Header Section */}
      <section data-controller-name="Dashboard Header" className="w-full bg-card border-b shadow-sm sticky top-0 z-10">
        <div className="container mx-auto px-8 py-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h1 className="text-3xl font-bold font-display tracking-tight text-foreground">Dashboard Overview</h1>
              <p className="text-muted-foreground mt-1">Monitor your food truck's performance in real-time.</p>
            </div>
            <Tabs value={currentRange} onValueChange={handleRangeChange} className="w-auto">
              <TabsList className="bg-muted p-1 h-14 rounded-xl border-2">
                <TabsTrigger 
                  value="TODAY" 
                  className="px-8 h-11 rounded-lg text-base font-semibold data-[state=active]:bg-card data-[state=active]:shadow-sm data-[state=active]:text-foreground"
                >
                  {rangeLabels.TODAY}
                </TabsTrigger>
                <TabsTrigger 
                  value="WEEK" 
                  className="px-8 h-11 rounded-lg text-base font-semibold data-[state=active]:bg-card data-[state=active]:shadow-sm data-[state=active]:text-foreground"
                >
                  {rangeLabels.WEEK}
                </TabsTrigger>
                <TabsTrigger 
                  value="MONTH" 
                  className="px-8 h-11 rounded-lg text-base font-semibold data-[state=active]:bg-card data-[state=active]:shadow-sm data-[state=active]:text-foreground"
                >
                  {rangeLabels.MONTH}
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </div>
      </section>

      <main className="container mx-auto px-8 py-8 space-y-8">
        
        {/* Row 1: Revenue Summary */}
        <section data-controller-name="Revenue Statistics" className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title: "Today's Revenue", value: data.revenue.today, trend: data.revenue.todayTrend, label: "previous day" },
            { title: "This Week", value: data.revenue.week, trend: data.revenue.weekTrend, label: "previous week" },
            { title: "This Month", value: data.revenue.month, trend: data.revenue.monthTrend, label: "previous month" }
          ].map((item, idx) => (
            <Card key={idx} className="border-2 shadow-md hover:shadow-lg transition-all overflow-hidden group">
              <CardContent className="p-6">
                <p className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-2">{item.title}</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-bold font-display text-foreground leading-none">
                    {formatCurrency(item.value)}
                  </span>
                </div>
                <div className={`mt-4 flex items-center gap-1.5 font-semibold text-sm ${item.trend >= 0 ? 'text-accent' : 'text-destructive'}`}>
                  {item.trend >= 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                  <span>{formatTrend(item.trend)}</span>
                  <span className="text-muted-foreground font-normal italic">vs {item.label}</span>
                </div>
              </CardContent>
              <div className={`h-1.5 w-full ${item.trend >= 0 ? 'bg-accent' : 'bg-destructive'}`} />
            </Card>
          ))}
        </section>

        {/* Row 2: Order Analytics */}
        <section data-controller-name="Order Analytics" className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Order Volume */}
          <Card className="lg:col-span-2 border-2 shadow-md">
            <CardHeader className="flex flex-row items-center justify-between pb-4 border-b">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-primary rounded-lg">
                  <BarChart3 className="w-5 h-5 text-primary-foreground" />
                </div>
                <CardTitle className="text-xl font-header">Order Volume (Last 7 Days)</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="pt-6">
              {data.orderVolume.length === 0 ? (
                <div className="h-64 flex flex-col items-center justify-center text-muted-foreground border-2 border-dashed rounded-xl">
                  <ShoppingBag className="w-10 h-10 mb-2 opacity-20" />
                  <p>No order volume data available.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {data.orderVolume.map((point) => (
                    <div key={point.label} className="space-y-1.5">
                      <div className="flex justify-between text-sm font-semibold">
                        <span>{point.label}</span>
                        <span>{point.value} orders</span>
                      </div>
                      <div className="h-4 bg-muted rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-primary transition-all duration-500" 
                          style={{ width: `${Math.min((point.value / Math.max(...data.orderVolume.map(p => p.value))) * 100, 100)}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Operational Status */}
          <Card className="border-2 shadow-md">
            <CardHeader className="flex flex-row items-center justify-between pb-4 border-b">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-secondary rounded-lg">
                  <PieChart className="w-5 h-5 text-secondary-foreground" />
                </div>
                <CardTitle className="text-xl font-header">Operational Status</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="pt-6 space-y-6">
              {[
                { label: "TODO", count: data.statusDistribution.todo, color: "bg-muted-foreground", text: "text-muted-foreground" },
                { label: "IN PROGRESS", count: data.statusDistribution.inProgress, color: "bg-primary", text: "text-primary-foreground" },
                { label: "DONE", count: data.statusDistribution.done, color: "bg-accent", text: "text-accent-foreground" },
                { label: "CANCELLED", count: data.statusDistribution.cancelled, color: "bg-destructive", text: "text-destructive-foreground" }
              ].map((status) => (
                <div key={status.label} className="flex items-center justify-between group">
                  <div className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full ${status.color.replace('text-', 'bg-')}`} />
                    <span className="font-bold text-sm tracking-wide">{status.label}</span>
                  </div>
                  <Badge variant="secondary" className="text-lg px-4 py-0.5 rounded-lg font-display bg-muted text-foreground border-2">
                    {status.count}
                  </Badge>
                </div>
              ))}
              <div className="pt-4 border-t">
                <div className="flex h-3 w-full rounded-full overflow-hidden bg-muted">
                  <div className="bg-muted-foreground" style={{ width: `${(data.statusDistribution.todo / (Object.values(data.statusDistribution).reduce((a, b) => a + b, 0) || 1)) * 100}%` }} />
                  <div className="bg-primary" style={{ width: `${(data.statusDistribution.inProgress / (Object.values(data.statusDistribution).reduce((a, b) => a + b, 0) || 1)) * 100}%` }} />
                  <div className="bg-accent" style={{ width: `${(data.statusDistribution.done / (Object.values(data.statusDistribution).reduce((a, b) => a + b, 0) || 1)) * 100}%` }} />
                  <div className="bg-destructive" style={{ width: `${(data.statusDistribution.cancelled / (Object.values(data.statusDistribution).reduce((a, b) => a + b, 0) || 1)) * 100}%` }} />
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Row 3: Operational Insights */}
        <section data-controller-name="Inventory Insights" className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Bestselling Toppings */}
          <Card className="border-2 shadow-md">
            <CardHeader className="flex flex-row items-center gap-2 border-b">
              <div className="p-2 bg-yellow-500/10 rounded-lg">
                <Trophy className="w-5 h-5 text-yellow-600" />
              </div>
              <CardTitle className="text-xl font-header">Bestselling Toppings</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              {data.topToppings.length === 0 ? (
                <div className="p-12 text-center text-muted-foreground italic font-body">
                  No toppings data available for this period.
                </div>
              ) : (
                <div className="divide-y divide-border">
                  {data.topToppings.map((topping) => (
                    <div key={topping.id} className="flex items-center justify-between p-4 hover:bg-muted/30 transition-colors">
                      <div className="flex items-center gap-4">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center font-display font-bold text-sm ${
                          topping.rank === 1 ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground border-2'
                        }`}>
                          {topping.rank}
                        </div>
                        <span className="font-semibold text-foreground truncate max-w-[200px]">{topping.name}</span>
                      </div>
                      <Badge variant="outline" className="font-bold border-2 px-3 py-1 rounded-md">
                        {topping.quantitySold} sold
                      </Badge>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Low Stock Alerts */}
          <Card className="border-2 shadow-md flex flex-col">
            <CardHeader className="flex flex-row items-center gap-2 border-b">
              <div className="p-2 bg-destructive rounded-lg">
                <AlertTriangle className="w-5 h-5 text-destructive-foreground" />
              </div>
              <CardTitle className="text-xl font-header">Action Required: Stock Alert</CardTitle>
            </CardHeader>
            <CardContent className="flex-1 p-0 overflow-auto max-h-[400px]">
              {data.lowStockAlerts.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center p-12 text-center">
                  <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mb-4">
                    <CheckCircle2 className="w-10 h-10 text-accent" />
                  </div>
                  <h3 className="text-lg font-bold font-display text-foreground">Perfect Balance!</h3>
                  <p className="text-muted-foreground font-body">All items are fully stocked.</p>
                </div>
              ) : (
                <div className="divide-y divide-border">
                  {data.lowStockAlerts.map((item) => (
                    <div key={item.id} className="flex items-center justify-between p-4 bg-destructive/5 hover:bg-destructive/10 transition-colors group">
                      <div className="flex items-center gap-3 overflow-hidden">
                        <AlertTriangle className="w-5 h-5 text-destructive shrink-0" />
                        <div className="flex flex-col min-w-0">
                          <span className="font-bold text-foreground truncate">{item.name}</span>
                          <span className="text-xs font-semibold text-muted-foreground uppercase">{categoryLabels[item.category]}</span>
                        </div>
                      </div>
                      <Button 
                        onClick={handleRestockClick} 
                        size="sm"
                        className="h-9 px-4 rounded-lg bg-secondary text-secondary-foreground hover:bg-secondary/90 shadow-sm"
                      >
                        Restock
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
            {data.lowStockAlerts.length > 0 && (
              <div className="p-4 border-t bg-muted/20">
                <Alert variant="destructive" className="border-2 bg-card">
                  <AlertTriangle className="h-4 w-4" />
                  <AlertTitle className="font-bold">Critical Level</AlertTitle>
                  <AlertDescription>
                    {data.lowStockAlerts.length} items require immediate attention to avoid service disruption.
                  </AlertDescription>
                </Alert>
              </div>
            )}
          </Card>
        </section>
      </main>
    </div>
  )
}
