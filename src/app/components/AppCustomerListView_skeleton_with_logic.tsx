'use client';

import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { AppCustomerList, AppCustomerDetail } from '@/app/route-params';
import { getAppCustomerList } from '@/app/actions/AppCustomerList';
import type { AppCustomerListItem, PaymentMethod, QuickFilterType } from '@/app/types/AppCustomerList';
import { toast } from 'sonner';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

// ===== Enumeration Mappings =====
const PAYMENT_METHOD_ICONS: Record<PaymentMethod, string> = {
  CASH: '💵',
  CREDIT_CARD: '💳',
  ZELLE: '📱'
};
const PAYMENT_METHOD_LABELS: Record<PaymentMethod, string> = {
  CASH: 'Cash',
  CREDIT_CARD: 'Card',
  ZELLE: 'Zelle'
};
const QUICK_FILTER_LABELS: Record<QuickFilterType, string> = {
  ALL: 'All Guests',
  REWARD_READY: 'Reward Ready 🎁',
  RECENT_VISITORS: 'Recent Visitors ⏱️',
  DIETARY_NOTES: 'Dietary Notes 🥗'
};
const ALL_QUICK_FILTERS: QuickFilterType[] = ['ALL', 'REWARD_READY', 'RECENT_VISITORS', 'DIETARY_NOTES'];
export default function AppCustomerListPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Safe extraction of params to ensure stable reference
  const initialParams = useMemo(() => AppCustomerList.getParams(searchParams), [searchParams]);

  // ===== State =====
  const [searchInput, setSearchInput] = useState(initialParams.searchQuery || '');
  const [appliedSearchQuery, setAppliedSearchQuery] = useState(initialParams.searchQuery || '');

  // Map URL loyaltyStatus param to initial quick filter if applicable
  const initialQuickFilter = initialParams.loyaltyStatus === 'REDEEMABLE' ? 'REWARD_READY' : 'ALL';
  const [quickFilter, setQuickFilter] = useState<QuickFilterType>(initialQuickFilter);
  const [paymentPreference, setPaymentPreference] = useState<PaymentMethod | undefined>(initialParams.paymentPreference as PaymentMethod || undefined);
  const [page, setPage] = useState(1);
  const [pageSize] = useState(20);
  const [list, setList] = useState<AppCustomerListItem[]>([]);
  const [total, setTotal] = useState(0);
  const [rewardThreshold, setRewardThreshold] = useState(100);
  const [loading, setLoading] = useState(true);

  // ===== Handlers =====
  const isComposingRef = useRef(false);
  const handleSearchChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setSearchInput(val);
    if (!isComposingRef.current) {
      setAppliedSearchQuery(val);
      setPage(1);
    }
  }, []);
  const handleCompositionStart = useCallback(() => {
    isComposingRef.current = true;
  }, []);
  const handleCompositionEnd = useCallback(() => {
    isComposingRef.current = false;
    setAppliedSearchQuery(searchInput);
    setPage(1);
  }, [searchInput]);
  const handleClearSearch = useCallback(() => {
    setSearchInput('');
    setAppliedSearchQuery('');
    setPage(1);
  }, []);
  const handleQuickFilterSelect = useCallback((filter: QuickFilterType) => {
    setQuickFilter(filter);
    setPage(1);
  }, []);
  const handleClearAllFilters = useCallback(() => {
    setSearchInput('');
    setAppliedSearchQuery('');
    setQuickFilter('ALL');
    setPaymentPreference(undefined);
    setPage(1);
  }, []);
  const handleCustomerClick = useCallback((customerId: string) => {
    AppCustomerDetail.navigateToDetail(router, {
      customerId
    });
  }, [router]);
  const handleNextPage = useCallback(() => {
    setPage(p => p + 1);
  }, []);
  const handlePrevPage = useCallback(() => {
    setPage(p => Math.max(1, p - 1));
  }, []);

  // ===== Effects =====
  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getAppCustomerList({
        searchQuery: appliedSearchQuery,
        quickFilter,
        paymentPreference,
        page,
        pageSize
      });
      setList(data.list);
      setTotal(data.total);
      setRewardThreshold(data.rewardThreshold);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to fetch customer list');
    } finally {
      setLoading(false);
    }
  }, [appliedSearchQuery, quickFilter, paymentPreference, page, pageSize]);
  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // ===== Render Helpers =====
  const formatLastVisit = (dateStr: string | null) => {
    if (!dateStr) return 'Never';
    return dateStr.substring(0, 10);
  };

  // ===== Render =====
  return <main data-api-unique-id='appcustomerlistview-skeleton-with-logic-r3224491625c69b84-s1982209760' data-api-unique-page-name='src/app/components/AppCustomerListView_skeleton_with_logic'>
      {/* Header Module */}
      <header data-api-unique-id='appcustomerlistview-skeleton-with-logic-rb4a0d70af4159154-s1982209760' data-api-unique-page-name='src/app/components/AppCustomerListView_skeleton_with_logic'>
        <h1 data-api-unique-id='appcustomerlistview-skeleton-with-logic-r6459ed539464f449-s1982209760' data-api-unique-page-name='src/app/components/AppCustomerListView_skeleton_with_logic'>Our Regulars</h1>
        
        {/* Search Input */}
        <div data-api-unique-id='appcustomerlistview-skeleton-with-logic-rb60b05b6c5d53b31-s1982209760' data-api-unique-page-name='src/app/components/AppCustomerListView_skeleton_with_logic'>
          <Input placeholder="Search by name or phone..." value={searchInput} onChange={handleSearchChange} onCompositionStart={handleCompositionStart} onCompositionEnd={handleCompositionEnd} data-api-unique-id='appcustomerlistview-skeleton-with-logic-ra76dc9c41ffaf45e-s1982209760' data-api-unique-page-name='src/app/components/AppCustomerListView_skeleton_with_logic' />
          {searchInput && <Button variant="ghost" onClick={handleClearSearch} data-api-unique-id='appcustomerlistview-skeleton-with-logic-r99b5cb94ede97121-s1982209760' data-api-unique-page-name='src/app/components/AppCustomerListView_skeleton_with_logic'>
              Clear
            </Button>}
        </div>

        {/* Quick Filter Carousel */}
        <div data-api-unique-id='appcustomerlistview-skeleton-with-logic-rccc67b34ee9b1040-s1982209760' data-api-unique-page-name='src/app/components/AppCustomerListView_skeleton_with_logic'>
          {ALL_QUICK_FILTERS.map((filter, index) => <Button key={filter} variant={quickFilter === filter ? 'default' : 'outline'} onClick={() => handleQuickFilterSelect(filter)} data-api-unique-id='appcustomerlistview-skeleton-with-logic-r5cf5cbd5c3c8a828-s1982209760' data-api-unique-page-name='src/app/components/AppCustomerListView_skeleton_with_logic' data-api-in-loop='1'>
              {QUICK_FILTER_LABELS[filter]}
            </Button>)}
        </div>
      </header>

      {/* Results Summary */}
      <section data-api-unique-id='appcustomerlistview-skeleton-with-logic-r770d12f87965c36d-s1982209760' data-api-unique-page-name='src/app/components/AppCustomerListView_skeleton_with_logic'>
        <p data-api-unique-id='appcustomerlistview-skeleton-with-logic-r6e8916657c087529-s1982209760' data-api-unique-page-name='src/app/components/AppCustomerListView_skeleton_with_logic'>Showing {total} regulars</p>
      </section>

      {/* Main Feed Content */}
      <section data-api-unique-id='appcustomerlistview-skeleton-with-logic-r9135b8403076beca-s1982209760' data-api-unique-page-name='src/app/components/AppCustomerListView_skeleton_with_logic'>
        {loading && <div data-api-unique-id='appcustomerlistview-skeleton-with-logic-r94595da229f67320-s1982209760' data-api-unique-page-name='src/app/components/AppCustomerListView_skeleton_with_logic'>
            <p data-api-unique-id='appcustomerlistview-skeleton-with-logic-r030be4b38111db0e-s1982209760' data-api-unique-page-name='src/app/components/AppCustomerListView_skeleton_with_logic'>Loading customers...</p>
          </div>}

        {!loading && list.length === 0 && <div data-api-unique-id='appcustomerlistview-skeleton-with-logic-r4c9ce8bbcdd25556-s1982209760' data-api-unique-page-name='src/app/components/AppCustomerListView_skeleton_with_logic'>
            <p data-api-unique-id='appcustomerlistview-skeleton-with-logic-r7d6c36192b21fa1b-s1982209760' data-api-unique-page-name='src/app/components/AppCustomerListView_skeleton_with_logic'>No regulars found matching those details.</p>
            <Button onClick={handleClearAllFilters} data-api-unique-id='appcustomerlistview-skeleton-with-logic-r2543697707dc7f0e-s1982209760' data-api-unique-page-name='src/app/components/AppCustomerListView_skeleton_with_logic'>
              Clear Filters
            </Button>
          </div>}

        {!loading && list.length > 0 && <div data-api-unique-id='appcustomerlistview-skeleton-with-logic-r5d0a9198df10fc25-s1982209760' data-api-unique-page-name='src/app/components/AppCustomerListView_skeleton_with_logic'>
            {list.map((customer, index) => {
          const isRewardReady = customer.customer_loyaltyPoints >= rewardThreshold;
          return <div key={customer.customer_id} onClick={() => handleCustomerClick(customer.customer_id)} role="button" tabIndex={0} data-api-unique-id='appcustomerlistview-skeleton-with-logic-r9a0c09612d5cf013-s1982209760' data-api-unique-page-name='src/app/components/AppCustomerListView_skeleton_with_logic' data-api-in-loop='1'>
                  {/* Upper Row: Identity & Loyalty */}
                  <div data-api-unique-id='appcustomerlistview-skeleton-with-logic-r6bf7be620d751a85-s1982209760' data-api-unique-page-name='src/app/components/AppCustomerListView_skeleton_with_logic' data-api-in-loop='1'>
                    <div data-api-unique-id='appcustomerlistview-skeleton-with-logic-r69f9c87d9bc672c9-s1982209760' data-api-unique-page-name='src/app/components/AppCustomerListView_skeleton_with_logic' data-api-in-loop='1'>
                      <h2 data-api-unique-id='appcustomerlistview-skeleton-with-logic-r9778ebd023d0763c-s1982209760' data-api-unique-page-name='src/app/components/AppCustomerListView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`list-${index}-customer_name`} data-api-map-var-name='customer'>{customer.customer_name}</h2>
                      <p data-api-unique-id='appcustomerlistview-skeleton-with-logic-r3973fc3f1563cbb5-s1982209760' data-api-unique-page-name='src/app/components/AppCustomerListView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`list-${index}-customer_phone`} data-api-map-var-name='customer'>{customer.customer_phone}</p>
                    </div>
                    <div data-api-unique-id='appcustomerlistview-skeleton-with-logic-r7ca52ec2ee3dc36e-s1982209760' data-api-unique-page-name='src/app/components/AppCustomerListView_skeleton_with_logic' data-api-in-loop='1'>
                      <Badge variant={isRewardReady ? 'default' : 'secondary'} data-api-unique-id='appcustomerlistview-skeleton-with-logic-r542e08921d1c623f-s1982209760' data-api-unique-page-name='src/app/components/AppCustomerListView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`list-${index}-customer_loyaltyPoints`} data-api-map-var-name='customer'>
                        {customer.customer_loyaltyPoints} pts
                      </Badge>
                    </div>
                  </div>

                  {/* Middle Row: Contextual Rapport */}
                  <div data-api-unique-id='appcustomerlistview-skeleton-with-logic-r084b5305204c7955-s1982209760' data-api-unique-page-name='src/app/components/AppCustomerListView_skeleton_with_logic' data-api-in-loop='1'>
                    <p data-api-unique-id='appcustomerlistview-skeleton-with-logic-r28c85d06458c4590-s1982209760' data-api-unique-page-name='src/app/components/AppCustomerListView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`list-${index}-customer_visitCount`} data-api-map-var-name='customer'>{customer.customer_visitCount} visits • Last seen {formatLastVisit(customer.customer_lastVisitAt)}</p>
                  </div>

                  {/* Bottom Row: Operational Cues */}
                  <div data-api-unique-id='appcustomerlistview-skeleton-with-logic-rec49b69e908225db-s1982209760' data-api-unique-page-name='src/app/components/AppCustomerListView_skeleton_with_logic' data-api-in-loop='1'>
                    <div data-api-unique-id='appcustomerlistview-skeleton-with-logic-r3509e0e9ae709069-s1982209760' data-api-unique-page-name='src/app/components/AppCustomerListView_skeleton_with_logic' data-api-in-loop='1'>
                      {customer.customer_dietaryTags?.map(tag => <Badge key={tag} variant="outline" data-api-unique-id='appcustomerlistview-skeleton-with-logic-r402ec36f6ccfc789-s1982209760' data-api-unique-page-name='src/app/components/AppCustomerListView_skeleton_with_logic' data-api-in-loop='1'>
                          {tag.replace(/_/g, ' ')}
                        </Badge>)}
                      {customer.customer_dietaryNotesText && <span data-api-unique-id='appcustomerlistview-skeleton-with-logic-r4032e68fb9cacd5d-s1982209760' data-api-unique-page-name='src/app/components/AppCustomerListView_skeleton_with_logic' data-api-in-loop='1'>⚠️</span>}
                    </div>
                    <div data-api-unique-id='appcustomerlistview-skeleton-with-logic-r77e6865b81bbd7ff-s1982209760' data-api-unique-page-name='src/app/components/AppCustomerListView_skeleton_with_logic' data-api-in-loop='1'>
                      {customer.customer_paymentPreference ? <span title={PAYMENT_METHOD_LABELS[customer.customer_paymentPreference]} data-api-unique-id='appcustomerlistview-skeleton-with-logic-r8e7498e7e4df0c0d-s1982209760' data-api-unique-page-name='src/app/components/AppCustomerListView_skeleton_with_logic' data-api-in-loop='1'>
                          {PAYMENT_METHOD_ICONS[customer.customer_paymentPreference]}
                        </span> : null}
                    </div>
                  </div>

                  {/* Interaction Affordance */}
                  <div data-api-unique-id='appcustomerlistview-skeleton-with-logic-re2fd6ed98e6e27ce-s1982209760' data-api-unique-page-name='src/app/components/AppCustomerListView_skeleton_with_logic' data-api-in-loop='1'>
                    <span data-api-unique-id='appcustomerlistview-skeleton-with-logic-re5f1dd546a8a261b-s1982209760' data-api-unique-page-name='src/app/components/AppCustomerListView_skeleton_with_logic' data-api-in-loop='1'>›</span>
                  </div>
                </div>;
        })}
          </div>}
      </section>

      {/* Pagination Module */}
      {!loading && total > pageSize && <footer data-api-unique-id='appcustomerlistview-skeleton-with-logic-r86c29598e8e9f8f1-s1982209760' data-api-unique-page-name='src/app/components/AppCustomerListView_skeleton_with_logic'>
          <Button variant="outline" onClick={handlePrevPage} disabled={page === 1} data-api-unique-id='appcustomerlistview-skeleton-with-logic-rf424e7db59aa152a-s1982209760' data-api-unique-page-name='src/app/components/AppCustomerListView_skeleton_with_logic'>
            Previous
          </Button>
          <span data-api-unique-id='appcustomerlistview-skeleton-with-logic-r96c8b2681be848a3-s1982209760' data-api-unique-page-name='src/app/components/AppCustomerListView_skeleton_with_logic'>Page {page} of {Math.ceil(total / pageSize)}</span>
          <Button variant="outline" onClick={handleNextPage} disabled={page >= Math.ceil(total / pageSize)} data-api-unique-id='appcustomerlistview-skeleton-with-logic-r3522ad7be0cb316d-s1982209760' data-api-unique-page-name='src/app/components/AppCustomerListView_skeleton_with_logic'>
            Next
          </Button>
        </footer>}
    </main>;
}