'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { CustomerManagement, AdminDashboard } from '@/backend/route-params';
import type { CustomerItem, PaymentMethod, GetCustomerListInput, CreateCustomerInput, UpdateCustomerInput } from '@/backend/actions/CustomerManagement';
import { getCustomerList, createCustomer, updateCustomer, deleteCustomer } from '@/backend/actions/CustomerManagement';
import { toast } from 'sonner';

// shadcn components
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';

// ===== 枚举映射 =====
const PAYMENT_METHOD_LABELS: Record<PaymentMethod, string> = {
  CASH: 'Cash',
  CREDIT_CARD: 'Credit Card',
  ZELLE: 'Zelle'
};
const DIETARY_TAG_OPTIONS = ['DAIRY_FREE', 'CLEAN_INGREDIENTS_ONLY', 'EXTRA_BUTTER', 'VEGAN', 'GLUTEN_FREE', 'NUT_FREE'];
type FilterPaymentOption = PaymentMethod | 'ALL';
interface FilterState {
  search_keyword: string;
  payment_preference: FilterPaymentOption;
  loyalty_points_min: number | '';
  loyalty_points_max: number | '';
  visit_count_min: number | '';
  visit_count_max: number | '';
}
interface FormState {
  customer_name: string;
  customer_phone: string;
  customer_email: string;
  dietary_notes_text: string;
  dietary_tags: string[];
  payment_preference: FilterPaymentOption;
  point_adjustment: number | '';
  adjustment_reason: string;
}
const DEFAULT_FILTER_STATE: FilterState = {
  search_keyword: '',
  payment_preference: 'ALL',
  loyalty_points_min: '',
  loyalty_points_max: '',
  visit_count_min: '',
  visit_count_max: ''
};
const DEFAULT_FORM_STATE: FormState = {
  customer_name: '',
  customer_phone: '',
  customer_email: '',
  dietary_notes_text: '',
  dietary_tags: [],
  payment_preference: 'ALL',
  point_adjustment: '',
  adjustment_reason: ''
};
type ModalState = {
  type: 'none';
} | {
  type: 'add';
} | {
  type: 'edit';
  customer: CustomerItem;
} | {
  type: 'delete';
  customer: CustomerItem;
};
export default function CustomerManagementPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialParams = useMemo(() => CustomerManagement.getParams(searchParams), [searchParams]);

  // ===== State =====
  const [filterState, setFilterState] = useState<FilterState>(() => {
    let initialKeyword = '';
    if (initialParams.customerName) initialKeyword = initialParams.customerName;else if (initialParams.customerPhone) initialKeyword = initialParams.customerPhone;
    let initialPayment: FilterPaymentOption = 'ALL';
    if (initialParams.paymentPreference && Object.keys(PAYMENT_METHOD_LABELS).includes(initialParams.paymentPreference)) {
      initialPayment = initialParams.paymentPreference as PaymentMethod;
    }
    return {
      ...DEFAULT_FILTER_STATE,
      search_keyword: initialKeyword,
      payment_preference: initialPayment
    };
  });
  const [appliedFilters, setAppliedFilters] = useState<FilterState>(filterState);
  const [pagination, setPagination] = useState({
    page: 1,
    pageSize: 20
  });
  const [data, setData] = useState<CustomerItem[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [modalState, setModalState] = useState<ModalState>({
    type: 'none'
  });
  const [formData, setFormData] = useState<FormState>(DEFAULT_FORM_STATE);
  const [submitting, setSubmitting] = useState(false);

  // ===== Handlers =====
  const handleFilterChange = <K extends keyof FilterState,>(field: K, value: FilterState[K]) => {
    setFilterState(prev => ({
      ...prev,
      [field]: value
    }));
  };
  const applyFilters = () => {
    setAppliedFilters(filterState);
    setPagination(prev => ({
      ...prev,
      page: 1
    })); // Reset to first page on filter change
  };
  const clearFilters = () => {
    setFilterState(DEFAULT_FILTER_STATE);
    setAppliedFilters(DEFAULT_FILTER_STATE);
    setPagination(prev => ({
      ...prev,
      page: 1
    }));
  };
  const handleFormChange = <K extends keyof FormState,>(field: K, value: FormState[K]) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };
  const openAddModal = () => {
    setFormData(DEFAULT_FORM_STATE);
    setModalState({
      type: 'add'
    });
  };
  const openEditModal = (customer: CustomerItem) => {
    setFormData({
      customer_name: customer.customer_name,
      customer_phone: customer.customer_phone,
      customer_email: customer.customer_email || '',
      dietary_notes_text: customer.dietary_notes_text || '',
      dietary_tags: customer.dietary_tags || [],
      payment_preference: customer.payment_preference || 'ALL',
      point_adjustment: '',
      adjustment_reason: ''
    });
    setModalState({
      type: 'edit',
      customer
    });
  };
  const openDeleteModal = (customer: CustomerItem) => {
    setModalState({
      type: 'delete',
      customer
    });
  };
  const closeModal = () => {
    setModalState({
      type: 'none'
    });
    setFormData(DEFAULT_FORM_STATE);
  };
  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const payload: GetCustomerListInput = {
        page: pagination.page,
        page_size: pagination.pageSize
      };
      if (appliedFilters.search_keyword.trim()) payload.search_keyword = appliedFilters.search_keyword.trim();
      if (appliedFilters.payment_preference !== 'ALL') payload.payment_preference = appliedFilters.payment_preference;
      if (appliedFilters.loyalty_points_min !== '') payload.loyalty_points_min = appliedFilters.loyalty_points_min;
      if (appliedFilters.loyalty_points_max !== '') payload.loyalty_points_max = appliedFilters.loyalty_points_max;
      if (appliedFilters.visit_count_min !== '') payload.visit_count_min = appliedFilters.visit_count_min;
      if (appliedFilters.visit_count_max !== '') payload.visit_count_max = appliedFilters.visit_count_max;
      const result = await getCustomerList(payload);
      setData(result.list);
      setTotal(result.total);
    } catch (error: any) {
      toast.error(error.message || 'Failed to load customers');
    } finally {
      setLoading(false);
    }
  }, [appliedFilters, pagination.page, pagination.pageSize]);
  const handleSaveCustomer = async () => {
    if (!formData.customer_name.trim() || !formData.customer_phone.trim()) {
      toast.error('Name and Phone are required.');
      return;
    }
    setSubmitting(true);
    try {
      if (modalState.type === 'add') {
        const payload: CreateCustomerInput = {
          customer_name: formData.customer_name,
          customer_phone: formData.customer_phone,
          customer_email: formData.customer_email || null,
          dietary_notes_text: formData.dietary_notes_text || null,
          dietary_tags: formData.dietary_tags,
          payment_preference: formData.payment_preference === 'ALL' ? null : formData.payment_preference
        };
        await createCustomer(payload);
        toast.success('Customer created successfully');
      } else if (modalState.type === 'edit') {
        const payload: UpdateCustomerInput = {
          customer_id: modalState.customer.customer_id,
          customer_name: formData.customer_name,
          customer_phone: formData.customer_phone,
          customer_email: formData.customer_email || null,
          dietary_notes_text: formData.dietary_notes_text || null,
          dietary_tags: formData.dietary_tags,
          payment_preference: formData.payment_preference === 'ALL' ? null : formData.payment_preference,
          point_adjustment: formData.point_adjustment === '' ? undefined : formData.point_adjustment,
          adjustment_reason: formData.adjustment_reason || undefined
        };
        await updateCustomer(payload);
        toast.success('Customer updated successfully');
      }
      closeModal();
      loadData();
    } catch (error: any) {
      toast.error(error.message || 'Action failed');
    } finally {
      setSubmitting(false);
    }
  };
  const handleDeleteConfirm = async () => {
    if (modalState.type !== 'delete') return;
    setSubmitting(true);
    try {
      await deleteCustomer({
        customer_id: modalState.customer.customer_id
      });
      toast.success('Customer deleted successfully');
      closeModal();
      loadData();
    } catch (error: any) {
      toast.error(error.message || 'Failed to delete customer');
    } finally {
      setSubmitting(false);
    }
  };

  // ===== Effects =====
  useEffect(() => {
    loadData();
  }, [loadData]);

  // ===== Render =====
  const totalPages = Math.max(1, Math.ceil(total / pagination.pageSize));
  return <div data-api-unique-id='customermanagementview-skeleton-with-logic-rfaf864b29528bc80-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>
      {/* Header Section */}
      <header data-api-unique-id='customermanagementview-skeleton-with-logic-r6383e3e373b83aa3-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>
        <div data-api-unique-id='customermanagementview-skeleton-with-logic-r5ad55f100e43be5d-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>
          <h2 data-api-unique-id='customermanagementview-skeleton-with-logic-r41e466b4af0aea09-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>Customer Management</h2>
          <Button variant="outline" onClick={() => AdminDashboard.navigateToDefault(router)} data-api-unique-id='customermanagementview-skeleton-with-logic-r4ceda4c19f9fa016-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>
            Back to Admin Dashboard
          </Button>
        </div>
        <Button size="lg" onClick={openAddModal} data-api-unique-id='customermanagementview-skeleton-with-logic-r50cf080b2929a57c-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>Add New Customer</Button>
      </header>

      {/* Filter & Search Toolbar */}
      <section data-api-unique-id='customermanagementview-skeleton-with-logic-re900fd3d367d0627-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>
        <Input placeholder="Search Name or Phone" value={filterState.search_keyword} onChange={e => handleFilterChange('search_keyword', e.target.value)} data-api-unique-id='customermanagementview-skeleton-with-logic-r40ebd3058b2adcb8-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic' />
        
        <Select value={filterState.payment_preference} onValueChange={v => handleFilterChange('payment_preference', v as FilterPaymentOption)} data-api-unique-id='customermanagementview-skeleton-with-logic-rc8369e19edfbcd6e-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>
          <SelectTrigger data-api-unique-id='customermanagementview-skeleton-with-logic-r144feaf89c558527-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>
            <SelectValue placeholder="Payment Preference" data-api-unique-id='customermanagementview-skeleton-with-logic-raa43605a1bd46b2d-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic' />
          </SelectTrigger>
          <SelectContent data-api-unique-id='customermanagementview-skeleton-with-logic-r7f167118e3bbf8a8-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>
            <SelectItem value="ALL" data-api-unique-id='customermanagementview-skeleton-with-logic-rffef98dc350f2169-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>All Methods</SelectItem>
            {Object.entries(PAYMENT_METHOD_LABELS).map(([key, label], index) => <SelectItem key={key} value={key} data-api-unique-id='customermanagementview-skeleton-with-logic-r193c70a3ba31cc69-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic' data-api-in-loop='1'>{label}</SelectItem>)}
          </SelectContent>
        </Select>

        <div data-api-unique-id='customermanagementview-skeleton-with-logic-rd36b8ef659ded9d7-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>
          <Input type="number" placeholder="Min Points" value={filterState.loyalty_points_min} onChange={e => handleFilterChange('loyalty_points_min', e.target.value === '' ? '' : Number(e.target.value))} data-api-unique-id='customermanagementview-skeleton-with-logic-rc0d3656f1525bd88-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic' />
          <span data-api-unique-id='customermanagementview-skeleton-with-logic-r3c19df2b92b62b58-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>-</span>
          <Input type="number" placeholder="Max Points" value={filterState.loyalty_points_max} onChange={e => handleFilterChange('loyalty_points_max', e.target.value === '' ? '' : Number(e.target.value))} data-api-unique-id='customermanagementview-skeleton-with-logic-r79fd969c20b92ad9-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic' />
        </div>

        <div data-api-unique-id='customermanagementview-skeleton-with-logic-r2990ab146a5b9475-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>
          <Input type="number" placeholder="Min Visits" value={filterState.visit_count_min} onChange={e => handleFilterChange('visit_count_min', e.target.value === '' ? '' : Number(e.target.value))} data-api-unique-id='customermanagementview-skeleton-with-logic-r569546b16cb37739-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic' />
          <span data-api-unique-id='customermanagementview-skeleton-with-logic-r971cc2849e2c6e2e-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>-</span>
          <Input type="number" placeholder="Max Visits" value={filterState.visit_count_max} onChange={e => handleFilterChange('visit_count_max', e.target.value === '' ? '' : Number(e.target.value))} data-api-unique-id='customermanagementview-skeleton-with-logic-r0c83d8d70af3e141-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic' />
        </div>

        <Button onClick={applyFilters} data-api-unique-id='customermanagementview-skeleton-with-logic-rf04efb9b0daa2b65-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>Apply Filters</Button>
        <Button variant="outline" onClick={clearFilters} data-api-unique-id='customermanagementview-skeleton-with-logic-r089f7f8b316c66fb-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>Clear Filters</Button>
      </section>

      {/* Customer Data Grid Container */}
      <section data-api-unique-id='customermanagementview-skeleton-with-logic-r428a7a87c1952f17-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>
        <Table data-api-unique-id='customermanagementview-skeleton-with-logic-r3749cbce88bcf7fe-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>
          <TableHeader data-api-unique-id='customermanagementview-skeleton-with-logic-r81ddc6eaa59add94-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>
            <TableRow data-api-unique-id='customermanagementview-skeleton-with-logic-r2ad055940777f3d2-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>
              <TableHead data-api-unique-id='customermanagementview-skeleton-with-logic-re18b53bcfc6e4240-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>Customer</TableHead>
              <TableHead data-api-unique-id='customermanagementview-skeleton-with-logic-r457e6746a1bdbbcf-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>Contact</TableHead>
              <TableHead data-api-unique-id='customermanagementview-skeleton-with-logic-rc0690d205884bfc4-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>Dietary Profile</TableHead>
              <TableHead data-api-unique-id='customermanagementview-skeleton-with-logic-rd7203907d4698cfb-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>Payment Preference</TableHead>
              <TableHead data-api-unique-id='customermanagementview-skeleton-with-logic-r880d58f8f0f1f40d-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>Engagement</TableHead>
              <TableHead data-api-unique-id='customermanagementview-skeleton-with-logic-rd79ab239fd59f60f-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>Loyalty Points</TableHead>
              <TableHead data-api-unique-id='customermanagementview-skeleton-with-logic-rd9638414bac086c6-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody data-api-unique-id='customermanagementview-skeleton-with-logic-r61600c3002cdf818-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>
            {loading ? <TableRow data-api-unique-id='customermanagementview-skeleton-with-logic-r09a94279ad2520fa-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>
                <TableCell colSpan={7} data-api-unique-id='customermanagementview-skeleton-with-logic-rdcbe251e78872f54-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>Loading customers...</TableCell>
              </TableRow> : data.length === 0 ? <TableRow data-api-unique-id='customermanagementview-skeleton-with-logic-r98a11c1d06abf20d-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>
                <TableCell colSpan={7} data-api-unique-id='customermanagementview-skeleton-with-logic-rd3cb337b60980795-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>No customers found.</TableCell>
              </TableRow> : data.map((customer, index) => <TableRow key={customer.customer_id} data-api-unique-id='customermanagementview-skeleton-with-logic-r671fce2407c803a6-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic' data-api-in-loop='1'>
                  <TableCell data-api-unique-id='customermanagementview-skeleton-with-logic-r6183478f9ddf7833-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic' data-api-in-loop='1'>
                    <strong data-api-unique-id='customermanagementview-skeleton-with-logic-rcdb419d17b6213d9-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`data-${index}-customer_name`} data-api-map-var-name='customer'>{customer.customer_name}</strong>
                  </TableCell>
                  <TableCell data-api-unique-id='customermanagementview-skeleton-with-logic-r2f0f4bcfa20077ff-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic' data-api-in-loop='1'>
                    <div data-api-unique-id='customermanagementview-skeleton-with-logic-r25e8d7ad9ca334fe-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`data-${index}-customer_phone`} data-api-map-var-name='customer'>{customer.customer_phone}</div>
                    {customer.customer_email && <div data-api-unique-id='customermanagementview-skeleton-with-logic-r0163d88f76f1c17c-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`data-${index}-customer_email`} data-api-map-var-name='customer'>{customer.customer_email}</div>}
                  </TableCell>
                  <TableCell data-api-unique-id='customermanagementview-skeleton-with-logic-r208313c7191dfa5b-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic' data-api-in-loop='1'>
                    <div data-api-unique-id='customermanagementview-skeleton-with-logic-r3f6a4394610ef343-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`data-${index}-dietary_notes_text`} data-api-map-var-name='customer'>{customer.dietary_notes_text}</div>
                    <div data-api-unique-id='customermanagementview-skeleton-with-logic-r53350636c890faa3-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic' data-api-in-loop='1'>
                      {customer.dietary_tags?.map(tag => <span key={tag} data-api-unique-id='customermanagementview-skeleton-with-logic-recf98d8b5100705f-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic' data-api-in-loop='1'>[{tag}] </span>)}
                    </div>
                  </TableCell>
                  <TableCell data-api-unique-id='customermanagementview-skeleton-with-logic-ra885d95589d9a9d0-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic' data-api-in-loop='1'>
                    {customer.payment_preference ? PAYMENT_METHOD_LABELS[customer.payment_preference] : 'None'}
                  </TableCell>
                  <TableCell data-api-unique-id='customermanagementview-skeleton-with-logic-rbb947afd9d9b5ff8-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic' data-api-in-loop='1'>
                    <div data-api-unique-id='customermanagementview-skeleton-with-logic-r2e83fbdfe3672f95-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`data-${index}-visit_count`} data-api-map-var-name='customer'>Visits: {customer.visit_count}</div>
                    <div data-api-unique-id='customermanagementview-skeleton-with-logic-r4c11e4ac2f4d8c74-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic' data-api-in-loop='1'>Last: {customer.last_visit_at ? customer.last_visit_at.split('T')[0] : 'Never'}</div>
                  </TableCell>
                  <TableCell data-api-unique-id='customermanagementview-skeleton-with-logic-rd86951c3e5c722c6-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`data-${index}-loyalty_points`} data-api-map-var-name='customer'>{customer.loyalty_points}</TableCell>
                  <TableCell data-api-unique-id='customermanagementview-skeleton-with-logic-r0c32e31428c350db-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic' data-api-in-loop='1'>
                    <Button variant="secondary" size="sm" onClick={() => openEditModal(customer)} data-api-unique-id='customermanagementview-skeleton-with-logic-rbf710b85dfcc80d8-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic' data-api-in-loop='1'>Edit</Button>
                    <Button variant="destructive" size="sm" onClick={() => openDeleteModal(customer)} data-api-unique-id='customermanagementview-skeleton-with-logic-ra282200f65be42f5-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic' data-api-in-loop='1'>Delete</Button>
                  </TableCell>
                </TableRow>)}
          </TableBody>
        </Table>

        {/* Pagination Control Bar */}
        <div data-api-unique-id='customermanagementview-skeleton-with-logic-rb65b78c55eee653e-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>
          <Button disabled={pagination.page <= 1 || loading} onClick={() => setPagination(prev => ({
          ...prev,
          page: prev.page - 1
        }))} data-api-unique-id='customermanagementview-skeleton-with-logic-rab5f3e5dbf3eb3e1-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>
            Previous
          </Button>
          <span data-api-unique-id='customermanagementview-skeleton-with-logic-rc04b0bcb19df488a-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>Page {pagination.page} of {totalPages} (Total: {total})</span>
          <Button disabled={pagination.page >= totalPages || loading} onClick={() => setPagination(prev => ({
          ...prev,
          page: prev.page + 1
        }))} data-api-unique-id='customermanagementview-skeleton-with-logic-rb95a8a4d70491f11-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>
            Next
          </Button>
        </div>
      </section>

      {/* Modals */}

      {/* Add / Edit Customer Modal */}
      <Dialog open={modalState.type === 'add' || modalState.type === 'edit'} onOpenChange={open => {
      if (!open) closeModal();
    }} data-api-unique-id='customermanagementview-skeleton-with-logic-r9526be1af23222f9-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>
        <DialogContent data-api-unique-id='customermanagementview-skeleton-with-logic-r7e962935ee3e5296-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>
          <DialogHeader data-api-unique-id='customermanagementview-skeleton-with-logic-rd115c34a98babff0-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>
            <DialogTitle data-api-unique-id='customermanagementview-skeleton-with-logic-ra85a47a5950288d7-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>{modalState.type === 'add' ? 'New Customer' : 'Edit Profile'}</DialogTitle>
          </DialogHeader>
          
          <div data-api-unique-id='customermanagementview-skeleton-with-logic-re793aa253217369b-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>
            {/* Basic Information Field Group */}
            <div data-api-unique-id='customermanagementview-skeleton-with-logic-r1cf90803522c94d8-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>
              <Label data-api-unique-id='customermanagementview-skeleton-with-logic-r6c17500dccd55a1c-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>Name *</Label>
              <Input value={formData.customer_name} onChange={e => handleFormChange('customer_name', e.target.value)} placeholder="Full Name" data-api-unique-id='customermanagementview-skeleton-with-logic-r88f20c05b0284916-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic' />
            </div>
            <div data-api-unique-id='customermanagementview-skeleton-with-logic-r22f0cf832ab8b3d4-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>
              <Label data-api-unique-id='customermanagementview-skeleton-with-logic-r02c6ecf372bf4d7d-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>Phone *</Label>
              <Input value={formData.customer_phone} onChange={e => handleFormChange('customer_phone', e.target.value)} placeholder="Phone Number" data-api-unique-id='customermanagementview-skeleton-with-logic-r56a0b570249e5d57-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic' />
            </div>
            <div data-api-unique-id='customermanagementview-skeleton-with-logic-r010b9c3362e162a0-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>
              <Label data-api-unique-id='customermanagementview-skeleton-with-logic-rb2217ae418e1e09e-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>Email</Label>
              <Input type="email" value={formData.customer_email} onChange={e => handleFormChange('customer_email', e.target.value)} placeholder="Email Address" data-api-unique-id='customermanagementview-skeleton-with-logic-rb394f6474135d572-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic' />
            </div>

            {/* Dietary Requirements Field Group */}
            <div data-api-unique-id='customermanagementview-skeleton-with-logic-re9cc6855fdc277b5-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>
              <Label data-api-unique-id='customermanagementview-skeleton-with-logic-rda0d5e6f456930e6-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>Dietary Notes</Label>
              <Textarea value={formData.dietary_notes_text} onChange={e => handleFormChange('dietary_notes_text', e.target.value)} placeholder="Any specific dietary requirements or allergies..." data-api-unique-id='customermanagementview-skeleton-with-logic-r11d7cf26be2219e3-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic' />
            </div>
            <div data-api-unique-id='customermanagementview-skeleton-with-logic-r0f9f3d994000f6fa-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>
              <Label data-api-unique-id='customermanagementview-skeleton-with-logic-r9d08d26babeed67c-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>Dietary Tags</Label>
              <div data-api-unique-id='customermanagementview-skeleton-with-logic-r3cd563c0cf4aaa31-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>
                {DIETARY_TAG_OPTIONS.map((tag, index) => <div key={tag} data-api-unique-id='customermanagementview-skeleton-with-logic-r3ed1615d030f50d1-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic' data-api-in-loop='1'>
                    <Checkbox checked={formData.dietary_tags.includes(tag)} onCheckedChange={checked => {
                  if (checked) {
                    handleFormChange('dietary_tags', [...formData.dietary_tags, tag]);
                  } else {
                    handleFormChange('dietary_tags', formData.dietary_tags.filter(t => t !== tag));
                  }
                }} data-api-unique-id='customermanagementview-skeleton-with-logic-r42177bfbb4d562c3-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic' data-api-in-loop='1' />
                    <Label data-api-unique-id='customermanagementview-skeleton-with-logic-r7849a2fbe0eab7d4-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic' data-api-in-loop='1'>{tag.replace(/_/g, ' ')}</Label>
                  </div>)}
              </div>
            </div>

            {/* Preferences Field Group */}
            <div data-api-unique-id='customermanagementview-skeleton-with-logic-r586093dc5d5a4639-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>
              <Label data-api-unique-id='customermanagementview-skeleton-with-logic-r365a14cd2bf275b4-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>Payment Preference</Label>
              <Select value={formData.payment_preference} onValueChange={v => handleFormChange('payment_preference', v as FilterPaymentOption)} data-api-unique-id='customermanagementview-skeleton-with-logic-r125986c1cbe716bf-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>
                <SelectTrigger data-api-unique-id='customermanagementview-skeleton-with-logic-r7fb6d5a1b883f8c0-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>
                  <SelectValue placeholder="Select Payment Preference" data-api-unique-id='customermanagementview-skeleton-with-logic-r20dc880197df96c3-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic' />
                </SelectTrigger>
                <SelectContent data-api-unique-id='customermanagementview-skeleton-with-logic-r6e6c58e3204cd3f6-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>
                  <SelectItem value="ALL" data-api-unique-id='customermanagementview-skeleton-with-logic-r1003bc3b7383fa79-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>No Preference</SelectItem>
                  {Object.entries(PAYMENT_METHOD_LABELS).map(([key, label], index) => <SelectItem key={key} value={key} data-api-unique-id='customermanagementview-skeleton-with-logic-r2761cb0a5d3a5327-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic' data-api-in-loop='1'>{label}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>

            {/* Loyalty Ledger Field Group (Edit only) */}
            {modalState.type === 'edit' && <div data-api-unique-id='customermanagementview-skeleton-with-logic-rcc0da7a6e4c4f846-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>
                <Label data-api-unique-id='customermanagementview-skeleton-with-logic-r9eb5f2974ac50b36-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>Current Loyalty Points: {modalState.customer.loyalty_points}</Label>
                <div data-api-unique-id='customermanagementview-skeleton-with-logic-ra077d49b58e44533-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>
                  <Label data-api-unique-id='customermanagementview-skeleton-with-logic-r5b3f9ff2a90f2650-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>Point Adjustment (+/-)</Label>
                  <Input type="number" value={formData.point_adjustment} onChange={e => handleFormChange('point_adjustment', e.target.value === '' ? '' : Number(e.target.value))} placeholder="e.g. 5 or -2" data-api-unique-id='customermanagementview-skeleton-with-logic-r237a7533d5fb4cbd-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic' />
                </div>
                {formData.point_adjustment !== '' && formData.point_adjustment !== 0 && <div data-api-unique-id='customermanagementview-skeleton-with-logic-re0a4c34c1c2ba38e-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>
                    <Label data-api-unique-id='customermanagementview-skeleton-with-logic-r235be1b90ce696c5-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>Reason for Adjustment</Label>
                    <Input value={formData.adjustment_reason} onChange={e => handleFormChange('adjustment_reason', e.target.value)} placeholder="Required when adjusting points" data-api-unique-id='customermanagementview-skeleton-with-logic-r49d54694c1028139-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic' />
                  </div>}
              </div>}
          </div>

          <DialogFooter data-api-unique-id='customermanagementview-skeleton-with-logic-rbad365ded43c185f-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>
            <Button variant="outline" onClick={closeModal} disabled={submitting} data-api-unique-id='customermanagementview-skeleton-with-logic-r6e6f286bc330367f-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>Cancel</Button>
            <Button onClick={handleSaveCustomer} disabled={submitting} data-api-unique-id='customermanagementview-skeleton-with-logic-rb39ef7ff4592e124-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>
              {submitting ? 'Saving...' : 'Save Customer'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={modalState.type === 'delete'} onOpenChange={open => {
      if (!open) closeModal();
    }} data-api-unique-id='customermanagementview-skeleton-with-logic-r0b67890932ad3362-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>
        <DialogContent data-api-unique-id='customermanagementview-skeleton-with-logic-r733f99f78e7f7662-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>
          <DialogHeader data-api-unique-id='customermanagementview-skeleton-with-logic-r47a3533505c1605e-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>
            <DialogTitle data-api-unique-id='customermanagementview-skeleton-with-logic-r67ebc3e2142cba75-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>Delete Customer</DialogTitle>
          </DialogHeader>
          <div data-api-unique-id='customermanagementview-skeleton-with-logic-rb6e6ccb4b47e8f8f-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>
            <p data-api-unique-id='customermanagementview-skeleton-with-logic-r2b87c28defdc6c96-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>Are you sure you want to delete this customer record?</p>
            <p data-api-unique-id='customermanagementview-skeleton-with-logic-rbafa5d09e3b6ca32-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>
              <strong data-api-unique-id='customermanagementview-skeleton-with-logic-rd2862cf485b50bad-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>Warning:</strong> Customers with existing order history cannot be deleted to maintain data integrity. The system will block deletion if orders exist.
            </p>
          </div>
          <DialogFooter data-api-unique-id='customermanagementview-skeleton-with-logic-ra41233f9686b5f3f-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>
            <Button variant="outline" onClick={closeModal} disabled={submitting} data-api-unique-id='customermanagementview-skeleton-with-logic-r2d1616beab0ec413-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>Cancel</Button>
            <Button variant="destructive" onClick={handleDeleteConfirm} disabled={submitting} data-api-unique-id='customermanagementview-skeleton-with-logic-r94f89a138dd1c33c-s3785860235' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>
              {submitting ? 'Deleting...' : 'Confirm Deletion'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>;
}