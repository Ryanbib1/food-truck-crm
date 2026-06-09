'use client';

import React from 'react';
import type { CustomerFilter, CustomerRewardState, AdjustmentType } from '@/backend/actions/LoyaltyProgrammeManagement';
import type { LoyaltyProgrammeManagementState, LoyaltyProgrammeManagementHandlers } from '@/backend/hooks/useLoyaltyProgrammeManagement';
import { ChevronLeft, Trophy, Users, Settings2, PlusCircle, MinusCircle, Search, Filter, ChevronRight, Zap, CheckCircle2, Clock } from 'lucide-react';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardHeader, CardTitle, CardContent, CardFooter, CardDescription } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";
const FILTER_LABELS: Record<CustomerFilter, string> = {
  ALL: 'All Customers',
  REDEEMABLE: 'Redeemable Only'
};
const REWARD_STATE_LABELS: Record<CustomerRewardState, string> = {
  NOT_AVAILABLE: 'Earning',
  REDEEMABLE: 'Ready to Claim'
};
const ADJUSTMENT_TYPE_LABELS: Record<AdjustmentType, string> = {
  ADD: 'Add Points',
  DEDUCT: 'Deduct Points'
};
interface Props {
  state: LoyaltyProgrammeManagementState;
  handlers: LoyaltyProgrammeManagementHandlers;
}
export const LoyaltyProgrammeManagementView = ({
  state,
  handlers
}: Props) => {
  /* Extracted array: _items */
  const _items = [1, 2, 3, 4, 5];
  return <div className="min-h-screen bg-background font-body text-foreground" data-api-unique-id="loyaltyprogrammemanagementview-rb8502d3fbe08b2b5-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">
      {/* 1. Header Section */}
      <section className="w-full border-b bg-card shadow-sm" data-controller-name="Loyalty Console Header" data-api-unique-id="loyaltyprogrammemanagementview-r7a8fceb48bc905e6-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">
        <div className="container mx-auto px-8 py-4 flex items-center justify-between" data-api-unique-id="loyaltyprogrammemanagementview-r532ebe4f5d345a12-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">
          <div className="flex items-center gap-4" data-api-unique-id="loyaltyprogrammemanagementview-r0a2d5b83114e9e1d-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">
            <Button variant="ghost" size="sm" className="text-muted-foreground gap-2" data-api-unique-id="loyaltyprogrammemanagementview-rd1cab66229afd37a-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">
              <ChevronLeft className="w-4 h-4" data-api-unique-id="loyaltyprogrammemanagementview-rc2241d1cdd593cdc-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView" />
              <span data-api-unique-id="loyaltyprogrammemanagementview-r7f7504fe3540dcea-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">Back to Dashboard</span>
            </Button>
            <div className="h-6 w-px bg-border" data-api-unique-id="loyaltyprogrammemanagementview-r83efa85d31939021-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView" />
            <h1 className="font-display text-2xl font-bold tracking-tight flex items-center gap-2" data-api-unique-id="loyaltyprogrammemanagementview-r881ee8371e6a16a0-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">
              <Trophy className="w-6 h-6 text-primary" data-api-unique-id="loyaltyprogrammemanagementview-rdfc93312016d1af2-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView" />
              Loyalty Programme
            </h1>
          </div>

          <div className="flex items-center gap-3 bg-muted/50 px-4 py-2 rounded-xl" data-api-unique-id="loyaltyprogrammemanagementview-rd1eb3a212090fd06-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">
            <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground" data-api-unique-id="loyaltyprogrammemanagementview-r00a5bea98d9b4097-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">
              System Status
            </span>
            <Badge variant={state.programme?.is_active ? "default" : "secondary"} className={`rounded-full px-3 py-1 font-header ${state.programme?.is_active ? 'bg-accent text-accent-foreground' : 'bg-muted text-muted-foreground'}`} data-api-unique-id="loyaltyprogrammemanagementview-r0ef13c50285db1db-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">
              {state.programmeLoading ? <Clock className="w-3 h-3 animate-spin" data-api-unique-id="loyaltyprogrammemanagementview-r92f13f3fca41d376-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView" /> : state.programme?.is_active ? <div className="flex items-center gap-1" data-api-unique-id="loyaltyprogrammemanagementview-rea6b7462668fbbe5-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">
                  <Zap className="w-3 h-3 fill-current" data-api-unique-id="loyaltyprogrammemanagementview-r2a9b4bc79fc4bf73-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView" />
                  <span data-api-unique-id="loyaltyprogrammemanagementview-r812994450f174e75-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">ACTIVE</span>
                </div> : 'INACTIVE'}
            </Badge>
          </div>
        </div>
      </section>

      {/* 2. Content Workspace */}
      <section className="w-full" data-controller-name="Programme Management Workspace" data-api-unique-id="loyaltyprogrammemanagementview-r7e68be7754d0e4a7-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">
        <div className="container mx-auto px-8 py-8" data-api-unique-id="loyaltyprogrammemanagementview-r7ad41be6cbf782eb-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start" data-api-unique-id="loyaltyprogrammemanagementview-r704045de277d819e-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">
            
            {/* Left Column: Rules Configuration */}
            <div className="lg:col-span-4 space-y-6" data-api-unique-id="loyaltyprogrammemanagementview-r4b11604945481a50-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">
              <Card className="border-none shadow-md overflow-hidden" data-api-unique-id="loyaltyprogrammemanagementview-r75e98df630b27354-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">
                <CardHeader className="bg-muted/30 border-b px-6 py-5" data-api-unique-id="loyaltyprogrammemanagementview-ra11dd8e702932dbe-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">
                  <div className="flex items-center gap-2 mb-1" data-api-unique-id="loyaltyprogrammemanagementview-r1ce5fff4e22f9ac6-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">
                    <Settings2 className="w-5 h-5 text-secondary" data-api-unique-id="loyaltyprogrammemanagementview-r33bc58332c6036e2-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView" />
                    <CardTitle className="font-header text-lg line-clamp-2" data-api-unique-id="loyaltyprogrammemanagementview-r7e4820d505ea8924-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">Programme Rules</CardTitle>
                  </div>
                  <CardDescription data-api-unique-id="loyaltyprogrammemanagementview-r28214711d49adb7e-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">Configure loyalty thresholds and points engine.</CardDescription>
                </CardHeader>
                <CardContent className="px-6 py-6" data-api-unique-id="loyaltyprogrammemanagementview-rdc3c2af0b7445e5e-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">
                  {state.programmeLoading ? <div className="space-y-4" data-api-unique-id="loyaltyprogrammemanagementview-r8fc88f40d2c4973f-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">
                      <Skeleton className="h-10 w-full" data-api-unique-id="loyaltyprogrammemanagementview-r781e7ee28e38f4f8-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView" />
                      <Skeleton className="h-10 w-full" data-api-unique-id="loyaltyprogrammemanagementview-r943143c4d848ca61-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView" />
                      <Skeleton className="h-24 w-full" data-api-unique-id="loyaltyprogrammemanagementview-r9885ac3ae9d30aad-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView" />
                    </div> : !state.programme ? <div className="py-12 text-center text-muted-foreground" data-api-unique-id="loyaltyprogrammemanagementview-ra74a3edd3c640329-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">
                      No programme configuration found.
                    </div> : <form className="space-y-5" onSubmit={e => e.preventDefault()} data-api-unique-id="loyaltyprogrammemanagementview-r2e1c0d9f69204ec9-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">
                      <div className="space-y-2" data-api-unique-id="loyaltyprogrammemanagementview-r4ac557d71d02f3f2-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">
                        <Label htmlFor="rewardPointsCost" className="text-sm font-semibold" data-api-unique-id="loyaltyprogrammemanagementview-r0d0e2ba45cd7f905-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">Points per Reward</Label>
                        <Input id="rewardPointsCost" type="number" className="h-11 border-muted focus:ring-primary" value={state.programmeForm.rewardPointsCost} disabled={state.isSavingProgramme} onChange={e => handlers.handleProgrammeFormChange('rewardPointsCost', e.target.value === '' ? '' : Number(e.target.value))} data-api-unique-id="loyaltyprogrammemanagementview-r75c3fcffc3dd1664-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView" />
                      </div>
                      <div className="space-y-2" data-api-unique-id="loyaltyprogrammemanagementview-rc4ad365e657375c0-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">
                        <Label htmlFor="pointsPerCompletedOrder" className="text-sm font-semibold" data-api-unique-id="loyaltyprogrammemanagementview-r4814654fb31a91c7-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">Points per Order</Label>
                        <Input id="pointsPerCompletedOrder" type="number" className="h-11 border-muted focus:ring-primary" value={state.programmeForm.pointsPerCompletedOrder} disabled={state.isSavingProgramme} onChange={e => handlers.handleProgrammeFormChange('pointsPerCompletedOrder', e.target.value === '' ? '' : Number(e.target.value))} data-api-unique-id="loyaltyprogrammemanagementview-r5303e0a298efd88a-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView" />
                      </div>
                      <div className="space-y-2" data-api-unique-id="loyaltyprogrammemanagementview-r617272ed2ce35f7b-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">
                        <Label htmlFor="rewardDescription" className="text-sm font-semibold" data-api-unique-id="loyaltyprogrammemanagementview-rb3c775af72fa1411-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">Reward Name</Label>
                        <Input id="rewardDescription" type="text" className="h-11 border-muted focus:ring-primary" value={state.programmeForm.rewardDescription} disabled={state.isSavingProgramme} onChange={e => handlers.handleProgrammeFormChange('rewardDescription', e.target.value)} data-api-unique-id="loyaltyprogrammemanagementview-r31b600eea51a0b69-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView" />
                      </div>

                      <Separator className="my-6" data-api-unique-id="loyaltyprogrammemanagementview-r9f894043779b9ea4-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView" />

                      <div className="rounded-xl border bg-muted/20 p-4 space-y-3" data-api-unique-id="loyaltyprogrammemanagementview-r276c192c9f28adc9-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">
                        <h4 className="text-xs font-bold uppercase text-muted-foreground tracking-widest" data-api-unique-id="loyaltyprogrammemanagementview-ra47f5b4dea9349a5-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">Active Redemption Logic</h4>
                        <div className="grid grid-cols-2 gap-4 text-sm" data-api-unique-id="loyaltyprogrammemanagementview-rde515f492ecb147a-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">
                          <div data-api-unique-id="loyaltyprogrammemanagementview-rc6aad0e34101506d-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">
                            <p className="text-muted-foreground" data-api-unique-id="loyaltyprogrammemanagementview-r24a37502270b58d7-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">Type</p>
                            <p className="font-semibold text-foreground" data-api-unique-id="loyaltyprogrammemanagementview-r942c4516eccbfa5b-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">{state.programme.reward_meta?.type || 'Standard'}</p>
                          </div>
                          <div data-api-unique-id="loyaltyprogrammemanagementview-rc393e9179f5a00b5-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">
                            <p className="text-muted-foreground" data-api-unique-id="loyaltyprogrammemanagementview-r6b7221c1aba0fc50-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">Category</p>
                            <p className="font-semibold text-foreground" data-api-unique-id="loyaltyprogrammemanagementview-r53cd074b2f0c9204-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">{state.programme.reward_meta?.applicableCategory || 'ANY'}</p>
                          </div>
                        </div>
                      </div>
                    </form>}
                </CardContent>
                <CardFooter className="bg-muted/10 px-6 py-4" data-api-unique-id="loyaltyprogrammemanagementview-r952ad32aa4909302-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">
                  <Button className="w-full h-12 bg-primary hover:bg-primary text-primary-foreground font-bold rounded-xl shadow-sm transition-all hover:scale-[1.02]" disabled={state.programmeLoading || !state.programme || state.isSavingProgramme} onClick={handlers.saveProgramme} data-api-unique-id="loyaltyprogrammemanagementview-r0e155f0160785cab-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">
                    {state.isSavingProgramme ? 'Saving...' : 'Save Configuration'}
                  </Button>
                </CardFooter>
              </Card>
            </div>

            {/* Right Column: Workspace */}
            <div className="lg:col-span-8 flex flex-col gap-8" data-api-unique-id="loyaltyprogrammemanagementview-r6bf2eb842313bc15-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">
              
              {/* Customer Table Card */}
              <Card className="border-none shadow-md flex-1" data-api-unique-id="loyaltyprogrammemanagementview-rd46bb5c70ae14dc9-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">
                <CardHeader className="px-6 py-5 border-b" data-api-unique-id="loyaltyprogrammemanagementview-r8f03b9e8d646a0c2-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4" data-api-unique-id="loyaltyprogrammemanagementview-r9d128346028240cc-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">
                    <div className="flex items-center gap-2" data-api-unique-id="loyaltyprogrammemanagementview-rc13c7ea726328616-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">
                      <Users className="w-5 h-5 text-secondary" data-api-unique-id="loyaltyprogrammemanagementview-r311a08c6c5f4dce0-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView" />
                      <CardTitle className="font-header text-lg" data-api-unique-id="loyaltyprogrammemanagementview-r53a865a53804a40c-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">Customer Directory</CardTitle>
                    </div>
                    
                    <div className="flex flex-wrap items-center gap-3" data-api-unique-id="loyaltyprogrammemanagementview-r306a1a9b0939b943-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">
                      <div className="relative w-full md:w-64" data-api-unique-id="loyaltyprogrammemanagementview-r7d05e7853cd497bd-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">
                        <Input placeholder="Search name or phone..." className="pl-4 h-10 border-muted rounded-lg" value={state.searchInput} onChange={handlers.handleSearchInputChange} onCompositionStart={handlers.handleSearchCompositionStart} onCompositionEnd={handlers.handleSearchCompositionEnd} data-api-unique-id="loyaltyprogrammemanagementview-r8db8e8f2f6b9305f-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView" />
                      </div>
                      <Select value={state.customerFilter} onValueChange={handlers.handleFilterChange} data-api-unique-id="loyaltyprogrammemanagementview-r4d8d9ee31a415f50-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">
                        <SelectTrigger className="w-[180px] h-10 border-muted rounded-lg bg-card" data-api-unique-id="loyaltyprogrammemanagementview-rc32eda798f45e410-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">
                          <SelectValue placeholder="Filter View" data-api-unique-id="loyaltyprogrammemanagementview-r15f80dadd566cffa-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView" />
                        </SelectTrigger>
                        <SelectContent className="rounded-md" data-api-unique-id="loyaltyprogrammemanagementview-rcf917677cde82891-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">
                          <SelectItem value="ALL" className="rounded-none" data-api-unique-id="loyaltyprogrammemanagementview-rd1cb6c05ea47a31c-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">{FILTER_LABELS['ALL']}</SelectItem>
                          <SelectItem value="REDEEMABLE" className="rounded-none" data-api-unique-id="loyaltyprogrammemanagementview-r0b7cad12775311fc-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">{FILTER_LABELS['REDEEMABLE']}</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-0" data-api-unique-id="loyaltyprogrammemanagementview-r10a65e1ce93ca72e-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">
                  <div className="relative min-h-[400px]" data-api-unique-id="loyaltyprogrammemanagementview-r12b7600b59b3e11d-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">
                    {state.customersLoading ? <div className="p-6 space-y-4" data-api-unique-id="loyaltyprogrammemanagementview-rc8b8a8677cced274-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">
                        {_items.map((i, index) => <Skeleton key={i} className="h-16 w-full rounded-lg" data-api-unique-id="loyaltyprogrammemanagementview-rb0d20a6444e37b32-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView" data-api-in-loop="1" />)}
                      </div> : state.customers.length === 0 ? <div className="flex flex-col items-center justify-center py-24 text-muted-foreground" data-api-unique-id="loyaltyprogrammemanagementview-r48776b0627e48df9-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">
                        <Users className="w-12 h-12 opacity-20 mb-4" data-api-unique-id="loyaltyprogrammemanagementview-r27fbc0d88625c8db-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView" />
                        <p data-api-unique-id="loyaltyprogrammemanagementview-r2c82f43a1575c2cb-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">No customers found matching your criteria.</p>
                      </div> : <Table data-api-unique-id="loyaltyprogrammemanagementview-rc608908fee4c85ab-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">
                        <TableHeader className="bg-muted/30" data-api-unique-id="loyaltyprogrammemanagementview-r2f920d3fd2c832e8-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">
                          <TableRow className="hover:bg-transparent border-b" data-api-unique-id="loyaltyprogrammemanagementview-r0d7a5990165184d7-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">
                            <TableHead className="font-bold py-4" data-api-unique-id="loyaltyprogrammemanagementview-re1251bc035bf5b6f-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">Customer Details</TableHead>
                            <TableHead className="font-bold" data-api-unique-id="loyaltyprogrammemanagementview-radaae71f546cb5f7-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">Balance</TableHead>
                            <TableHead className="font-bold" data-api-unique-id="loyaltyprogrammemanagementview-r83cafcbb87060fa1-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">Progress</TableHead>
                            <TableHead className="font-bold" data-api-unique-id="loyaltyprogrammemanagementview-r6ff59c1ff34b9c25-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">Status</TableHead>
                            <TableHead className="font-bold text-right pr-6" data-api-unique-id="loyaltyprogrammemanagementview-racd95765d99a500c-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">Action</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody data-api-unique-id="loyaltyprogrammemanagementview-rb1905efcac3c15b5-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">
                          {state.customers.map((c, index) => {
                        const isSelected = state.selectedCustomer?.customer_id === c.customer_id;
                        return <TableRow key={c.customer_id} className={`group cursor-pointer transition-colors ${isSelected ? 'bg-primary/10 hover:bg-primary/15' : 'hover:bg-muted/50'}`} onClick={() => handlers.handleSelectCustomer(c.customer_id)} data-api-unique-id="loyaltyprogrammemanagementview-r0bfdf2de0c3d1007-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView" data-api-in-loop="1">
                                <TableCell className="py-4" data-api-unique-id="loyaltyprogrammemanagementview-r772cdc58b7cab8e9-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView" data-api-in-loop="1">
                                  <div className="font-bold text-foreground" data-api-unique-id="loyaltyprogrammemanagementview-r03eb91e88f05e0ce-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView" data-api-in-loop="1">{c.customer_name}</div>
                                  <div className="text-xs text-muted-foreground" data-api-unique-id="loyaltyprogrammemanagementview-r2f330303564dcc88-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView" data-api-in-loop="1">{c.customer_phone}</div>
                                </TableCell>
                                <TableCell data-api-unique-id="loyaltyprogrammemanagementview-rf828a61c2b861c93-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView" data-api-in-loop="1">
                                  <div className="font-display text-lg font-bold text-secondary" data-api-unique-id="loyaltyprogrammemanagementview-r00168987049c0af4-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView" data-api-in-loop="1">
                                    {c.loyalty_points.toLocaleString()}
                                  </div>
                                </TableCell>
                                <TableCell className="w-[180px]" data-api-unique-id="loyaltyprogrammemanagementview-r4072e01e1e8f0211-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView" data-api-in-loop="1">
                                  <div className="space-y-1.5" data-api-unique-id="loyaltyprogrammemanagementview-r69d9bacb3af02a6d-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView" data-api-in-loop="1">
                                    <Progress value={c.reward_progress} className="h-2 bg-muted" data-api-unique-id="loyaltyprogrammemanagementview-r4686f2250e48ef32-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView" data-api-in-loop="1" />
                                    <div className="text-[10px] font-bold text-muted-foreground uppercase text-right" data-api-unique-id="loyaltyprogrammemanagementview-r5182155ff0f0667d-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView" data-api-in-loop="1">
                                      {c.reward_progress}% to next reward
                                    </div>
                                  </div>
                                </TableCell>
                                <TableCell data-api-unique-id="loyaltyprogrammemanagementview-r746a370810bb8041-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView" data-api-in-loop="1">
                                  <Badge className={`rounded-full px-2 py-0.5 text-[10px] font-bold border-none ${c.reward_state === 'REDEEMABLE' ? 'bg-accent text-accent-foreground' : 'bg-muted text-muted-foreground'}`} data-api-unique-id="loyaltyprogrammemanagementview-r0d95cc66f7de67f2-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView" data-api-in-loop="1">
                                    {REWARD_STATE_LABELS[c.reward_state]}
                                  </Badge>
                                </TableCell>
                                <TableCell className="text-right pr-6" data-api-unique-id="loyaltyprogrammemanagementview-r9a0f82077dedbd8a-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView" data-api-in-loop="1">
                                  <div className={`transition-opacity ${isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`} data-api-unique-id="loyaltyprogrammemanagementview-rd73b57fccd005825-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView" data-api-in-loop="1">
                                    <CheckCircle2 className={`w-6 h-6 ml-auto ${isSelected ? 'text-accent' : 'text-muted'}`} data-api-unique-id="loyaltyprogrammemanagementview-rf12cd01fce4c277f-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView" data-api-in-loop="1" />
                                  </div>
                                </TableCell>
                              </TableRow>;
                      })}
                        </TableBody>
                      </Table>}
                  </div>
                </CardContent>
                {state.customerTotal > 0 && <CardFooter className="border-t px-6 py-4 flex items-center justify-between" data-api-unique-id="loyaltyprogrammemanagementview-r54a0e9c996f8323c-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">
                    <p className="text-sm text-muted-foreground font-medium" data-api-unique-id="loyaltyprogrammemanagementview-rcc5393ca29860ecd-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">
                      Showing <span className="text-foreground" data-api-unique-id="loyaltyprogrammemanagementview-rfd54ac680ae8e2c2-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">{(state.customerPage - 1) * 10 + 1}</span> to <span className="text-foreground" data-api-unique-id="loyaltyprogrammemanagementview-r03eaa83009630c66-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">{Math.min(state.customerPage * 10, state.customerTotal)}</span> of {state.customerTotal}
                    </p>
                    <div className="flex items-center gap-2" data-api-unique-id="loyaltyprogrammemanagementview-rd58f2e016b6882f7-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">
                      <Button variant="outline" size="sm" className="h-9 px-4 rounded-lg border-muted" disabled={state.customerPage <= 1 || state.customersLoading} onClick={() => handlers.setPage(state.customerPage - 1)} data-api-unique-id="loyaltyprogrammemanagementview-rb3f2e1170cd95dd7-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">
                        Previous
                      </Button>
                      <div className="flex items-center justify-center h-9 px-4 rounded-lg bg-muted text-sm font-bold" data-api-unique-id="loyaltyprogrammemanagementview-r8c14e681cf5ac9fe-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">
                        {state.customerPage} / {state.totalPages}
                      </div>
                      <Button variant="outline" size="sm" className="h-9 px-4 rounded-lg border-muted" disabled={state.customerPage >= state.totalPages || state.customersLoading} onClick={() => handlers.setPage(state.customerPage + 1)} data-api-unique-id="loyaltyprogrammemanagementview-rfb8be75962207ad8-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">
                        Next
                      </Button>
                    </div>
                  </CardFooter>}
              </Card>

              {/* Manual Adjustment Desk */}
              <Card className="border-none shadow-lg bg-card overflow-hidden ring-1 ring-primary/20" data-api-unique-id="loyaltyprogrammemanagementview-r4632357f4eceed1c-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">
                <CardHeader className="px-6 py-5 bg-secondary/5 border-b" data-api-unique-id="loyaltyprogrammemanagementview-r334e4d2d4d7a6a36-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">
                  <div className="flex items-center gap-2" data-api-unique-id="loyaltyprogrammemanagementview-r6774e551e63abb11-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">
                    <Zap className="w-5 h-5 text-primary fill-primary" data-api-unique-id="loyaltyprogrammemanagementview-rdf08cec1b0fe004c-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView" />
                    <CardTitle className="font-header text-lg" data-api-unique-id="loyaltyprogrammemanagementview-r12f2ed18573c9764-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">Adjustment Desk</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="px-6 py-6" data-api-unique-id="loyaltyprogrammemanagementview-r6a9555ee96fe1ae5-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">
                  {state.targetCustomerLoading ? <Skeleton className="h-32 w-full rounded-xl" data-api-unique-id="loyaltyprogrammemanagementview-r8fc1510e5e20f2d0-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView" /> : !state.selectedCustomer ? <div className="flex items-center justify-center py-10 border-2 border-dashed border-muted rounded-xl bg-muted/10 text-muted-foreground gap-3" data-api-unique-id="loyaltyprogrammemanagementview-r6427dc27ea789d6b-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">
                      <Users className="w-5 h-5 opacity-50" data-api-unique-id="loyaltyprogrammemanagementview-r80404424237f8e2a-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView" />
                      <p className="font-medium" data-api-unique-id="loyaltyprogrammemanagementview-r910c357fb9fbfbb8-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">Select a customer from the grid above to begin adjustment.</p>
                    </div> : <div className="grid grid-cols-1 md:grid-cols-2 gap-8" data-api-unique-id="loyaltyprogrammemanagementview-ra2f9d9d358fa5d45-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">
                      <div className="space-y-6" data-api-unique-id="loyaltyprogrammemanagementview-r8b48083de3354b41-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">
                        <div className="bg-muted/30 p-4 rounded-xl space-y-2" data-api-unique-id="loyaltyprogrammemanagementview-ra9429684d44d1044-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">
                          <Label className="text-xs uppercase font-bold text-muted-foreground tracking-widest" data-api-unique-id="loyaltyprogrammemanagementview-r428590f2d1fb5d07-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">Active Customer</Label>
                          <div className="flex items-end justify-between" data-api-unique-id="loyaltyprogrammemanagementview-r4ffe35e6afe7a03b-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">
                            <h3 className="text-xl font-header font-bold" data-api-unique-id="loyaltyprogrammemanagementview-rf424721bd7141dd5-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">{state.selectedCustomer.customer_name}</h3>
                            <div className="text-right" data-api-unique-id="loyaltyprogrammemanagementview-r078dbd32b6583f1f-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">
                              <p className="text-[10px] font-bold text-muted-foreground uppercase" data-api-unique-id="loyaltyprogrammemanagementview-ra58932726f2566ac-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">Current Balance</p>
                              <p className="text-2xl font-display font-bold text-secondary leading-none" data-api-unique-id="loyaltyprogrammemanagementview-re27be641a23f193b-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">
                                {state.selectedCustomer.loyalty_points}
                              </p>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-3" data-api-unique-id="loyaltyprogrammemanagementview-r855f14a6f27747a5-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">
                          <Label className="text-sm font-bold" data-api-unique-id="loyaltyprogrammemanagementview-r42c56054bdc112aa-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">Transaction Type</Label>
                          <RadioGroup className="grid grid-cols-2 gap-4" value={state.adjustmentForm.type} onValueChange={(val: AdjustmentType) => handlers.handleAdjustmentFormChange('type', val)} data-api-unique-id="loyaltyprogrammemanagementview-rcdd49e05517d954e-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">
                            <Label htmlFor="adjust-add" className={`flex items-center gap-3 p-3 rounded-xl border-2 cursor-pointer transition-all ${state.adjustmentForm.type === 'ADD' ? 'border-primary bg-primary/5' : 'border-muted hover:border-primary/50'}`} data-api-unique-id="loyaltyprogrammemanagementview-rf26a18c138c8e46e-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">
                              <RadioGroupItem value="ADD" id="adjust-add" className="sr-only" data-api-unique-id="loyaltyprogrammemanagementview-r63d9280b6eb5195a-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView" />
                              <PlusCircle className={`w-5 h-5 ${state.adjustmentForm.type === 'ADD' ? 'text-primary' : 'text-muted-foreground'}`} data-api-unique-id="loyaltyprogrammemanagementview-r936a3fb4e75f765d-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView" />
                              <span className="font-bold" data-api-unique-id="loyaltyprogrammemanagementview-r24f40f259f9afbf4-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">{ADJUSTMENT_TYPE_LABELS['ADD']}</span>
                            </Label>
                            <Label htmlFor="adjust-deduct" className={`flex items-center gap-3 p-3 rounded-xl border-2 cursor-pointer transition-all ${state.adjustmentForm.type === 'DEDUCT' ? 'border-destructive bg-destructive/5' : 'border-muted hover:border-destructive/50'}`} data-api-unique-id="loyaltyprogrammemanagementview-rb0e0373504f7ff33-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">
                              <RadioGroupItem value="DEDUCT" id="adjust-deduct" className="sr-only" data-api-unique-id="loyaltyprogrammemanagementview-r0425ca70eedac531-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView" />
                              <MinusCircle className={`w-5 h-5 ${state.adjustmentForm.type === 'DEDUCT' ? 'text-destructive' : 'text-muted-foreground'}`} data-api-unique-id="loyaltyprogrammemanagementview-r3700bbcc56f522e0-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView" />
                              <span className="font-bold" data-api-unique-id="loyaltyprogrammemanagementview-r2d7f22f86dcbb9a1-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">{ADJUSTMENT_TYPE_LABELS['DEDUCT']}</span>
                            </Label>
                          </RadioGroup>
                        </div>
                      </div>

                      <div className="space-y-5" data-api-unique-id="loyaltyprogrammemanagementview-r3fb3020f7115dce0-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">
                        <div className="space-y-2" data-api-unique-id="loyaltyprogrammemanagementview-r1b9992da8db117db-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">
                          <Label htmlFor="adjustmentAmount" className="text-sm font-bold" data-api-unique-id="loyaltyprogrammemanagementview-r2936aa74ed15f363-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">Adjustment Amount</Label>
                          <Input id="adjustmentAmount" type="number" min="1" className="h-11 border-muted focus:ring-primary rounded-xl" placeholder="Enter amount..." value={state.adjustmentForm.amount} disabled={state.isAdjusting} onChange={e => handlers.handleAdjustmentFormChange('amount', e.target.value === '' ? '' : Number(e.target.value))} data-api-unique-id="loyaltyprogrammemanagementview-r999ddbcd0818570a-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView" />
                        </div>
                        <div className="space-y-2" data-api-unique-id="loyaltyprogrammemanagementview-rd3aa6fd8bc97fa85-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">
                          <Label htmlFor="adjustmentReason" className="text-sm font-bold" data-api-unique-id="loyaltyprogrammemanagementview-r8921e94233786163-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">Reason & Reference</Label>
                          <Input id="adjustmentReason" type="text" className="h-11 border-muted focus:ring-primary rounded-xl" placeholder="e.g. Compensation for order lag" value={state.adjustmentForm.reason} disabled={state.isAdjusting} onChange={e => handlers.handleAdjustmentFormChange('reason', e.target.value)} data-api-unique-id="loyaltyprogrammemanagementview-r457c8d43f96cd5a7-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView" />
                        </div>
                        <Button className={`w-full h-12 font-bold rounded-xl shadow-md transition-all ${state.adjustmentForm.type === 'DEDUCT' ? 'bg-destructive hover:bg-destructive text-destructive-foreground' : 'bg-primary hover:bg-primary text-primary-foreground'}`} disabled={!state.selectedCustomer || state.isAdjusting || state.targetCustomerLoading} onClick={handlers.submitAdjustment} data-api-unique-id="loyaltyprogrammemanagementview-rc1664a5ae5ad0a09-s3354555795" data-api-unique-page-name="src/backend/components/LoyaltyProgrammeManagementView">
                          {state.isAdjusting ? 'Processing Transaction...' : 'Confirm Points Adjustment'}
                        </Button>
                      </div>
                    </div>}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>;
};