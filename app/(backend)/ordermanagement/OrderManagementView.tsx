'use client'

import React from 'react';
import type { OrderManagementState, OrderManagementHandlers } from '@/backend/hooks/useOrderManagement';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  Search, 
  Calendar as CalendarIcon, 
  Clock, 
  User, 
  Receipt, 
  ChevronRight, 
  ChevronLeft,
  FilterX,
  CreditCard,
  CheckCircle2,
  AlertCircle
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Props {
  state: OrderManagementState;
  handlers: OrderManagementHandlers;
}

export const OrderManagementView = ({ state, handlers }: Props) => {
  // Helper for status badge styling
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'TODO': return 'bg-secondary text-secondary-foreground';
      case 'IN_PROGRESS': return 'bg-primary text-primary-foreground';
      case 'DONE': return 'bg-accent text-accent-foreground';
      case 'CANCELLED': return 'bg-destructive text-destructive-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <main className="min-h-screen bg-background font-body text-foreground">
      {/* SECTION: Header & Navigation */}
      <section className="w-full border-b bg-card shadow-sm" data-controller-name="Order Dashboard Navigation">
        <div className="container mx-auto px-8 py-4 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-primary p-2 rounded-lg shadow-sm">
              <Receipt className="w-6 h-6 text-primary-foreground" />
            </div>
            <h1 className="text-2xl font-display font-bold tracking-tight">Order Management</h1>
          </div>
          <nav className="flex items-center gap-3">
            <Button 
              variant="outline" 
              onClick={handlers.navigateToGeneralDashboard}
              className="rounded-md border-border hover:bg-muted font-header"
            >
              General Dashboard
            </Button>
            <Button 
              variant="default" 
              onClick={handlers.navigateToDashboardToday}
              className="rounded-md bg-primary text-primary-foreground hover:bg-primary font-header"
            >
              Today's Queue
            </Button>
          </nav>
        </div>
      </section>

      {/* SECTION: Advanced Filters */}
      <section className="w-full bg-muted/30 border-b" data-controller-name="Order Filters">
        <div className="container mx-auto px-8 py-6">
          <div className="flex flex-wrap items-end gap-6">
            {/* Status Tabs */}
            <div className="flex-shrink-0">
              <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2 block">
                Workflow Status
              </label>
              <Tabs 
                onValueChange={handlers.handleStatusTabChange} 
                value={state.routeParams.status || 'ALL'}
                className="w-auto"
              >
                <TabsList className="bg-muted p-1 h-11">
                  <TabsTrigger value="ALL" className="px-4 py-2 font-header">All Orders</TabsTrigger>
                  <TabsTrigger value="TODO" className="px-4 py-2 font-header">{state.STATUS_LABELS.TODO}</TabsTrigger>
                  <TabsTrigger value="IN_PROGRESS" className="px-4 py-2 font-header">{state.STATUS_LABELS.IN_PROGRESS}</TabsTrigger>
                  <TabsTrigger value="DONE" className="px-4 py-2 font-header">{state.STATUS_LABELS.DONE}</TabsTrigger>
                  <TabsTrigger value="CANCELLED" className="px-4 py-2 font-header">{state.STATUS_LABELS.CANCELLED}</TabsTrigger>
                </TabsList>
              </Tabs>
            </div>

            {/* Date Range */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground block">
                Order Date Range
              </label>
              <div className="flex items-center gap-2">
                <div className="relative">
                  <Input
                    type="date"
                    value={state.startDateInput}
                    onChange={(e) => handlers.setStartDateInput(e.target.value)}
                    className="w-40 h-11 px-4 bg-card border-border"
                  />
                </div>
                <span className="text-muted-foreground">to</span>
                <div className="relative">
                  <Input
                    type="date"
                    value={state.endDateInput}
                    onChange={(e) => handlers.setEndDateInput(e.target.value)}
                    className="w-40 h-11 px-4 bg-card border-border"
                  />
                </div>
                <Button 
                  onClick={handlers.handleDateRangeApply}
                  variant="outline"
                  className="h-11 px-6 border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  Apply
                </Button>
              </div>
            </div>

            {/* Customer Search */}
            <div className="flex-1 min-w-[300px] flex flex-col gap-2">
              <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground block">
                Find Customer
              </label>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Input
                    placeholder="Name or phone..."
                    value={state.customerKeyword}
                    onChange={(e) => handlers.handleCustomerKeywordChange(e.target.value)}
                    onCompositionStart={handlers.handleCompositionStart}
                    onCompositionEnd={(e) => handlers.handleCompositionEnd(e.currentTarget.value)}
                    className="w-full h-11 px-4 bg-card border-border"
                  />
                </div>
                {state.customerOptions.length > 0 && (
                  <div className="w-64">
                    <Select onValueChange={handlers.handleCustomerSelect}>
                      <SelectTrigger className="h-11 bg-card border-border rounded-md">
                        <SelectValue placeholder="Quick select..." />
                      </SelectTrigger>
                      <SelectContent className="rounded-md">
                        {state.customerOptions.map(opt => (
                          <SelectItem key={opt.id} value={opt.id} className="rounded-md">
                            {opt.name} - {opt.phone}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                )}
              </div>
            </div>

            {/* Clear Filters */}
            <Button 
              onClick={handlers.handleClearFilters} 
              variant="secondary"
              className="h-11 px-4 gap-2 bg-muted hover:bg-muted-foreground hover:text-white transition-all font-header"
            >
              <FilterX className="w-4 h-4" />
              Reset
            </Button>
          </div>
        </div>
      </section>

      {/* SECTION: Workspace */}
      <section className="w-full bg-background" data-controller-name="Order Processing Workspace">
        <div className="container mx-auto px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Master List: Order Roster */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              <div className="flex justify-between items-center mb-2">
                <h3 className="text-lg font-header font-bold text-foreground">
                  Order Queue <span className="text-sm font-normal text-muted-foreground">({state.total} Total)</span>
                </h3>
              </div>

              {state.isLoading ? (
                <div className="flex flex-col items-center justify-center py-20 bg-card rounded-lg border border-dashed border-border">
                  <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full mb-4" />
                  <p className="text-muted-foreground">Fetching orders...</p>
                </div>
              ) : state.orders.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-20 bg-card rounded-lg border border-dashed border-border text-center px-6">
                  <Search className="w-12 h-12 text-muted mb-4" />
                  <p className="text-foreground font-bold">No matches found</p>
                  <p className="text-sm text-muted-foreground mt-1">Try adjusting your filters or search keywords.</p>
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  {state.orders.map(order => (
                    <Card 
                      key={order.id}
                      onClick={() => handlers.setSelectedOrderId(order.id)}
                      className={cn(
                        "cursor-pointer transition-all border-l-4 hover:shadow-md",
                        state.selectedOrderId === order.id 
                          ? "border-primary border-l-primary bg-primary/5 shadow-sm" 
                          : "border-border border-l-transparent bg-card"
                      )}
                    >
                      <CardContent className="p-5">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <span className="text-sm font-display font-bold text-primary block mb-1">
                              #{order.orderNumber}
                            </span>
                            <h4 className="font-header font-bold flex items-center gap-2 truncate max-w-[200px]">
                              {order.customerName || 'Walk-in Guest'}
                            </h4>
                          </div>
                          <Badge className={cn("px-2 py-0.5 text-[10px] font-bold uppercase", getStatusColor(order.status))}>
                            {state.STATUS_LABELS[order.status]}
                          </Badge>
                        </div>

                        <div className="grid grid-cols-2 gap-y-2 mt-4 text-xs text-muted-foreground">
                          <div className="flex items-center gap-1.5">
                            <Clock className="w-3.5 h-3.5" />
                            {new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </div>
                          <div className="flex items-center gap-1.5 justify-end">
                            <CreditCard className="w-3.5 h-3.5" />
                            {state.PAYMENT_METHOD_LABELS[order.paymentMethod]}
                          </div>
                          <div className="col-span-2 flex items-center justify-between pt-2 border-t border-muted/50 mt-1">
                            <div className="flex gap-1 flex-wrap">
                              {order.customerSnapshot?.dietaryTags?.slice(0, 2).map((tag, i) => (
                                <span key={i} className="bg-accent/10 text-accent text-[9px] px-1.5 rounded-full font-bold">
                                  {tag}
                                </span>
                              ))}
                            </div>
                            <span className="text-sm font-display font-bold text-foreground">
                              £{order.totalPrice.toFixed(2)}
                            </span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                  
                  {/* Pagination */}
                  <div className="flex items-center justify-between pt-4">
                    <Button 
                      variant="ghost" 
                      disabled={state.page <= 1} 
                      onClick={() => handlers.setPage(p => p - 1)}
                      className="gap-2 h-10 px-4 rounded-md text-muted-foreground"
                    >
                      <ChevronLeft className="w-4 h-4" /> Previous
                    </Button>
                    <span className="text-sm font-header font-bold">Page {state.page}</span>
                    <Button 
                      variant="ghost" 
                      disabled={state.orders.length < 20} 
                      onClick={() => handlers.setPage(p => p + 1)}
                      className="gap-2 h-10 px-4 rounded-md text-muted-foreground"
                    >
                      Next <ChevronRight className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              )}
            </div>

            {/* Detail Panel: Order Ticket */}
            <div className="lg:col-span-7 sticky top-8">
              {state.selectedOrder ? (
                <Card className="border-2 shadow-lg overflow-hidden flex flex-col h-full max-h-[85vh]">
                  <CardHeader className="bg-primary px-8 py-6 flex flex-row justify-between items-center text-primary-foreground space-y-0">
                    <div>
                      <CardTitle className="font-display text-2xl font-bold">
                        Order #{state.selectedOrder.orderNumber}
                      </CardTitle>
                      <CardDescription className="text-primary-foreground/80 font-header">
                        Created {new Date(state.selectedOrder.createdAt).toLocaleString()}
                      </CardDescription>
                    </div>
                    <Badge className="bg-foreground text-background font-bold px-4 py-1 text-sm rounded-full">
                      {state.STATUS_LABELS[state.selectedOrder.status]}
                    </Badge>
                  </CardHeader>

                  <ScrollArea className="flex-1">
                    <CardContent className="p-8 space-y-8">
                      {/* Customer Info */}
                      {state.selectedOrder.customerSnapshot && (
                        <div className="bg-muted/50 rounded-lg p-5">
                          <div className="flex items-center gap-3 mb-4">
                            <div className="bg-white p-2 rounded-full shadow-sm">
                              <User className="w-5 h-5 text-secondary" />
                            </div>
                            <h4 className="font-header font-bold text-lg">Customer Snapshot</h4>
                          </div>
                          <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                              <p className="text-muted-foreground text-xs uppercase font-bold mb-1">Name</p>
                              <p className="font-header font-semibold">{state.selectedOrder.customerSnapshot?.name}</p>
                            </div>
                            <div>
                              <p className="text-muted-foreground text-xs uppercase font-bold mb-1">Phone</p>
                              <p className="font-header font-semibold">{state.selectedOrder.customerSnapshot?.phone}</p>
                            </div>
                            {state.selectedOrder.customerSnapshot?.dietaryNotesText && (
                              <div className="col-span-2 bg-destructive/5 p-3 rounded border border-destructive/10">
                                <p className="text-destructive text-xs uppercase font-bold mb-1 flex items-center gap-1">
                                  <AlertCircle className="w-3 h-3" /> Important Notes
                                </p>
                                <p className="text-foreground text-sm leading-relaxed">{state.selectedOrder.customerSnapshot?.dietaryNotesText}</p>
                              </div>
                            )}
                            <div className="col-span-2">
                              <p className="text-muted-foreground text-xs uppercase font-bold mb-2">Dietary Preferences</p>
                              <div className="flex flex-wrap gap-2">
                                {state.selectedOrder.customerSnapshot?.dietaryTags?.map((tag, i) => (
                                  <Badge key={i} variant="outline" className="bg-accent text-accent-foreground border-none font-bold">
                                    {tag}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          </div>
                          
                          <Separator className="my-4 bg-border/50" />
                          
                          <div className="flex justify-between items-center text-sm">
                            <span className="text-muted-foreground">Loyalty Points Earned</span>
                            <span className="font-display font-bold text-accent">+{state.selectedOrder.loyaltyPointsEarned}</span>
                          </div>
                          {state.selectedOrder.rewardApplied && (
                            <div className="flex justify-between items-center text-sm mt-1">
                              <span className="text-muted-foreground">Points Redeemed</span>
                              <span className="font-display font-bold text-destructive">-{state.selectedOrder.loyaltyPointsRedeemed}</span>
                            </div>
                          )}
                        </div>
                      )}

                      {/* Items List */}
                      <div>
                        <div className="flex justify-between items-center mb-4">
                          <h4 className="font-header font-bold text-lg">Build Snapshot</h4>
                          <span className="text-sm font-bold text-primary bg-primary/10 px-3 py-1 rounded-full">
                            {state.selectedOrder.buildTitle}
                          </span>
                        </div>
                        <div className="space-y-3">
                          {state.selectedOrder.items.map(item => (
                            <div key={item.id} className="flex justify-between items-center group">
                              <div className="flex items-center gap-3">
                                <span className="bg-muted text-foreground w-8 h-8 flex items-center justify-center rounded-md text-xs font-bold font-display">
                                  {item.quantity}x
                                </span>
                                <div>
                                  <p className="font-header font-semibold leading-tight">{item.itemName}</p>
                                  <p className="text-xs text-muted-foreground uppercase">{state.CATEGORY_LABELS[item.category]}</p>
                                </div>
                              </div>
                              <span className={cn(
                                "font-display font-bold",
                                item.isRewardFree ? "text-accent" : "text-foreground"
                              )}>
                                {item.isRewardFree ? 'FREE' : `£${item.lineTotalPrice.toFixed(2)}`}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <Separator className="border-dashed border-border/80" />

                      {/* Totals */}
                      <div className="space-y-3 pt-2">
                        <div className="flex justify-between text-muted-foreground">
                          <span>Subtotal</span>
                          <span className="font-semibold">£{state.selectedOrder.subtotalPrice.toFixed(2)}</span>
                        </div>
                        {state.selectedOrder.rewardDiscountPrice > 0 && (
                          <div className="flex justify-between text-accent font-bold">
                            <span>Reward Discount</span>
                            <span>-£{state.selectedOrder.rewardDiscountPrice.toFixed(2)}</span>
                          </div>
                        )}
                        <div className="flex justify-between items-center pt-2 text-xl">
                          <span className="font-header font-bold text-foreground">Total</span>
                          <span className="font-display font-bold text-foreground bg-primary/10 px-4 py-1 rounded-lg">
                            £{state.selectedOrder.totalPrice.toFixed(2)}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground pt-1">
                          <CreditCard className="w-4 h-4" />
                          <span>Paid via {state.PAYMENT_METHOD_LABELS[state.selectedOrder.paymentMethod]}</span>
                        </div>
                      </div>
                    </CardContent>
                  </ScrollArea>

                  {/* Actions Footer */}
                  <CardFooter className="p-8 border-t bg-muted/20 gap-4">
                    {state.selectedOrder.status === 'TODO' && (
                      <>
                        <Button 
                          onClick={() => handlers.handleAdvanceAction(state.selectedOrder!.id)}
                          className="flex-1 h-14 rounded-xl bg-primary text-primary-foreground hover:bg-primary text-lg font-display font-bold shadow-sm"
                        >
                          Start Order
                        </Button>
                        <Button 
                          variant="destructive" 
                          onClick={() => handlers.handleCancelAction(state.selectedOrder!.id)}
                          className="h-14 px-6 rounded-xl font-header font-bold"
                        >
                          Cancel
                        </Button>
                      </>
                    )}
                    {state.selectedOrder.status === 'IN_PROGRESS' && (
                      <>
                        <Button 
                          onClick={() => handlers.handleAdvanceAction(state.selectedOrder!.id)}
                          className="flex-1 h-14 rounded-xl bg-accent text-accent-foreground hover:bg-accent text-lg font-display font-bold shadow-sm gap-2"
                        >
                          <CheckCircle2 className="w-5 h-5" />
                          Mark as Done
                        </Button>
                        <Button 
                          variant="destructive" 
                          onClick={() => handlers.handleCancelAction(state.selectedOrder!.id)}
                          className="h-14 px-6 rounded-xl font-header font-bold"
                        >
                          Cancel
                        </Button>
                      </>
                    )}
                    {(state.selectedOrder.status === 'DONE' || state.selectedOrder.status === 'CANCELLED') && (
                      <div className="w-full text-center py-4 bg-white/50 border border-dashed rounded-lg">
                        <p className="text-muted-foreground font-header font-semibold flex items-center justify-center gap-2">
                          <AlertCircle className="w-4 h-4" />
                          No actions for {state.STATUS_LABELS[state.selectedOrder.status]} orders.
                        </p>
                      </div>
                    )}
                  </CardFooter>
                </Card>
              ) : (
                <div className="flex flex-col items-center justify-center h-[70vh] bg-card rounded-lg border-2 border-dashed border-border text-center px-12">
                  <div className="bg-muted p-6 rounded-full mb-6">
                    <Receipt className="w-12 h-12 text-muted-foreground/40" />
                  </div>
                  <h4 className="text-xl font-header font-bold text-foreground">No Order Selected</h4>
                  <p className="text-muted-foreground mt-2 leading-relaxed">
                    Choose an order from the list on the left to view full ticket details and progress the workflow.
                  </p>
                </div>
              )}
            </div>

          </div>
        </div>
      </section>
    </main>
  );
};
