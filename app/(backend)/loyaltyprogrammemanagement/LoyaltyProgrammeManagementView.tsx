'use client'

import React from 'react';
import type { 
  CustomerFilter, 
  CustomerRewardState, 
  AdjustmentType 
} from '@/backend/actions/LoyaltyProgrammeManagement';
import type { 
  LoyaltyProgrammeManagementState, 
  LoyaltyProgrammeManagementHandlers 
} from '@/backend/hooks/useLoyaltyProgrammeManagement';

import { 
  ChevronLeft, 
  Trophy, 
  Users, 
  Settings2, 
  PlusCircle, 
  MinusCircle, 
  Search, 
  Filter, 
  ChevronRight,
  Zap,
  CheckCircle2,
  Clock
} from 'lucide-react';

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { 
  Card, 
  CardHeader, 
  CardTitle, 
  CardContent, 
  CardFooter, 
  CardDescription 
} from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";

const FILTER_LABELS: Record<CustomerFilter, string> = {
  ALL: 'All Customers',
  REDEEMABLE: 'Redeemable Only',
};

const REWARD_STATE_LABELS: Record<CustomerRewardState, string> = {
  NOT_AVAILABLE: 'Earning',
  REDEEMABLE: 'Ready to Claim',
};

const ADJUSTMENT_TYPE_LABELS: Record<AdjustmentType, string> = {
  ADD: 'Add Points',
  DEDUCT: 'Deduct Points',
};

interface Props {
  state: LoyaltyProgrammeManagementState;
  handlers: LoyaltyProgrammeManagementHandlers;
}

export const LoyaltyProgrammeManagementView = ({ state, handlers }: Props) => {
  return (
    <div className="min-h-screen bg-background font-body text-foreground">
      {/* 1. Header Section */}
      <section 
        className="w-full border-b bg-card shadow-sm"
        data-controller-name="Loyalty Console Header"
      >
        <div className="container mx-auto px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" className="text-muted-foreground gap-2">
              <ChevronLeft className="w-4 h-4" />
              <span>Back to Dashboard</span>
            </Button>
            <div className="h-6 w-px bg-border" />
            <h1 className="font-display text-2xl font-bold tracking-tight flex items-center gap-2">
              <Trophy className="w-6 h-6 text-primary" />
              Loyalty Programme
            </h1>
          </div>

          <div className="flex items-center gap-3 bg-muted/50 px-4 py-2 rounded-xl">
            <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              System Status
            </span>
            <Badge 
              variant={state.programme?.is_active ? "default" : "secondary"}
              className={`rounded-full px-3 py-1 font-header ${
                state.programme?.is_active ? 'bg-accent text-accent-foreground' : 'bg-muted text-muted-foreground'
              }`}
            >
              {state.programmeLoading ? (
                <Clock className="w-3 h-3 animate-spin" />
              ) : state.programme?.is_active ? (
                <div className="flex items-center gap-1">
                  <Zap className="w-3 h-3 fill-current" />
                  <span>ACTIVE</span>
                </div>
              ) : (
                'INACTIVE'
              )}
            </Badge>
          </div>
        </div>
      </section>

      {/* 2. Content Workspace */}
      <section 
        className="w-full"
        data-controller-name="Programme Management Workspace"
      >
        <div className="container mx-auto px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Column: Rules Configuration */}
            <div className="lg:col-span-4 space-y-6">
              <Card className="border-none shadow-md overflow-hidden">
                <CardHeader className="bg-muted/30 border-b px-6 py-5">
                  <div className="flex items-center gap-2 mb-1">
                    <Settings2 className="w-5 h-5 text-secondary" />
                    <CardTitle className="font-header text-lg line-clamp-2">Programme Rules</CardTitle>
                  </div>
                  <CardDescription>Configure loyalty thresholds and points engine.</CardDescription>
                </CardHeader>
                <CardContent className="px-6 py-6">
                  {state.programmeLoading ? (
                    <div className="space-y-4">
                      <Skeleton className="h-10 w-full" />
                      <Skeleton className="h-10 w-full" />
                      <Skeleton className="h-24 w-full" />
                    </div>
                  ) : !state.programme ? (
                    <div className="py-12 text-center text-muted-foreground">
                      No programme configuration found.
                    </div>
                  ) : (
                    <form className="space-y-5" onSubmit={e => e.preventDefault()}>
                      <div className="space-y-2">
                        <Label htmlFor="rewardPointsCost" className="text-sm font-semibold">Points per Reward</Label>
                        <Input 
                          id="rewardPointsCost" 
                          type="number" 
                          className="h-11 border-muted focus:ring-primary"
                          value={state.programmeForm.rewardPointsCost} 
                          disabled={state.isSavingProgramme}
                          onChange={e => handlers.handleProgrammeFormChange('rewardPointsCost', e.target.value === '' ? '' : Number(e.target.value))} 
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="pointsPerCompletedOrder" className="text-sm font-semibold">Points per Order</Label>
                        <Input 
                          id="pointsPerCompletedOrder" 
                          type="number"
                          className="h-11 border-muted focus:ring-primary"
                          value={state.programmeForm.pointsPerCompletedOrder} 
                          disabled={state.isSavingProgramme}
                          onChange={e => handlers.handleProgrammeFormChange('pointsPerCompletedOrder', e.target.value === '' ? '' : Number(e.target.value))} 
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="rewardDescription" className="text-sm font-semibold">Reward Name</Label>
                        <Input 
                          id="rewardDescription" 
                          type="text" 
                          className="h-11 border-muted focus:ring-primary"
                          value={state.programmeForm.rewardDescription} 
                          disabled={state.isSavingProgramme}
                          onChange={e => handlers.handleProgrammeFormChange('rewardDescription', e.target.value)} 
                        />
                      </div>

                      <Separator className="my-6" />

                      <div className="rounded-xl border bg-muted/20 p-4 space-y-3">
                        <h4 className="text-xs font-bold uppercase text-muted-foreground tracking-widest">Active Redemption Logic</h4>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <p className="text-muted-foreground">Type</p>
                            <p className="font-semibold text-foreground">{state.programme.reward_meta?.type || 'Standard'}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Category</p>
                            <p className="font-semibold text-foreground">{state.programme.reward_meta?.applicableCategory || 'ANY'}</p>
                          </div>
                        </div>
                      </div>
                    </form>
                  )}
                </CardContent>
                <CardFooter className="bg-muted/10 px-6 py-4">
                  <Button 
                    className="w-full h-12 bg-primary hover:bg-primary text-primary-foreground font-bold rounded-xl shadow-sm transition-all hover:scale-[1.02]"
                    disabled={state.programmeLoading || !state.programme || state.isSavingProgramme} 
                    onClick={handlers.saveProgramme}
                  >
                    {state.isSavingProgramme ? 'Saving...' : 'Save Configuration'}
                  </Button>
                </CardFooter>
              </Card>
            </div>

            {/* Right Column: Workspace */}
            <div className="lg:col-span-8 flex flex-col gap-8">
              
              {/* Customer Table Card */}
              <Card className="border-none shadow-md flex-1">
                <CardHeader className="px-6 py-5 border-b">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                      <Users className="w-5 h-5 text-secondary" />
                      <CardTitle className="font-header text-lg">Customer Directory</CardTitle>
                    </div>
                    
                    <div className="flex flex-wrap items-center gap-3">
                      <div className="relative w-full md:w-64">
                        <Input 
                          placeholder="Search name or phone..." 
                          className="pl-4 h-10 border-muted rounded-lg"
                          value={state.searchInput}
                          onChange={handlers.handleSearchInputChange}
                          onCompositionStart={handlers.handleSearchCompositionStart}
                          onCompositionEnd={handlers.handleSearchCompositionEnd}
                        />
                      </div>
                      <Select value={state.customerFilter} onValueChange={handlers.handleFilterChange}>
                        <SelectTrigger className="w-[180px] h-10 border-muted rounded-lg bg-card">
                          <SelectValue placeholder="Filter View" />
                        </SelectTrigger>
                        <SelectContent className="rounded-md">
                          <SelectItem value="ALL" className="rounded-none">{FILTER_LABELS['ALL']}</SelectItem>
                          <SelectItem value="REDEEMABLE" className="rounded-none">{FILTER_LABELS['REDEEMABLE']}</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="relative min-h-[400px]">
                    {state.customersLoading ? (
                      <div className="p-6 space-y-4">
                        {[1, 2, 3, 4, 5].map(i => <Skeleton key={i} className="h-16 w-full rounded-lg" />)}
                      </div>
                    ) : state.customers.length === 0 ? (
                      <div className="flex flex-col items-center justify-center py-24 text-muted-foreground">
                        <Users className="w-12 h-12 opacity-20 mb-4" />
                        <p>No customers found matching your criteria.</p>
                      </div>
                    ) : (
                      <Table>
                        <TableHeader className="bg-muted/30">
                          <TableRow className="hover:bg-transparent border-b">
                            <TableHead className="font-bold py-4">Customer Details</TableHead>
                            <TableHead className="font-bold">Balance</TableHead>
                            <TableHead className="font-bold">Progress</TableHead>
                            <TableHead className="font-bold">Status</TableHead>
                            <TableHead className="font-bold text-right pr-6">Action</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {state.customers.map(c => {
                            const isSelected = state.selectedCustomer?.customer_id === c.customer_id;
                            return (
                              <TableRow 
                                key={c.customer_id} 
                                className={`group cursor-pointer transition-colors ${isSelected ? 'bg-primary/10 hover:bg-primary/15' : 'hover:bg-muted/50'}`}
                                onClick={() => handlers.handleSelectCustomer(c.customer_id)}
                              >
                                <TableCell className="py-4">
                                  <div className="font-bold text-foreground">{c.customer_name}</div>
                                  <div className="text-xs text-muted-foreground">{c.customer_phone}</div>
                                </TableCell>
                                <TableCell>
                                  <div className="font-display text-lg font-bold text-secondary">
                                    {c.loyalty_points.toLocaleString()}
                                  </div>
                                </TableCell>
                                <TableCell className="w-[180px]">
                                  <div className="space-y-1.5">
                                    <Progress value={c.reward_progress} className="h-2 bg-muted" />
                                    <div className="text-[10px] font-bold text-muted-foreground uppercase text-right">
                                      {c.reward_progress}% to next reward
                                    </div>
                                  </div>
                                </TableCell>
                                <TableCell>
                                  <Badge 
                                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold border-none ${
                                      c.reward_state === 'REDEEMABLE' 
                                      ? 'bg-accent text-accent-foreground' 
                                      : 'bg-muted text-muted-foreground'
                                    }`}
                                  >
                                    {REWARD_STATE_LABELS[c.reward_state]}
                                  </Badge>
                                </TableCell>
                                <TableCell className="text-right pr-6">
                                  <div className={`transition-opacity ${isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
                                    <CheckCircle2 className={`w-6 h-6 ml-auto ${isSelected ? 'text-accent' : 'text-muted'}`} />
                                  </div>
                                </TableCell>
                              </TableRow>
                            );
                          })}
                        </TableBody>
                      </Table>
                    )}
                  </div>
                </CardContent>
                {state.customerTotal > 0 && (
                  <CardFooter className="border-t px-6 py-4 flex items-center justify-between">
                    <p className="text-sm text-muted-foreground font-medium">
                      Showing <span className="text-foreground">{(state.customerPage - 1) * 10 + 1}</span> to <span className="text-foreground">{Math.min(state.customerPage * 10, state.customerTotal)}</span> of {state.customerTotal}
                    </p>
                    <div className="flex items-center gap-2">
                      <Button 
                        variant="outline" 
                        size="sm"
                        className="h-9 px-4 rounded-lg border-muted"
                        disabled={state.customerPage <= 1 || state.customersLoading} 
                        onClick={() => handlers.setPage(state.customerPage - 1)}
                      >
                        Previous
                      </Button>
                      <div className="flex items-center justify-center h-9 px-4 rounded-lg bg-muted text-sm font-bold">
                        {state.customerPage} / {state.totalPages}
                      </div>
                      <Button 
                        variant="outline" 
                        size="sm"
                        className="h-9 px-4 rounded-lg border-muted"
                        disabled={state.customerPage >= state.totalPages || state.customersLoading} 
                        onClick={() => handlers.setPage(state.customerPage + 1)}
                      >
                        Next
                      </Button>
                    </div>
                  </CardFooter>
                )}
              </Card>

              {/* Manual Adjustment Desk */}
              <Card className="border-none shadow-lg bg-card overflow-hidden ring-1 ring-primary/20">
                <CardHeader className="px-6 py-5 bg-secondary/5 border-b">
                  <div className="flex items-center gap-2">
                    <Zap className="w-5 h-5 text-primary fill-primary" />
                    <CardTitle className="font-header text-lg">Adjustment Desk</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="px-6 py-6">
                  {state.targetCustomerLoading ? (
                    <Skeleton className="h-32 w-full rounded-xl" />
                  ) : !state.selectedCustomer ? (
                    <div className="flex items-center justify-center py-10 border-2 border-dashed border-muted rounded-xl bg-muted/10 text-muted-foreground gap-3">
                      <Users className="w-5 h-5 opacity-50" />
                      <p className="font-medium">Select a customer from the grid above to begin adjustment.</p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-6">
                        <div className="bg-muted/30 p-4 rounded-xl space-y-2">
                          <Label className="text-xs uppercase font-bold text-muted-foreground tracking-widest">Active Customer</Label>
                          <div className="flex items-end justify-between">
                            <h3 className="text-xl font-header font-bold">{state.selectedCustomer.customer_name}</h3>
                            <div className="text-right">
                              <p className="text-[10px] font-bold text-muted-foreground uppercase">Current Balance</p>
                              <p className="text-2xl font-display font-bold text-secondary leading-none">
                                {state.selectedCustomer.loyalty_points}
                              </p>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <Label className="text-sm font-bold">Transaction Type</Label>
                          <RadioGroup 
                            className="grid grid-cols-2 gap-4"
                            value={state.adjustmentForm.type} 
                            onValueChange={(val: AdjustmentType) => handlers.handleAdjustmentFormChange('type', val)}
                          >
                            <Label 
                              htmlFor="adjust-add" 
                              className={`flex items-center gap-3 p-3 rounded-xl border-2 cursor-pointer transition-all ${state.adjustmentForm.type === 'ADD' ? 'border-primary bg-primary/5' : 'border-muted hover:border-primary/50'}`}
                            >
                              <RadioGroupItem value="ADD" id="adjust-add" className="sr-only" />
                              <PlusCircle className={`w-5 h-5 ${state.adjustmentForm.type === 'ADD' ? 'text-primary' : 'text-muted-foreground'}`} />
                              <span className="font-bold">{ADJUSTMENT_TYPE_LABELS['ADD']}</span>
                            </Label>
                            <Label 
                              htmlFor="adjust-deduct" 
                              className={`flex items-center gap-3 p-3 rounded-xl border-2 cursor-pointer transition-all ${state.adjustmentForm.type === 'DEDUCT' ? 'border-destructive bg-destructive/5' : 'border-muted hover:border-destructive/50'}`}
                            >
                              <RadioGroupItem value="DEDUCT" id="adjust-deduct" className="sr-only" />
                              <MinusCircle className={`w-5 h-5 ${state.adjustmentForm.type === 'DEDUCT' ? 'text-destructive' : 'text-muted-foreground'}`} />
                              <span className="font-bold">{ADJUSTMENT_TYPE_LABELS['DEDUCT']}</span>
                            </Label>
                          </RadioGroup>
                        </div>
                      </div>

                      <div className="space-y-5">
                        <div className="space-y-2">
                          <Label htmlFor="adjustmentAmount" className="text-sm font-bold">Adjustment Amount</Label>
                          <Input 
                            id="adjustmentAmount" 
                            type="number" 
                            min="1"
                            className="h-11 border-muted focus:ring-primary rounded-xl"
                            placeholder="Enter amount..."
                            value={state.adjustmentForm.amount}
                            disabled={state.isAdjusting}
                            onChange={e => handlers.handleAdjustmentFormChange('amount', e.target.value === '' ? '' : Number(e.target.value))}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="adjustmentReason" className="text-sm font-bold">Reason & Reference</Label>
                          <Input 
                            id="adjustmentReason" 
                            type="text" 
                            className="h-11 border-muted focus:ring-primary rounded-xl"
                            placeholder="e.g. Compensation for order lag"
                            value={state.adjustmentForm.reason}
                            disabled={state.isAdjusting}
                            onChange={e => handlers.handleAdjustmentFormChange('reason', e.target.value)}
                          />
                        </div>
                        <Button 
                          className={`w-full h-12 font-bold rounded-xl shadow-md transition-all ${
                            state.adjustmentForm.type === 'DEDUCT' 
                            ? 'bg-destructive hover:bg-destructive text-destructive-foreground' 
                            : 'bg-primary hover:bg-primary text-primary-foreground'
                          }`}
                          disabled={!state.selectedCustomer || state.isAdjusting || state.targetCustomerLoading} 
                          onClick={handlers.submitAdjustment}
                        >
                          {state.isAdjusting ? 'Processing Transaction...' : 'Confirm Points Adjustment'}
                        </Button>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
