'use client';

import React from 'react';
import type { OrderManagementState, OrderManagementHandlers } from '@/backend/hooks/useOrderManagement';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Search, Calendar as CalendarIcon, Clock, User, Receipt, ChevronRight, ChevronLeft, FilterX, CreditCard, CheckCircle2, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";
interface Props {
  state: OrderManagementState;
  handlers: OrderManagementHandlers;
}
export const OrderManagementView = ({
  state,
  handlers
}: Props) => {
  // Helper for status badge styling
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'TODO':
        return 'bg-secondary text-secondary-foreground';
      case 'IN_PROGRESS':
        return 'bg-primary text-primary-foreground';
      case 'DONE':
        return 'bg-accent text-accent-foreground';
      case 'CANCELLED':
        return 'bg-destructive text-destructive-foreground';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };
  return <main className="min-h-screen bg-background font-body text-foreground" data-api-unique-id="ordermanagementview-r221faba58c9f5528-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">
      {/* SECTION: Header & Navigation */}
      <section className="w-full border-b bg-card shadow-sm" data-controller-name="Order Dashboard Navigation" data-api-unique-id="ordermanagementview-ra4ec5363c76b2506-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">
        <div className="container mx-auto px-8 py-4 flex flex-col md:flex-row justify-between items-center gap-4" data-api-unique-id="ordermanagementview-r5af3e17da32781c9-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">
          <div className="flex items-center gap-3" data-api-unique-id="ordermanagementview-r95fe7845c4e8ccda-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">
            <div className="bg-primary p-2 rounded-lg shadow-sm" data-api-unique-id="ordermanagementview-r13aadce438918ed7-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">
              <Receipt className="w-6 h-6 text-primary-foreground" data-api-unique-id="ordermanagementview-r3d9219470021f3b1-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView" />
            </div>
            <h1 className="text-2xl font-display font-bold tracking-tight" data-api-unique-id="ordermanagementview-rba0c1f90822b5817-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">Order Management</h1>
          </div>
          <nav className="flex items-center gap-3" data-api-unique-id="ordermanagementview-r62903f21ea741028-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">
            <Button variant="outline" onClick={handlers.navigateToGeneralDashboard} className="rounded-md border-border hover:bg-muted font-header" data-api-unique-id="ordermanagementview-r54c611b96121f5c0-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">
              General Dashboard
            </Button>
            <Button variant="default" onClick={handlers.navigateToDashboardToday} className="rounded-md bg-primary text-primary-foreground hover:bg-primary font-header" data-api-unique-id="ordermanagementview-r6d1b14eac8b129d2-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">
              Today's Queue
            </Button>
          </nav>
        </div>
      </section>

      {/* SECTION: Advanced Filters */}
      <section className="w-full bg-muted/30 border-b" data-controller-name="Order Filters" data-api-unique-id="ordermanagementview-rc360ca3266ecbb51-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">
        <div className="container mx-auto px-8 py-6" data-api-unique-id="ordermanagementview-r878d7f4025dd3f3f-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">
          <div className="flex flex-wrap items-end gap-6" data-api-unique-id="ordermanagementview-r5b54e28ab2d7cec5-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">
            {/* Status Tabs */}
            <div className="flex-shrink-0" data-api-unique-id="ordermanagementview-rfc3da94f27dd0e04-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">
              <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2 block" data-api-unique-id="ordermanagementview-rca084fe65bf7694f-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">
                Workflow Status
              </label>
              <Tabs onValueChange={handlers.handleStatusTabChange} value={state.routeParams.status || 'ALL'} className="w-auto" data-api-unique-id="ordermanagementview-rf0799c295b3f4023-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">
                <TabsList className="bg-muted p-1 h-11" data-api-unique-id="ordermanagementview-r9ab8ca9a2524c6bd-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">
                  <TabsTrigger value="ALL" className="px-4 py-2 font-header" data-api-unique-id="ordermanagementview-rff245eb05c121a6e-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">All Orders</TabsTrigger>
                  <TabsTrigger value="TODO" className="px-4 py-2 font-header" data-api-unique-id="ordermanagementview-rc78571fd1d43fece-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">{state.STATUS_LABELS.TODO}</TabsTrigger>
                  <TabsTrigger value="IN_PROGRESS" className="px-4 py-2 font-header" data-api-unique-id="ordermanagementview-rc7970f9a11bec72f-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">{state.STATUS_LABELS.IN_PROGRESS}</TabsTrigger>
                  <TabsTrigger value="DONE" className="px-4 py-2 font-header" data-api-unique-id="ordermanagementview-rdf70c49c8d82073a-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">{state.STATUS_LABELS.DONE}</TabsTrigger>
                  <TabsTrigger value="CANCELLED" className="px-4 py-2 font-header" data-api-unique-id="ordermanagementview-r1362b2c6264b102e-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">{state.STATUS_LABELS.CANCELLED}</TabsTrigger>
                </TabsList>
              </Tabs>
            </div>

            {/* Date Range */}
            <div className="flex flex-col gap-2" data-api-unique-id="ordermanagementview-r26f7c5b7d30d17b4-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">
              <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground block" data-api-unique-id="ordermanagementview-r5fd7cfdf54ebf1e5-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">
                Order Date Range
              </label>
              <div className="flex items-center gap-2" data-api-unique-id="ordermanagementview-r87a7c767fc685290-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">
                <div className="relative" data-api-unique-id="ordermanagementview-rab98e6193fe4cf50-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">
                  <Input type="date" value={state.startDateInput} onChange={e => handlers.setStartDateInput(e.target.value)} className="w-40 h-11 px-4 bg-card border-border" data-api-unique-id="ordermanagementview-rc8e30289d52ea10e-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView" />
                </div>
                <span className="text-muted-foreground" data-api-unique-id="ordermanagementview-r3c6ef45480004c23-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">to</span>
                <div className="relative" data-api-unique-id="ordermanagementview-r52a75c044ba21690-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">
                  <Input type="date" value={state.endDateInput} onChange={e => handlers.setEndDateInput(e.target.value)} className="w-40 h-11 px-4 bg-card border-border" data-api-unique-id="ordermanagementview-r225a5589c01700d1-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView" />
                </div>
                <Button onClick={handlers.handleDateRangeApply} variant="outline" className="h-11 px-6 border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-colors" data-api-unique-id="ordermanagementview-rb3455d53583dd1e1-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">
                  Apply
                </Button>
              </div>
            </div>

            {/* Customer Search */}
            <div className="flex-1 min-w-[300px] flex flex-col gap-2" data-api-unique-id="ordermanagementview-rff828b0600031d26-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">
              <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground block" data-api-unique-id="ordermanagementview-rb2afbbdbeb1fe013-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">
                Find Customer
              </label>
              <div className="flex gap-2" data-api-unique-id="ordermanagementview-r079a2dced00e5cc5-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">
                <div className="relative flex-1" data-api-unique-id="ordermanagementview-rac8973924dd6fccd-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">
                  <Input placeholder="Name or phone..." value={state.customerKeyword} onChange={e => handlers.handleCustomerKeywordChange(e.target.value)} onCompositionStart={handlers.handleCompositionStart} onCompositionEnd={e => handlers.handleCompositionEnd(e.currentTarget.value)} className="w-full h-11 px-4 bg-card border-border" data-api-unique-id="ordermanagementview-r5fe08fd72372e11b-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView" />
                </div>
                {state.customerOptions.length > 0 && <div className="w-64" data-api-unique-id="ordermanagementview-r49518580efc2db40-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">
                    <Select onValueChange={handlers.handleCustomerSelect} data-api-unique-id="ordermanagementview-r070bc30358c6de00-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">
                      <SelectTrigger className="h-11 bg-card border-border rounded-md" data-api-unique-id="ordermanagementview-rcff9fae1ffc41dc3-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">
                        <SelectValue placeholder="Quick select..." data-api-unique-id="ordermanagementview-ra5abab425ee40bc4-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView" />
                      </SelectTrigger>
                      <SelectContent className="rounded-md" data-api-unique-id="ordermanagementview-r0d72b5ea19566425-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">
                        {state.customerOptions.map((opt, index) => <SelectItem key={opt.id} value={opt.id} className="rounded-md" data-api-unique-id="ordermanagementview-ra4bc352fdc9102a0-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView" data-api-in-loop="1">
                            {opt.name} - {opt.phone}
                          </SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>}
              </div>
            </div>

            {/* Clear Filters */}
            <Button onClick={handlers.handleClearFilters} variant="secondary" className="h-11 px-4 gap-2 bg-muted hover:bg-muted-foreground hover:text-white transition-all font-header" data-api-unique-id="ordermanagementview-r85f0ec6cc225bb81-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">
              <FilterX className="w-4 h-4" data-api-unique-id="ordermanagementview-rbafc4acb849ec42d-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView" />
              Reset
            </Button>
          </div>
        </div>
      </section>

      {/* SECTION: Workspace */}
      <section className="w-full bg-background" data-controller-name="Order Processing Workspace" data-api-unique-id="ordermanagementview-r2665773776e1bb57-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">
        <div className="container mx-auto px-8 py-8" data-api-unique-id="ordermanagementview-r10f79772878b3b57-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start" data-api-unique-id="ordermanagementview-r3c8cf84b237e06d1-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">
            
            {/* Master List: Order Roster */}
            <div className="lg:col-span-5 flex flex-col gap-4" data-api-unique-id="ordermanagementview-rd9f421cf7fb35f2b-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">
              <div className="flex justify-between items-center mb-2" data-api-unique-id="ordermanagementview-rcea20dded539616f-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">
                <h3 className="text-lg font-header font-bold text-foreground" data-api-unique-id="ordermanagementview-r4c02796af1c3e2b8-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">
                  Order Queue <span className="text-sm font-normal text-muted-foreground" data-api-unique-id="ordermanagementview-r02a2a568b2b8e339-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">({state.total} Total)</span>
                </h3>
              </div>

              {state.isLoading ? <div className="flex flex-col items-center justify-center py-20 bg-card rounded-lg border border-dashed border-border" data-api-unique-id="ordermanagementview-rce7c530bd8008036-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">
                  <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full mb-4" data-api-unique-id="ordermanagementview-r58281c960031cde6-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView" />
                  <p className="text-muted-foreground" data-api-unique-id="ordermanagementview-r666cddd6eb4d1fa3-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">Fetching orders...</p>
                </div> : state.orders.length === 0 ? <div className="flex flex-col items-center justify-center py-20 bg-card rounded-lg border border-dashed border-border text-center px-6" data-api-unique-id="ordermanagementview-r0a8a5f51a7482725-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">
                  <Search className="w-12 h-12 text-muted mb-4" data-api-unique-id="ordermanagementview-r0dbcbdeb68e5f06c-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView" />
                  <p className="text-foreground font-bold" data-api-unique-id="ordermanagementview-r9ac1f2d8c1796e44-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">No matches found</p>
                  <p className="text-sm text-muted-foreground mt-1" data-api-unique-id="ordermanagementview-reed78e119eba8b3e-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">Try adjusting your filters or search keywords.</p>
                </div> : <div className="flex flex-col gap-3" data-api-unique-id="ordermanagementview-r93cbfb4cb8baad8e-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">
                  {state.orders.map((order, index) => <Card key={order.id} onClick={() => handlers.setSelectedOrderId(order.id)} className={cn("cursor-pointer transition-all border-l-4 hover:shadow-md", state.selectedOrderId === order.id ? "border-primary border-l-primary bg-primary/5 shadow-sm" : "border-border border-l-transparent bg-card")} data-api-unique-id="ordermanagementview-r366072069312abf9-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView" data-api-in-loop="1">
                      <CardContent className="p-5" data-api-unique-id="ordermanagementview-r2db6ca560d45398b-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView" data-api-in-loop="1">
                        <div className="flex justify-between items-start mb-2" data-api-unique-id="ordermanagementview-r52b7f16de43d8b60-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView" data-api-in-loop="1">
                          <div data-api-unique-id="ordermanagementview-r8d5519498f95bdf3-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView" data-api-in-loop="1">
                            <span className="text-sm font-display font-bold text-primary block mb-1" data-api-unique-id="ordermanagementview-r09f419558fa1dcb6-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView" data-api-in-loop="1">
                              #{order.orderNumber}
                            </span>
                            <h4 className="font-header font-bold flex items-center gap-2 truncate max-w-[200px]" data-api-unique-id="ordermanagementview-r7c975b42369a3270-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView" data-api-in-loop="1">
                              {order.customerName || 'Walk-in Guest'}
                            </h4>
                          </div>
                          <Badge className={cn("px-2 py-0.5 text-[10px] font-bold uppercase", getStatusColor(order.status))} data-api-unique-id="ordermanagementview-r715f2be4e2ed5b60-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView" data-api-in-loop="1">
                            {state.STATUS_LABELS[order.status]}
                          </Badge>
                        </div>

                        <div className="grid grid-cols-2 gap-y-2 mt-4 text-xs text-muted-foreground" data-api-unique-id="ordermanagementview-re745de32118b8f5f-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView" data-api-in-loop="1">
                          <div className="flex items-center gap-1.5" data-api-unique-id="ordermanagementview-r94e36bf050f2d7ff-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView" data-api-in-loop="1">
                            <Clock className="w-3.5 h-3.5" data-api-unique-id="ordermanagementview-rb190b0d60c58c999-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView" data-api-in-loop="1" />
                            {new Date(order.createdAt).toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                          </div>
                          <div className="flex items-center gap-1.5 justify-end" data-api-unique-id="ordermanagementview-r32fc3ca535008a24-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView" data-api-in-loop="1">
                            <CreditCard className="w-3.5 h-3.5" data-api-unique-id="ordermanagementview-rf9f928e016799fd2-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView" data-api-in-loop="1" />
                            {state.PAYMENT_METHOD_LABELS[order.paymentMethod]}
                          </div>
                          <div className="col-span-2 flex items-center justify-between pt-2 border-t border-muted/50 mt-1" data-api-unique-id="ordermanagementview-r81eb7745b03f1a5e-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView" data-api-in-loop="1">
                            <div className="flex gap-1 flex-wrap" data-api-unique-id="ordermanagementview-ra4edce7592ea5e01-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView" data-api-in-loop="1">
                              {order.customerSnapshot?.dietaryTags?.slice(0, 2).map((tag, i) => <span key={i} className="bg-accent/10 text-accent text-[9px] px-1.5 rounded-full font-bold" data-api-unique-id="ordermanagementview-r9faeac6ec9fc83fe-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView" data-api-in-loop="1">
                                  {tag}
                                </span>)}
                            </div>
                            <span className="text-sm font-display font-bold text-foreground" data-api-unique-id="ordermanagementview-r486c3d06ce71e023-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView" data-api-in-loop="1">
                              £{order.totalPrice.toFixed(2)}
                            </span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>)}
                  
                  {/* Pagination */}
                  <div className="flex items-center justify-between pt-4" data-api-unique-id="ordermanagementview-r28752c4c2fbc372f-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">
                    <Button variant="ghost" disabled={state.page <= 1} onClick={() => handlers.setPage(p => p - 1)} className="gap-2 h-10 px-4 rounded-md text-muted-foreground" data-api-unique-id="ordermanagementview-r26de0daab61ac95c-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">
                      <ChevronLeft className="w-4 h-4" data-api-unique-id="ordermanagementview-r4f74c565e274797e-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView" /> Previous
                    </Button>
                    <span className="text-sm font-header font-bold" data-api-unique-id="ordermanagementview-r4e454abf6163f392-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">Page {state.page}</span>
                    <Button variant="ghost" disabled={state.orders.length < 20} onClick={() => handlers.setPage(p => p + 1)} className="gap-2 h-10 px-4 rounded-md text-muted-foreground" data-api-unique-id="ordermanagementview-r47f47ae58c0f1d2f-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">
                      Next <ChevronRight className="w-4 h-4" data-api-unique-id="ordermanagementview-r26fcbb48c0e03b89-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView" />
                    </Button>
                  </div>
                </div>}
            </div>

            {/* Detail Panel: Order Ticket */}
            <div className="lg:col-span-7 sticky top-8" data-api-unique-id="ordermanagementview-r4fb67781f2c1f4a6-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">
              {state.selectedOrder ? <Card className="border-2 shadow-lg overflow-hidden flex flex-col h-full max-h-[85vh]" data-api-unique-id="ordermanagementview-r196620a570d26222-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">
                  <CardHeader className="bg-primary px-8 py-6 flex flex-row justify-between items-center text-primary-foreground space-y-0" data-api-unique-id="ordermanagementview-rf682c194dbb30d66-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">
                    <div data-api-unique-id="ordermanagementview-r1df07cc93747c6d0-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">
                      <CardTitle className="font-display text-2xl font-bold" data-api-unique-id="ordermanagementview-rea4f4b9720964cc1-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">
                        Order #{state.selectedOrder.orderNumber}
                      </CardTitle>
                      <CardDescription className="text-primary-foreground/80 font-header" data-api-unique-id="ordermanagementview-r473b72257dafc6bc-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">
                        Created {new Date(state.selectedOrder.createdAt).toLocaleString()}
                      </CardDescription>
                    </div>
                    <Badge className="bg-foreground text-background font-bold px-4 py-1 text-sm rounded-full" data-api-unique-id="ordermanagementview-rbc8305d8d6b550a1-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">
                      {state.STATUS_LABELS[state.selectedOrder.status]}
                    </Badge>
                  </CardHeader>

                  <ScrollArea className="flex-1" data-api-unique-id="ordermanagementview-r40dbbf72a1ec18a6-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">
                    <CardContent className="p-8 space-y-8" data-api-unique-id="ordermanagementview-r214f7938038e100a-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">
                      {/* Customer Info */}
                      {state.selectedOrder.customerSnapshot && <div className="bg-muted/50 rounded-lg p-5" data-api-unique-id="ordermanagementview-r543a28dc114b7018-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">
                          <div className="flex items-center gap-3 mb-4" data-api-unique-id="ordermanagementview-r25c2fd9d844ce8f1-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">
                            <div className="bg-white p-2 rounded-full shadow-sm" data-api-unique-id="ordermanagementview-r3f67ed9eab7531d0-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">
                              <User className="w-5 h-5 text-secondary" data-api-unique-id="ordermanagementview-ra3bcf25cc4b9bcbf-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView" />
                            </div>
                            <h4 className="font-header font-bold text-lg" data-api-unique-id="ordermanagementview-rd7c90d9451cac624-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">Customer Snapshot</h4>
                          </div>
                          <div className="grid grid-cols-2 gap-4 text-sm" data-api-unique-id="ordermanagementview-rd976424ae12a08a8-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">
                            <div data-api-unique-id="ordermanagementview-r6b3f24645a9ad0ab-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">
                              <p className="text-muted-foreground text-xs uppercase font-bold mb-1" data-api-unique-id="ordermanagementview-r50ed2142e01acd66-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">Name</p>
                              <p className="font-header font-semibold" data-api-unique-id="ordermanagementview-r81e015549888ac89-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">{state.selectedOrder.customerSnapshot?.name}</p>
                            </div>
                            <div data-api-unique-id="ordermanagementview-r32467d08e47af668-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">
                              <p className="text-muted-foreground text-xs uppercase font-bold mb-1" data-api-unique-id="ordermanagementview-rde11a96af41965fa-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">Phone</p>
                              <p className="font-header font-semibold" data-api-unique-id="ordermanagementview-r17035754cbbf7bb9-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">{state.selectedOrder.customerSnapshot?.phone}</p>
                            </div>
                            {state.selectedOrder.customerSnapshot?.dietaryNotesText && <div className="col-span-2 bg-destructive/5 p-3 rounded border border-destructive/10" data-api-unique-id="ordermanagementview-r395ea15ddacb115c-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">
                                <p className="text-destructive text-xs uppercase font-bold mb-1 flex items-center gap-1" data-api-unique-id="ordermanagementview-rfe1fa76ff47a1d0b-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">
                                  <AlertCircle className="w-3 h-3" data-api-unique-id="ordermanagementview-red0c742f910622b1-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView" /> Important Notes
                                </p>
                                <p className="text-foreground text-sm leading-relaxed" data-api-unique-id="ordermanagementview-rabd39dbe5a64c4d6-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">{state.selectedOrder.customerSnapshot?.dietaryNotesText}</p>
                              </div>}
                            <div className="col-span-2" data-api-unique-id="ordermanagementview-r10c3bebd047492c2-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">
                              <p className="text-muted-foreground text-xs uppercase font-bold mb-2" data-api-unique-id="ordermanagementview-r71bf3db18363b8a2-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">Dietary Preferences</p>
                              <div className="flex flex-wrap gap-2" data-api-unique-id="ordermanagementview-r78148c969937d7af-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">
                                {state.selectedOrder.customerSnapshot?.dietaryTags?.map((tag, i) => <Badge key={i} variant="outline" className="bg-accent text-accent-foreground border-none font-bold" data-api-unique-id="ordermanagementview-r05fa93ad2fecf6ef-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">
                                    {tag}
                                  </Badge>)}
                              </div>
                            </div>
                          </div>
                          
                          <Separator className="my-4 bg-border/50" data-api-unique-id="ordermanagementview-r3215d24f4cd133d3-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView" />
                          
                          <div className="flex justify-between items-center text-sm" data-api-unique-id="ordermanagementview-r2c48eef82052e234-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">
                            <span className="text-muted-foreground" data-api-unique-id="ordermanagementview-r82fe94cdfda1e63e-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">Loyalty Points Earned</span>
                            <span className="font-display font-bold text-accent" data-api-unique-id="ordermanagementview-r08fc654904f2d489-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">+{state.selectedOrder.loyaltyPointsEarned}</span>
                          </div>
                          {state.selectedOrder.rewardApplied && <div className="flex justify-between items-center text-sm mt-1" data-api-unique-id="ordermanagementview-r4200c43f4cbedcf6-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">
                              <span className="text-muted-foreground" data-api-unique-id="ordermanagementview-r27d6f9cd17533545-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">Points Redeemed</span>
                              <span className="font-display font-bold text-destructive" data-api-unique-id="ordermanagementview-rd1aefaa76116752d-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">-{state.selectedOrder.loyaltyPointsRedeemed}</span>
                            </div>}
                        </div>}

                      {/* Items List */}
                      <div data-api-unique-id="ordermanagementview-refbf23ad20d83902-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">
                        <div className="flex justify-between items-center mb-4" data-api-unique-id="ordermanagementview-r45ca882e171d65fb-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">
                          <h4 className="font-header font-bold text-lg" data-api-unique-id="ordermanagementview-r8553dfb9524dcfad-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">Build Snapshot</h4>
                          <span className="text-sm font-bold text-primary bg-primary/10 px-3 py-1 rounded-full" data-api-unique-id="ordermanagementview-r882beb6ab92074dc-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">
                            {state.selectedOrder.buildTitle}
                          </span>
                        </div>
                        <div className="space-y-3" data-api-unique-id="ordermanagementview-rf389b9a6da4d09c7-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">
                          {state.selectedOrder.items.map((item, index) => <div key={item.id} className="flex justify-between items-center group" data-api-unique-id="ordermanagementview-rc03018fa1ed3465c-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView" data-api-in-loop="1">
                              <div className="flex items-center gap-3" data-api-unique-id="ordermanagementview-r9f36980d412893d2-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView" data-api-in-loop="1">
                                <span className="bg-muted text-foreground w-8 h-8 flex items-center justify-center rounded-md text-xs font-bold font-display" data-api-unique-id="ordermanagementview-r1c93ae4e1de678f1-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView" data-api-in-loop="1">
                                  {item.quantity}x
                                </span>
                                <div data-api-unique-id="ordermanagementview-r0470a451e98464ef-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView" data-api-in-loop="1">
                                  <p className="font-header font-semibold leading-tight" data-api-unique-id="ordermanagementview-ra702b1de9b5acc32-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView" data-api-in-loop="1">{item.itemName}</p>
                                  <p className="text-xs text-muted-foreground uppercase" data-api-unique-id="ordermanagementview-rc90f478b1dbe06fb-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView" data-api-in-loop="1">{state.CATEGORY_LABELS[item.category]}</p>
                                </div>
                              </div>
                              <span className={cn("font-display font-bold", item.isRewardFree ? "text-accent" : "text-foreground")} data-api-unique-id="ordermanagementview-refb011fb9a2d04fc-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView" data-api-in-loop="1">
                                {item.isRewardFree ? 'FREE' : `£${item.lineTotalPrice.toFixed(2)}`}
                              </span>
                            </div>)}
                        </div>
                      </div>

                      <Separator className="border-dashed border-border/80" data-api-unique-id="ordermanagementview-r8cd951866861f052-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView" />

                      {/* Totals */}
                      <div className="space-y-3 pt-2" data-api-unique-id="ordermanagementview-r449f7476228b4913-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">
                        <div className="flex justify-between text-muted-foreground" data-api-unique-id="ordermanagementview-r22b05e7941ed0a4a-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">
                          <span data-api-unique-id="ordermanagementview-r29793dd551074e1b-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">Subtotal</span>
                          <span className="font-semibold" data-api-unique-id="ordermanagementview-r61af7063a93e096b-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">£{state.selectedOrder.subtotalPrice.toFixed(2)}</span>
                        </div>
                        {state.selectedOrder.rewardDiscountPrice > 0 && <div className="flex justify-between text-accent font-bold" data-api-unique-id="ordermanagementview-r648a92bdab1e2f7b-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">
                            <span data-api-unique-id="ordermanagementview-r4cb0ed17c7a1e873-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">Reward Discount</span>
                            <span data-api-unique-id="ordermanagementview-rf3df5908db9087ef-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">-£{state.selectedOrder.rewardDiscountPrice.toFixed(2)}</span>
                          </div>}
                        <div className="flex justify-between items-center pt-2 text-xl" data-api-unique-id="ordermanagementview-rff8a19c493da105a-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">
                          <span className="font-header font-bold text-foreground" data-api-unique-id="ordermanagementview-rc63200c6f07e43f2-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">Total</span>
                          <span className="font-display font-bold text-foreground bg-primary/10 px-4 py-1 rounded-lg" data-api-unique-id="ordermanagementview-rb785927e3692a87f-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">
                            £{state.selectedOrder.totalPrice.toFixed(2)}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground pt-1" data-api-unique-id="ordermanagementview-r358be5bac39b0258-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">
                          <CreditCard className="w-4 h-4" data-api-unique-id="ordermanagementview-r0077cbe1c8c72182-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView" />
                          <span data-api-unique-id="ordermanagementview-rc0a4cba7a8ea5629-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">Paid via {state.PAYMENT_METHOD_LABELS[state.selectedOrder.paymentMethod]}</span>
                        </div>
                      </div>
                    </CardContent>
                  </ScrollArea>

                  {/* Actions Footer */}
                  <CardFooter className="p-8 border-t bg-muted/20 gap-4" data-api-unique-id="ordermanagementview-r61c9fe4ec0c38cb9-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">
                    {state.selectedOrder.status === 'TODO' && <>
                        <Button onClick={() => handlers.handleAdvanceAction(state.selectedOrder!.id)} className="flex-1 h-14 rounded-xl bg-primary text-primary-foreground hover:bg-primary text-lg font-display font-bold shadow-sm" data-api-unique-id="ordermanagementview-re6bff98de075643e-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">
                          Start Order
                        </Button>
                        <Button variant="destructive" onClick={() => handlers.handleCancelAction(state.selectedOrder!.id)} className="h-14 px-6 rounded-xl font-header font-bold" data-api-unique-id="ordermanagementview-re68ab9ec7e11cf20-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">
                          Cancel
                        </Button>
                      </>}
                    {state.selectedOrder.status === 'IN_PROGRESS' && <>
                        <Button onClick={() => handlers.handleAdvanceAction(state.selectedOrder!.id)} className="flex-1 h-14 rounded-xl bg-accent text-accent-foreground hover:bg-accent text-lg font-display font-bold shadow-sm gap-2" data-api-unique-id="ordermanagementview-r812c2430a4fd8f2f-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">
                          <CheckCircle2 className="w-5 h-5" data-api-unique-id="ordermanagementview-r505f444a8ba598df-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView" />
                          Mark as Done
                        </Button>
                        <Button variant="destructive" onClick={() => handlers.handleCancelAction(state.selectedOrder!.id)} className="h-14 px-6 rounded-xl font-header font-bold" data-api-unique-id="ordermanagementview-r68f33081416a9fce-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">
                          Cancel
                        </Button>
                      </>}
                    {(state.selectedOrder.status === 'DONE' || state.selectedOrder.status === 'CANCELLED') && <div className="w-full text-center py-4 bg-white/50 border border-dashed rounded-lg" data-api-unique-id="ordermanagementview-r1e8c0bf985a7f4b4-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">
                        <p className="text-muted-foreground font-header font-semibold flex items-center justify-center gap-2" data-api-unique-id="ordermanagementview-r7f652cc1a2c78d08-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">
                          <AlertCircle className="w-4 h-4" data-api-unique-id="ordermanagementview-r41f1004d259c50a3-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView" />
                          No actions for {state.STATUS_LABELS[state.selectedOrder.status]} orders.
                        </p>
                      </div>}
                  </CardFooter>
                </Card> : <div className="flex flex-col items-center justify-center h-[70vh] bg-card rounded-lg border-2 border-dashed border-border text-center px-12" data-api-unique-id="ordermanagementview-r0727306681bae983-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">
                  <div className="bg-muted p-6 rounded-full mb-6" data-api-unique-id="ordermanagementview-r98dc21017366464d-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">
                    <Receipt className="w-12 h-12 text-muted-foreground/40" data-api-unique-id="ordermanagementview-rd468956917d13b56-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView" />
                  </div>
                  <h4 className="text-xl font-header font-bold text-foreground" data-api-unique-id="ordermanagementview-r08fcb7ee71cbf7c3-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">No Order Selected</h4>
                  <p className="text-muted-foreground mt-2 leading-relaxed" data-api-unique-id="ordermanagementview-rf41d9ddb33e61c8a-s3587622839" data-api-unique-page-name="src/backend/components/OrderManagementView">
                    Choose an order from the list on the left to view full ticket details and progress the workflow.
                  </p>
                </div>}
            </div>

          </div>
        </div>
      </section>
    </main>;
};