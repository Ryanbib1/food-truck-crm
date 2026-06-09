'use client';

import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { LoyaltyProgrammeManagement, AdminDashboard } from '@/backend/route-params';
import type { ProgrammeItem, CustomerLoyaltyItem, CustomerFilter, CustomerRewardState, AdjustmentType } from '@/backend/actions/LoyaltyProgrammeManagement';
import { getLoyaltyProgramme, updateLoyaltyProgramme, getCustomerLoyaltyList, adjustCustomerLoyaltyPoints, getCustomerLoyaltyById } from '@/backend/actions/LoyaltyProgrammeManagement';
import { toast } from "sonner";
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

// ===== 枚举映射 =====
const FILTER_LABELS: Record<CustomerFilter, string> = {
  ALL: 'View All Customers',
  REDEEMABLE: 'View Redeemable'
};
const REWARD_STATE_LABELS: Record<CustomerRewardState, string> = {
  NOT_AVAILABLE: 'Not Available',
  REDEEMABLE: 'Redeemable'
};
const ADJUSTMENT_TYPE_LABELS: Record<AdjustmentType, string> = {
  ADD: 'Add Points',
  DEDUCT: 'Deduct Points'
};

// ===== 页面入参 =====
const getParams = LoyaltyProgrammeManagement.getParams;

// ===== Types for Form =====
interface ProgrammeFormFields {
  pointsPerCompletedOrder: number | '';
  rewardPointsCost: number | '';
  rewardDescription: string;
}
interface AdjustmentFormFields {
  type: AdjustmentType;
  amount: number | '';
  reason: string;
}
export default function LoyaltyProgrammeManagementPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const {
    programmeId,
    customerId
  } = useMemo(() => getParams(searchParams), [searchParams]);

  // ===== State: Programme =====
  const [programmeLoading, setProgrammeLoading] = useState(true);
  const [programme, setProgramme] = useState<ProgrammeItem | null>(null);
  const [programmeForm, setProgrammeForm] = useState<ProgrammeFormFields>({
    pointsPerCompletedOrder: '',
    rewardPointsCost: '',
    rewardDescription: ''
  });
  const [isSavingProgramme, setIsSavingProgramme] = useState(false);

  // ===== State: Customers List =====
  const [customersLoading, setCustomersLoading] = useState(false);
  const [customers, setCustomers] = useState<CustomerLoyaltyItem[]>([]);
  const [customerTotal, setCustomerTotal] = useState(0);
  const [customerFilter, setCustomerFilter] = useState<CustomerFilter>('ALL');
  const [searchInput, setSearchInput] = useState('');
  const [customerKeyword, setCustomerKeyword] = useState('');
  const searchComposingRef = useRef(false);
  const [customerPage, setCustomerPage] = useState(1);
  const customerPageSize = 10;

  // ===== State: Target Customer (Adjustment) =====
  const [selectedCustomer, setSelectedCustomer] = useState<CustomerLoyaltyItem | null>(null);
  const [targetCustomerLoading, setTargetCustomerLoading] = useState(false);
  const [adjustmentForm, setAdjustmentForm] = useState<AdjustmentFormFields>({
    type: 'ADD',
    amount: '',
    reason: ''
  });
  const [isAdjusting, setIsAdjusting] = useState(false);

  // ===== Handlers =====
  const handleProgrammeFormChange = <K extends keyof ProgrammeFormFields,>(field: K, value: ProgrammeFormFields[K]) => {
    setProgrammeForm(prev => ({
      ...prev,
      [field]: value
    }));
  };
  const handleAdjustmentFormChange = <K extends keyof AdjustmentFormFields,>(field: K, value: AdjustmentFormFields[K]) => {
    setAdjustmentForm(prev => ({
      ...prev,
      [field]: value
    }));
  };
  const handleSearchInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setSearchInput(val);
    if (!searchComposingRef.current) {
      setCustomerKeyword(val);
      setCustomerPage(1);
    }
  };
  const handleSearchCompositionEnd = () => {
    searchComposingRef.current = false;
    setCustomerKeyword(searchInput);
    setCustomerPage(1);
  };
  const handleFilterChange = (val: string) => {
    setCustomerFilter(val as CustomerFilter);
    setCustomerPage(1);
  };
  const handleSelectCustomer = (id: string) => {
    LoyaltyProgrammeManagement.navigateToWithCustomerId(router, {
      customerId: id
    });
  };

  // ===== Actions =====
  const loadProgramme = useCallback(async () => {
    try {
      setProgrammeLoading(true);
      const data = await getLoyaltyProgramme(programmeId ? {
        programme_id: programmeId
      } : undefined);
      setProgramme(data);
      setProgrammeForm({
        pointsPerCompletedOrder: data.points_per_completed_order,
        rewardPointsCost: data.reward_points_cost,
        rewardDescription: data.reward_description
      });
    } catch (error: any) {
      toast.error(error.message || 'Failed to load programme');
    } finally {
      setProgrammeLoading(false);
    }
  }, [programmeId]);
  const loadCustomers = useCallback(async () => {
    try {
      setCustomersLoading(true);
      const data = await getCustomerLoyaltyList({
        keyword: customerKeyword,
        filter_state: customerFilter === 'ALL' ? undefined : customerFilter,
        page: customerPage,
        page_size: customerPageSize
      });
      setCustomers(data.list);
      setCustomerTotal(data.total);
    } catch (error: any) {
      toast.error(error.message || 'Failed to load customers');
    } finally {
      setCustomersLoading(false);
    }
  }, [customerKeyword, customerFilter, customerPage, customerPageSize]);
  const loadSpecificCustomer = useCallback(async () => {
    if (!customerId) {
      setSelectedCustomer(null);
      return;
    }
    try {
      setTargetCustomerLoading(true);
      const data = await getCustomerLoyaltyById({
        customer_id: customerId
      });
      setSelectedCustomer(data);
      setAdjustmentForm({
        type: 'ADD',
        amount: '',
        reason: ''
      }); // reset form on new customer
    } catch (error: any) {
      toast.error(error.message || 'Failed to load selected customer');
      setSelectedCustomer(null);
    } finally {
      setTargetCustomerLoading(false);
    }
  }, [customerId]);
  const saveProgramme = async () => {
    if (!programme) return;
    const ptsEarned = Number(programmeForm.pointsPerCompletedOrder);
    const ptsCost = Number(programmeForm.rewardPointsCost);
    if (isNaN(ptsEarned) || isNaN(ptsCost)) {
      toast.error('Points must be valid numbers');
      return;
    }
    try {
      setIsSavingProgramme(true);
      await updateLoyaltyProgramme({
        programme_id: programme.programme_id,
        points_per_completed_order: ptsEarned,
        reward_points_cost: ptsCost,
        reward_description: programmeForm.rewardDescription
      });
      toast.success('Programme configuration saved');
      await loadProgramme();
      await loadCustomers(); // Re-evaluate redeemable states if threshold changed
      if (customerId) await loadSpecificCustomer();
    } catch (error: any) {
      toast.error(error.message || 'Failed to update programme');
    } finally {
      setIsSavingProgramme(false);
    }
  };
  const submitAdjustment = async () => {
    if (!selectedCustomer) return;
    const amount = Number(adjustmentForm.amount);
    if (isNaN(amount) || amount <= 0) {
      toast.error('Adjustment amount must be a valid number greater than 0');
      return;
    }
    if (!adjustmentForm.reason.trim()) {
      toast.error('Please provide a reason code or detail for this adjustment');
      return;
    }
    try {
      setIsAdjusting(true);
      await adjustCustomerLoyaltyPoints({
        customer_id: selectedCustomer.customer_id,
        adjustment_type: adjustmentForm.type,
        amount: amount,
        reason_detail: adjustmentForm.reason
      });
      toast.success('Loyalty points adjusted successfully');
      await loadSpecificCustomer();
      await loadCustomers();
    } catch (error: any) {
      toast.error(error.message || 'Failed to adjust points');
    } finally {
      setIsAdjusting(false);
    }
  };

  // ===== Effects =====
  useEffect(() => {
    loadProgramme();
  }, [loadProgramme]);
  useEffect(() => {
    if (!programmeLoading && programme) {
      loadCustomers();
    }
  }, [loadCustomers, programmeLoading, programme]);
  useEffect(() => {
    if (!programmeLoading && programme) {
      loadSpecificCustomer();
    }
  }, [loadSpecificCustomer, programmeLoading, programme]);

  // ===== Render Helpers =====
  const totalPages = Math.ceil(customerTotal / customerPageSize) || 1;

  // ===== Render =====
  return <main data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-r40d07e3c220986bb-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic'>
      <header data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-r6b7746d76e04398e-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic'>
        <div data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-rb7a7b74ca117b14b-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic'>
          <span data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-r0f83cfb033ee723c-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic'>Loyalty System State: </span>
          <Badge variant={programme?.is_active ? "default" : "secondary"} data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-r00197344fb0fe755-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic'>
            {programmeLoading ? 'Loading...' : programme?.is_active ? 'ACTIVE' : 'INACTIVE'}
          </Badge>
        </div>
      </header>

      <section data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-r5e382a28a6d65d48-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic'>
        {/* Left Column: Programme Configuration Panel */}
        <Card data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-rcaedb9d4bd3b7dd4-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic'>
          <CardHeader data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-r1fe45417b6b20d01-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic'>
            <CardTitle data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-r31844d12a9eebc4f-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic'>Programme Rules & Settings</CardTitle>
            <CardDescription data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-r0175a17e35285b6b-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic'>Configure loyalty thresholds and rules</CardDescription>
          </CardHeader>
          <CardContent data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-r08425d5f37ec68f6-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic'>
            {programmeLoading ? <div data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-r1f3359266c4cc272-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic'>
                <Skeleton data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-r6814cf382c32d47b-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic' />
                <Skeleton data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-re660e6815ba68e90-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic' />
                <Skeleton data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-rb713ce04bd30722c-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic' />
              </div> : !programme ? <div data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-r376d0c3f077d2860-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic'>No programme configuration found.</div> : <form onSubmit={e => {
            e.preventDefault();
            saveProgramme();
          }} data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-r294cea563e2cd1ea-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic'>
                <fieldset disabled={isSavingProgramme} data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-r5908e61fad150c41-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic'>
                  <div data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-r41e20f27f4a21682-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic'>
                    <Label htmlFor="rewardPointsCost" data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-r75f794ae37277d4f-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic'>Points Required per Reward</Label>
                    <Input id="rewardPointsCost" type="number" min="1" value={programmeForm.rewardPointsCost} onChange={e => handleProgrammeFormChange('rewardPointsCost', e.target.value === '' ? '' : Number(e.target.value))} data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-rc63c9c17de2600cf-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic' />
                  </div>
                  <div data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-r256be6f6c7958e03-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic'>
                    <Label htmlFor="pointsPerCompletedOrder" data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-r5d6f54a79d135fc3-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic'>Points Earned per Completed Order</Label>
                    <Input id="pointsPerCompletedOrder" type="number" min="0" value={programmeForm.pointsPerCompletedOrder} onChange={e => handleProgrammeFormChange('pointsPerCompletedOrder', e.target.value === '' ? '' : Number(e.target.value))} data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-r477513db5e909e90-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic' />
                  </div>
                  <div data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-rd1da2e7bdc9b1d5e-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic'>
                    <Label htmlFor="rewardDescription" data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-r3fc0ac639a70c716-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic'>Reward Description</Label>
                    <Input id="rewardDescription" type="text" value={programmeForm.rewardDescription} onChange={e => handleProgrammeFormChange('rewardDescription', e.target.value)} data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-r9e1c4fc91205c16c-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic' />
                  </div>
                  <div data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-r2b7c3d53559daef3-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic'>
                    <Label data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-r7afa1bdaa1a0cefd-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic'>Reward Rule Logic</Label>
                    <Card data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-r675ade0f847642f6-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic'>
                      <CardContent data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-r6b61d200317d7688-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic'>
                        <p data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-r5bf6a25f9e779e4e-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic'>Type: {programme.reward_meta?.type || 'Standard'}</p>
                        <p data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-rc19ee77dec39cbaa-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic'>Applies to: {programme.reward_meta?.applicableCategory || 'ANY'}</p>
                        <p data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-r7b29cec1ce80bc90-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic'>Max Free Items: {programme.reward_meta?.maxFreeItems || '1'}</p>
                      </CardContent>
                    </Card>
                  </div>
                </fieldset>
              </form>}
          </CardContent>
          <CardFooter data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-r3fffb4d45c01f90d-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic'>
            <Button disabled={programmeLoading || !programme || isSavingProgramme} onClick={saveProgramme} data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-r48d0aae5a468ad20-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic'>
              {isSavingProgramme ? 'Saving...' : 'Save Programme Configuration'}
            </Button>
          </CardFooter>
        </Card>

        {/* Right Column: Customer Loyalty Workspace */}
        <section data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-r53856a8c020aa340-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic'>
          <Card data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-r48ae08db2df58549-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic'>
            <CardHeader data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-rcaadc336331ef251-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic'>
              <div data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-rb86e515f4e24d1cd-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic'>
                <Input placeholder="Find customer by name or phone..." value={searchInput} onChange={handleSearchInputChange} onCompositionStart={() => {
                searchComposingRef.current = true;
              }} onCompositionEnd={handleSearchCompositionEnd} data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-r0aec6e280167401b-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic' />
                <Select value={customerFilter} onValueChange={handleFilterChange} data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-r8c8608f4256c90a3-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic'>
                  <SelectTrigger data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-rbed06f6eba96288e-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic'>
                    <SelectValue placeholder="Filter..." data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-r042962814e6979e0-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic' />
                  </SelectTrigger>
                  <SelectContent data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-r1b4c7ad4bc841b12-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic'>
                    <SelectItem value="ALL" data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-r7cb6dc1aa58d931c-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic'>{FILTER_LABELS['ALL']}</SelectItem>
                    <SelectItem value="REDEEMABLE" data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-rde0a95e9c77cc7c7-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic'>{FILTER_LABELS['REDEEMABLE']}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardHeader>
            <CardContent data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-r1baa7f36a0b4bd42-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic'>
              {customersLoading ? <div data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-r6457f96a1f987a03-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic'>
                  <Skeleton data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-r555c8333a78437db-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic' />
                  <Skeleton data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-r5b55f9c75e2b81e7-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic' />
                  <Skeleton data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-r381fb51e31584ed7-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic' />
                </div> : customers.length === 0 ? <div data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-rca54c2439a85d930-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic'>No customers match the current criteria.</div> : <Table data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-r793ec2de4404f346-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic'>
                  <TableHeader data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-r56455955e5c2b8a8-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic'>
                    <TableRow data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-rc370d28fa0fe63a9-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic'>
                      <TableHead data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-rba3c412ddecce3b2-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic'>Customer Details</TableHead>
                      <TableHead data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-r7e1672ba4f32fc30-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic'>Balance</TableHead>
                      <TableHead data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-rb80f1e400b41248b-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic'>Progress</TableHead>
                      <TableHead data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-r0264195fc281fba3-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic'>State</TableHead>
                      <TableHead data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-rb7b2a2665a1003d4-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic'>Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-r38ee0e2384f00c21-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic'>
                    {customers.map((c, index) => <TableRow key={c.customer_id} data-selected={selectedCustomer?.customer_id === c.customer_id ? "true" : "false"} data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-r7d141b3ad8ad8b9a-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic' data-api-in-loop='1'>
                        <TableCell data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-r6ec4e241ff7b23dd-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic' data-api-in-loop='1'>
                          <div data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-r5d45f60ec1c03270-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`customers-${index}-customer_name`} data-api-map-var-name='c'>{c.customer_name}</div>
                          <div data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-r3aa6ffe0b2f5eb42-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`customers-${index}-customer_phone`} data-api-map-var-name='c'>{c.customer_phone}</div>
                        </TableCell>
                        <TableCell data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-r0b872f4b14886aed-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`customers-${index}-loyalty_points`} data-api-map-var-name='c'>{c.loyalty_points}</TableCell>
                        <TableCell data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-r92cf4b3d6a5ecaed-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic' data-api-in-loop='1'>
                          <Progress value={c.reward_progress} data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-r23380a9351b8f585-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic' data-api-in-loop='1' />
                          <span data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-r02db0aae186e6e2b-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`customers-${index}-reward_progress`} data-api-map-var-name='c'>{c.reward_progress}%</span>
                        </TableCell>
                        <TableCell data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-r8278369cdebe9428-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic' data-api-in-loop='1'>
                          <Badge variant={c.reward_state === 'REDEEMABLE' ? "default" : "secondary"} data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-r16f16f9f787ff61a-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic' data-api-in-loop='1'>
                            {REWARD_STATE_LABELS[c.reward_state]}
                          </Badge>
                        </TableCell>
                        <TableCell data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-r499662d649e299a5-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic' data-api-in-loop='1'>
                          <Button variant="secondary" size="sm" onClick={() => handleSelectCustomer(c.customer_id)} data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-r667b419287af0a03-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic' data-api-in-loop='1'>
                            Select
                          </Button>
                        </TableCell>
                      </TableRow>)}
                  </TableBody>
                </Table>}
              {customerTotal > 0 && <nav data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-rf1757a82c1a40760-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic'>
                  <Button variant="outline" disabled={customerPage <= 1 || customersLoading} onClick={() => setCustomerPage(p => p - 1)} data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-r9a9d95d8046ba1b4-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic'>
                    Prev
                  </Button>
                  <span data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-rb1a6c7ed4667e6f2-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic'> Page {customerPage} of {totalPages} </span>
                  <Button variant="outline" disabled={customerPage >= totalPages || customersLoading} onClick={() => setCustomerPage(p => p + 1)} data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-rc379af45fe4393bc-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic'>
                    Next
                  </Button>
                </nav>}
            </CardContent>
          </Card>

          {/* Manual Adjustment Desk (Docked) */}
          <Card data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-r5168650ca86de268-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic'>
            <CardHeader data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-rb2434019fb49a05c-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic'>
              <CardTitle data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-r9891d47bb0e466ee-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic'>Manual Adjustment Desk</CardTitle>
            </CardHeader>
            <CardContent data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-ref030e5c5c0f4c21-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic'>
              {targetCustomerLoading ? <div data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-r66e9185d3dd828f2-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic'><Skeleton data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-r11438b0a70c64dde-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic' /></div> : !selectedCustomer ? <div data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-r3599eaf7627ed7d1-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic'>Please select a customer from the grid above to adjust points.</div> : <form onSubmit={e => {
              e.preventDefault();
              submitAdjustment();
            }} data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-r41f37136dd87afb4-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic'>
                  <fieldset disabled={isAdjusting} data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-ra9cdad0d7ad616f3-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic'>
                    <div data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-r755fd4417ee183f4-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic'>
                      <Label data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-rc553b7304a7b63c6-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic'>Target Customer: {selectedCustomer.customer_name} (Balance: {selectedCustomer.loyalty_points})</Label>
                    </div>
                    <div data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-r79e5a591ff61c848-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic'>
                      <RadioGroup value={adjustmentForm.type} onValueChange={(val: AdjustmentType) => handleAdjustmentFormChange('type', val)} data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-r9b04276b92625aba-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic'>
                        <div data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-r94beeb06b647f89d-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic'>
                          <RadioGroupItem value="ADD" id="adjust-add" data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-r3f57f949df01f50e-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic' />
                          <Label htmlFor="adjust-add" data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-r19601793307551ba-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic'>{ADJUSTMENT_TYPE_LABELS['ADD']}</Label>
                        </div>
                        <div data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-r650d6b7b02c84fcc-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic'>
                          <RadioGroupItem value="DEDUCT" id="adjust-deduct" data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-r3f85ee450e595abd-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic' />
                          <Label htmlFor="adjust-deduct" data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-r8defd6a054392498-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic'>{ADJUSTMENT_TYPE_LABELS['DEDUCT']}</Label>
                        </div>
                      </RadioGroup>
                    </div>
                    <div data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-rb82194af94b37553-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic'>
                      <Label htmlFor="adjustmentAmount" data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-rd6ffa320024d8fc9-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic'>Adjustment Amount</Label>
                      <Input id="adjustmentAmount" type="number" min="1" value={adjustmentForm.amount} onChange={e => handleAdjustmentFormChange('amount', e.target.value === '' ? '' : Number(e.target.value))} data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-r0079514b61894bae-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic' />
                    </div>
                    <div data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-r110cf0e0fcb79017-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic'>
                      <Label htmlFor="adjustmentReason" data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-r367baa228df2fa51-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic'>Reason Code & Detail</Label>
                      <Input id="adjustmentReason" type="text" placeholder="e.g. Compensation, Manual fix" value={adjustmentForm.reason} onChange={e => handleAdjustmentFormChange('reason', e.target.value)} data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-rb2a149b7f1abc47f-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic' />
                    </div>
                  </fieldset>
                </form>}
            </CardContent>
            <CardFooter data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-rf7a86752d04d70d8-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic'>
              <Button disabled={!selectedCustomer || isAdjusting || targetCustomerLoading} onClick={submitAdjustment} data-api-unique-id='loyaltyprogrammemanagementview-skeleton-with-logic-r48f5497a3f70b98f-s179387248' data-api-unique-page-name='src/backend/components/LoyaltyProgrammeManagementView_skeleton_with_logic'>
                {isAdjusting ? 'Executing...' : 'Confirm Manual Adjustment'}
              </Button>
            </CardFooter>
          </Card>
        </section>
      </section>
    </main>;
}