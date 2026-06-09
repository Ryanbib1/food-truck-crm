'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { AppCustomerDetail, AppCustomerList, AppNewOrder, AppOrderDetail } from '@/app/route-params';
import { getCustomerProfile, getTheUsualBuilds, getCustomerOrderHistory } from '@/app/actions/AppCustomerDetail';
import type { PaymentPreference, OrderStatus, CustomerProfileDetail, TheUsualItem, OrderHistoryItem } from '@/app/types/AppCustomerDetail';
import { toast } from "sonner";

// ===== Enumeration Mappings =====
const PAYMENT_PREFERENCE_LABELS: Record<PaymentPreference, string> = {
  CASH: 'Cash',
  CREDIT_CARD: 'Credit Card',
  ZELLE: 'Zelle'
};
const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  TODO: 'Pending',
  IN_PROGRESS: 'Preparing',
  DONE: 'Completed',
  CANCELLED: 'Cancelled'
};

// ===== Utility functions =====
const formatDate = (isoString: string | null): string => {
  if (!isoString) return 'Never';
  try {
    return new Date(isoString).toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  } catch {
    return 'Invalid Date';
  }
};
export default function AppCustomerDetailPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const {
    customerId
  } = AppCustomerDetail.getParams(searchParams);

  // ===== State =====
  const [isProfileLoading, setIsProfileLoading] = useState(true);
  const [profile, setProfile] = useState<CustomerProfileDetail | null>(null);
  const [usuals, setUsuals] = useState<TheUsualItem[]>([]);
  const [isHistoryLoading, setIsHistoryLoading] = useState(true);
  const [historyList, setHistoryList] = useState<OrderHistoryItem[]>([]);
  const [historyTotal, setHistoryTotal] = useState(0);
  const [historyPage, setHistoryPage] = useState(1);
  const historyPageSize = 10;

  // ===== Effects =====
  useEffect(() => {
    if (!customerId) {
      toast.error('No customer specified. Redirecting to list.');
      AppCustomerList.navigateToDefaultList(router);
    }
  }, [customerId, router]);
  const loadProfileData = useCallback(async () => {
    if (!customerId) return;
    try {
      setIsProfileLoading(true);
      const [profileRes, usualsRes] = await Promise.all([getCustomerProfile({
        customerId
      }), getTheUsualBuilds({
        customerId
      })]);
      setProfile(profileRes.profile);
      setUsuals(usualsRes.list);
    } catch (error) {
      console.error(error);
    } finally {
      setIsProfileLoading(false);
    }
  }, [customerId]);
  const loadHistoryData = useCallback(async (pageToLoad: number) => {
    if (!customerId) return;
    try {
      setIsHistoryLoading(true);
      const historyRes = await getCustomerOrderHistory({
        customerId,
        page: pageToLoad,
        pageSize: historyPageSize
      });
      setHistoryList(historyRes.list);
      setHistoryTotal(historyRes.total);
    } catch (error) {
      console.error(error);
    } finally {
      setIsHistoryLoading(false);
    }
  }, [customerId, historyPageSize]);
  useEffect(() => {
    if (customerId) {
      loadProfileData();
    }
  }, [customerId, loadProfileData]);
  useEffect(() => {
    if (customerId) {
      loadHistoryData(historyPage);
    }
  }, [customerId, historyPage, loadHistoryData]);

  // ===== Derived State =====
  const totalHistoryPages = useMemo(() => {
    return Math.max(1, Math.ceil(historyTotal / historyPageSize));
  }, [historyTotal, historyPageSize]);

  // ===== Handlers =====
  const handleReorder = useCallback((reorderFromOrderId: string) => {
    AppNewOrder.navigateForReorder(router, {
      reorderFromOrderId
    });
  }, [router]);
  const handleViewReceipt = useCallback((orderId: string) => {
    AppOrderDetail.navigateToDetail(router, {
      orderId
    });
  }, [router]);
  const handlePrevPage = useCallback(() => {
    setHistoryPage(prev => Math.max(1, prev - 1));
  }, []);
  const handleNextPage = useCallback(() => {
    setHistoryPage(prev => Math.min(totalHistoryPages, prev + 1));
  }, [totalHistoryPages]);

  // ===== Render Helpers =====
  if (!customerId) return null;
  if (isProfileLoading) {
    return <main data-api-unique-id='appcustomerdetailview-skeleton-with-logic-r851363e4eb03a98a-s3309502392' data-api-unique-page-name='src/app/components/AppCustomerDetailView_skeleton_with_logic'>
        <div data-api-unique-id='appcustomerdetailview-skeleton-with-logic-ra85bfe0f55f83038-s3309502392' data-api-unique-page-name='src/app/components/AppCustomerDetailView_skeleton_with_logic'>Loading customer profile...</div>
      </main>;
  }
  if (!profile && !isProfileLoading) {
    return <main data-api-unique-id='appcustomerdetailview-skeleton-with-logic-r8498904c2626b377-s3309502392' data-api-unique-page-name='src/app/components/AppCustomerDetailView_skeleton_with_logic'>
        <div data-api-unique-id='appcustomerdetailview-skeleton-with-logic-rf695f8a840e700d4-s3309502392' data-api-unique-page-name='src/app/components/AppCustomerDetailView_skeleton_with_logic'>Customer not found or access denied.</div>
      </main>;
  }
  return <main data-api-unique-id='appcustomerdetailview-skeleton-with-logic-r941b6504093a0dc5-s3309502392' data-api-unique-page-name='src/app/components/AppCustomerDetailView_skeleton_with_logic'>
      {/* 1. Customer Identity Card */}
      <section data-api-unique-id='appcustomerdetailview-skeleton-with-logic-r10fb080621471939-s3309502392' data-api-unique-page-name='src/app/components/AppCustomerDetailView_skeleton_with_logic'>
        <header data-api-unique-id='appcustomerdetailview-skeleton-with-logic-r26472bc52ccfa85c-s3309502392' data-api-unique-page-name='src/app/components/AppCustomerDetailView_skeleton_with_logic'>
          <h2 data-api-unique-id='appcustomerdetailview-skeleton-with-logic-r319ab2bc8254c879-s3309502392' data-api-unique-page-name='src/app/components/AppCustomerDetailView_skeleton_with_logic'>{profile?.name}</h2>
          <div data-api-unique-id='appcustomerdetailview-skeleton-with-logic-rff378ae167efc5f6-s3309502392' data-api-unique-page-name='src/app/components/AppCustomerDetailView_skeleton_with_logic'>
            <span data-api-unique-id='appcustomerdetailview-skeleton-with-logic-rf3350af41204b3d4-s3309502392' data-api-unique-page-name='src/app/components/AppCustomerDetailView_skeleton_with_logic'>{profile?.phone}</span>
            {profile?.email && <span data-api-unique-id='appcustomerdetailview-skeleton-with-logic-r4a8173b346c1afbd-s3309502392' data-api-unique-page-name='src/app/components/AppCustomerDetailView_skeleton_with_logic'> | {profile.email}</span>}
          </div>
        </header>

        <div data-api-unique-id='appcustomerdetailview-skeleton-with-logic-r841586ad4d75bbe8-s3309502392' data-api-unique-page-name='src/app/components/AppCustomerDetailView_skeleton_with_logic'>
          <article data-api-unique-id='appcustomerdetailview-skeleton-with-logic-redd06018b127db34-s3309502392' data-api-unique-page-name='src/app/components/AppCustomerDetailView_skeleton_with_logic'>
            <p data-api-unique-id='appcustomerdetailview-skeleton-with-logic-ra887106241f49f9b-s3309502392' data-api-unique-page-name='src/app/components/AppCustomerDetailView_skeleton_with_logic'>Total Visits</p>
            <strong data-api-unique-id='appcustomerdetailview-skeleton-with-logic-rbc6efa3c20c4990c-s3309502392' data-api-unique-page-name='src/app/components/AppCustomerDetailView_skeleton_with_logic'>{profile?.visitCount}</strong>
          </article>
          <article data-api-unique-id='appcustomerdetailview-skeleton-with-logic-r3d0f08545162d64b-s3309502392' data-api-unique-page-name='src/app/components/AppCustomerDetailView_skeleton_with_logic'>
            <p data-api-unique-id='appcustomerdetailview-skeleton-with-logic-r2ef91385e1b31648-s3309502392' data-api-unique-page-name='src/app/components/AppCustomerDetailView_skeleton_with_logic'>Last seen</p>
            <strong data-api-unique-id='appcustomerdetailview-skeleton-with-logic-r7f9087063bed9b17-s3309502392' data-api-unique-page-name='src/app/components/AppCustomerDetailView_skeleton_with_logic'>{formatDate(profile?.lastVisitAt ?? null)}</strong>
          </article>
          <article data-api-unique-id='appcustomerdetailview-skeleton-with-logic-r47da1342e317e3a2-s3309502392' data-api-unique-page-name='src/app/components/AppCustomerDetailView_skeleton_with_logic'>
            <p data-api-unique-id='appcustomerdetailview-skeleton-with-logic-r5fdc20fd00c6ad8a-s3309502392' data-api-unique-page-name='src/app/components/AppCustomerDetailView_skeleton_with_logic'>Payment Pref.</p>
            <strong data-api-unique-id='appcustomerdetailview-skeleton-with-logic-r60ab60b392ee29a1-s3309502392' data-api-unique-page-name='src/app/components/AppCustomerDetailView_skeleton_with_logic'>
              {profile?.paymentPreference ? PAYMENT_PREFERENCE_LABELS[profile.paymentPreference] : 'None'}
            </strong>
          </article>
        </div>
      </section>

      {/* 2. Dietary & Prep Alerts */}
      {(profile?.dietaryTags && profile.dietaryTags.length > 0 || profile?.dietaryNotesText) && <section data-api-unique-id='appcustomerdetailview-skeleton-with-logic-r3c639b807675d242-s3309502392' data-api-unique-page-name='src/app/components/AppCustomerDetailView_skeleton_with_logic'>
          <header data-api-unique-id='appcustomerdetailview-skeleton-with-logic-r8789dbf88e9a2079-s3309502392' data-api-unique-page-name='src/app/components/AppCustomerDetailView_skeleton_with_logic'>
            <h3 data-api-unique-id='appcustomerdetailview-skeleton-with-logic-rd18fa0fd7b5b2e28-s3309502392' data-api-unique-page-name='src/app/components/AppCustomerDetailView_skeleton_with_logic'>Dietary Notes</h3>
          </header>
          <div data-api-unique-id='appcustomerdetailview-skeleton-with-logic-rc45f1a35c871bdc9-s3309502392' data-api-unique-page-name='src/app/components/AppCustomerDetailView_skeleton_with_logic'>
            {profile?.dietaryTags && profile.dietaryTags.length > 0 && <ul data-api-unique-id='appcustomerdetailview-skeleton-with-logic-r7e299d4bcd031a7c-s3309502392' data-api-unique-page-name='src/app/components/AppCustomerDetailView_skeleton_with_logic'>
                {profile.dietaryTags.map((tag, index) => <li key={tag} data-api-unique-id='appcustomerdetailview-skeleton-with-logic-r8d14f3a067b22d02-s3309502392' data-api-unique-page-name='src/app/components/AppCustomerDetailView_skeleton_with_logic' data-api-in-loop='1'>{tag.replace(/_/g, ' ')}</li>)}
              </ul>}
            {profile?.dietaryNotesText && <p data-api-unique-id='appcustomerdetailview-skeleton-with-logic-r8bda331355cc26bf-s3309502392' data-api-unique-page-name='src/app/components/AppCustomerDetailView_skeleton_with_logic'>{profile.dietaryNotesText}</p>}
          </div>
        </section>}

      {/* 3. Loyalty Progress */}
      {profile?.loyaltyInfo && <section data-api-unique-id='appcustomerdetailview-skeleton-with-logic-rdd14dad853177692-s3309502392' data-api-unique-page-name='src/app/components/AppCustomerDetailView_skeleton_with_logic'>
          <header data-api-unique-id='appcustomerdetailview-skeleton-with-logic-r31379bcd82fc4172-s3309502392' data-api-unique-page-name='src/app/components/AppCustomerDetailView_skeleton_with_logic'>
            <h3 data-api-unique-id='appcustomerdetailview-skeleton-with-logic-rd1096654fbfbc048-s3309502392' data-api-unique-page-name='src/app/components/AppCustomerDetailView_skeleton_with_logic'>Loyalty Programme</h3>
            <strong data-api-unique-id='appcustomerdetailview-skeleton-with-logic-ra03bb8d548914c22-s3309502392' data-api-unique-page-name='src/app/components/AppCustomerDetailView_skeleton_with_logic'>{profile.loyaltyPoints} Points</strong>
          </header>
          
          <div data-api-unique-id='appcustomerdetailview-skeleton-with-logic-r7e35c85988de57ee-s3309502392' data-api-unique-page-name='src/app/components/AppCustomerDetailView_skeleton_with_logic'>
            {profile.loyaltyInfo.isRedeemable ? <div data-api-unique-id='appcustomerdetailview-skeleton-with-logic-rd5eb307e13f94991-s3309502392' data-api-unique-page-name='src/app/components/AppCustomerDetailView_skeleton_with_logic'>
                <strong data-api-unique-id='appcustomerdetailview-skeleton-with-logic-rf1bfa78cbb81a029-s3309502392' data-api-unique-page-name='src/app/components/AppCustomerDetailView_skeleton_with_logic'>Reward Ready to Claim!</strong>
                <p data-api-unique-id='appcustomerdetailview-skeleton-with-logic-r13f9f6b38ab9d894-s3309502392' data-api-unique-page-name='src/app/components/AppCustomerDetailView_skeleton_with_logic'>{profile.loyaltyInfo.rewardDescription}</p>
              </div> : <p data-api-unique-id='appcustomerdetailview-skeleton-with-logic-rc65dc188a3a23acd-s3309502392' data-api-unique-page-name='src/app/components/AppCustomerDetailView_skeleton_with_logic'>{profile.loyaltyInfo.pointsToNextReward} orders away from a Free Premium Topping!</p>}
          </div>

          <div data-api-unique-id='appcustomerdetailview-skeleton-with-logic-rfd57f01f01d73eff-s3309502392' data-api-unique-page-name='src/app/components/AppCustomerDetailView_skeleton_with_logic'>
            {Array.from({
          length: Math.min(profile.loyaltyInfo.rewardPointsCost, 12)
        }).map((_, index) => <span key={index} aria-label={index < profile.loyaltyPoints ? 'Earned point' : 'Empty slot'} data-api-unique-id='appcustomerdetailview-skeleton-with-logic-rddcd6440ec83e6a1-s3309502392' data-api-unique-page-name='src/app/components/AppCustomerDetailView_skeleton_with_logic' data-api-in-loop='1'>
                {index < profile.loyaltyPoints ? '★' : '☆'}
              </span>)}
            {profile.loyaltyInfo.rewardPointsCost > 12 && <span data-api-unique-id='appcustomerdetailview-skeleton-with-logic-ree61b7e39a656cee-s3309502392' data-api-unique-page-name='src/app/components/AppCustomerDetailView_skeleton_with_logic'>...</span>}
          </div>
        </section>}

      {/* 4. "The Usual" */}
      {usuals.length > 0 && <section data-api-unique-id='appcustomerdetailview-skeleton-with-logic-r5a3c48ff7f78aad6-s3309502392' data-api-unique-page-name='src/app/components/AppCustomerDetailView_skeleton_with_logic'>
          <header data-api-unique-id='appcustomerdetailview-skeleton-with-logic-r0591ef7106470d8c-s3309502392' data-api-unique-page-name='src/app/components/AppCustomerDetailView_skeleton_with_logic'>
            <h3 data-api-unique-id='appcustomerdetailview-skeleton-with-logic-r21c21d7be567e84f-s3309502392' data-api-unique-page-name='src/app/components/AppCustomerDetailView_skeleton_with_logic'>The Usual</h3>
          </header>
          <div data-api-unique-id='appcustomerdetailview-skeleton-with-logic-r480b6134c3f8b290-s3309502392' data-api-unique-page-name='src/app/components/AppCustomerDetailView_skeleton_with_logic'>
            {usuals.map((usual, index) => <article key={usual.orderId} data-api-unique-id='appcustomerdetailview-skeleton-with-logic-r9c45939571f3c188-s3309502392' data-api-unique-page-name='src/app/components/AppCustomerDetailView_skeleton_with_logic' data-api-in-loop='1'>
                <header data-api-unique-id='appcustomerdetailview-skeleton-with-logic-r7ef37ea1492c9693-s3309502392' data-api-unique-page-name='src/app/components/AppCustomerDetailView_skeleton_with_logic' data-api-in-loop='1'>
                  <h4 data-api-unique-id='appcustomerdetailview-skeleton-with-logic-r0988967b999ea904-s3309502392' data-api-unique-page-name='src/app/components/AppCustomerDetailView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`usuals-${index}-buildTitle`} data-api-map-var-name='usual'>{usual.buildTitle}</h4>
                </header>
                <p data-api-unique-id='appcustomerdetailview-skeleton-with-logic-r14423becbd5fa348-s3309502392' data-api-unique-page-name='src/app/components/AppCustomerDetailView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`usuals-${index}-ingredientsDesc`} data-api-map-var-name='usual'>{usual.ingredientsDesc}</p>
                <button onClick={() => handleReorder(usual.orderId)} data-api-unique-id='appcustomerdetailview-skeleton-with-logic-r4d1783e163a9063d-s3309502392' data-api-unique-page-name='src/app/components/AppCustomerDetailView_skeleton_with_logic' data-api-in-loop='1'>
                  1-Tap Reorder
                </button>
              </article>)}
          </div>
        </section>}

      {/* 5. Order History Timeline */}
      <section data-api-unique-id='appcustomerdetailview-skeleton-with-logic-r335c50a946e47952-s3309502392' data-api-unique-page-name='src/app/components/AppCustomerDetailView_skeleton_with_logic'>
        <header data-api-unique-id='appcustomerdetailview-skeleton-with-logic-rc2fe7bcea8e9e643-s3309502392' data-api-unique-page-name='src/app/components/AppCustomerDetailView_skeleton_with_logic'>
          <h3 data-api-unique-id='appcustomerdetailview-skeleton-with-logic-raeb2cd81a6b1796f-s3309502392' data-api-unique-page-name='src/app/components/AppCustomerDetailView_skeleton_with_logic'>Recent Orders</h3>
        </header>
        
        {isHistoryLoading ? <div data-api-unique-id='appcustomerdetailview-skeleton-with-logic-rd8ebfff1054c1df5-s3309502392' data-api-unique-page-name='src/app/components/AppCustomerDetailView_skeleton_with_logic'>Loading order history...</div> : historyList.length === 0 ? <div data-api-unique-id='appcustomerdetailview-skeleton-with-logic-re4c7292241fb5146-s3309502392' data-api-unique-page-name='src/app/components/AppCustomerDetailView_skeleton_with_logic'>No past orders found.</div> : <div data-api-unique-id='appcustomerdetailview-skeleton-with-logic-r4f67fb8a71ab4ca7-s3309502392' data-api-unique-page-name='src/app/components/AppCustomerDetailView_skeleton_with_logic'>
            <ul data-api-unique-id='appcustomerdetailview-skeleton-with-logic-rab75ae68ca15ac52-s3309502392' data-api-unique-page-name='src/app/components/AppCustomerDetailView_skeleton_with_logic'>
              {historyList.map((order, index) => <li key={order.id} data-api-unique-id='appcustomerdetailview-skeleton-with-logic-r60bb112a162383f7-s3309502392' data-api-unique-page-name='src/app/components/AppCustomerDetailView_skeleton_with_logic' data-api-in-loop='1'>
                  <div data-api-unique-id='appcustomerdetailview-skeleton-with-logic-r0be51dc9b5cab6cc-s3309502392' data-api-unique-page-name='src/app/components/AppCustomerDetailView_skeleton_with_logic' data-api-in-loop='1'>
                    <time dateTime={order.createdAt} data-api-unique-id='appcustomerdetailview-skeleton-with-logic-rdc99f94babe1dddf-s3309502392' data-api-unique-page-name='src/app/components/AppCustomerDetailView_skeleton_with_logic' data-api-in-loop='1'>{formatDate(order.createdAt)}</time>
                    <span data-api-unique-id='appcustomerdetailview-skeleton-with-logic-r1e541b780025673c-s3309502392' data-api-unique-page-name='src/app/components/AppCustomerDetailView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`historyList-${index}-orderNumber`} data-api-map-var-name='order'>{order.orderNumber}</span>
                    <span data-api-unique-id='appcustomerdetailview-skeleton-with-logic-raf322e8bdd8c5c06-s3309502392' data-api-unique-page-name='src/app/components/AppCustomerDetailView_skeleton_with_logic' data-api-in-loop='1'>£{order.totalPrice.toFixed(2)}</span>
                    <span data-api-unique-id='appcustomerdetailview-skeleton-with-logic-r67d4cb47fd110043-s3309502392' data-api-unique-page-name='src/app/components/AppCustomerDetailView_skeleton_with_logic' data-api-in-loop='1'>{ORDER_STATUS_LABELS[order.status]}</span>
                  </div>
                  <div data-api-unique-id='appcustomerdetailview-skeleton-with-logic-rbd8394ec4118c7af-s3309502392' data-api-unique-page-name='src/app/components/AppCustomerDetailView_skeleton_with_logic' data-api-in-loop='1'>
                    <strong data-api-unique-id='appcustomerdetailview-skeleton-with-logic-rf972d99953955354-s3309502392' data-api-unique-page-name='src/app/components/AppCustomerDetailView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`historyList-${index}-buildTitle`} data-api-map-var-name='order'>{order.buildTitle}</strong>
                    {order.loyaltyPointsEarned > 0 && <small data-api-unique-id='appcustomerdetailview-skeleton-with-logic-r2e4e0a46aa8c87d7-s3309502392' data-api-unique-page-name='src/app/components/AppCustomerDetailView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`historyList-${index}-loyaltyPointsEarned`} data-api-map-var-name='order'>Earned {order.loyaltyPointsEarned} pts</small>}
                    {order.loyaltyPointsRedeemed > 0 && <small data-api-unique-id='appcustomerdetailview-skeleton-with-logic-rb94a37144843f7ae-s3309502392' data-api-unique-page-name='src/app/components/AppCustomerDetailView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`historyList-${index}-loyaltyPointsRedeemed`} data-api-map-var-name='order'>Used {order.loyaltyPointsRedeemed} pts</small>}
                  </div>
                  <div data-api-unique-id='appcustomerdetailview-skeleton-with-logic-r532c48c8bb37795e-s3309502392' data-api-unique-page-name='src/app/components/AppCustomerDetailView_skeleton_with_logic' data-api-in-loop='1'>
                    <button onClick={() => handleReorder(order.id)} data-api-unique-id='appcustomerdetailview-skeleton-with-logic-r92e0ae478bd319c4-s3309502392' data-api-unique-page-name='src/app/components/AppCustomerDetailView_skeleton_with_logic' data-api-in-loop='1'>Clone</button>
                    <button onClick={() => handleViewReceipt(order.id)} data-api-unique-id='appcustomerdetailview-skeleton-with-logic-r1c9f391b9c3055bc-s3309502392' data-api-unique-page-name='src/app/components/AppCustomerDetailView_skeleton_with_logic' data-api-in-loop='1'>Receipt</button>
                  </div>
                </li>)}
            </ul>

            {historyTotal > historyPageSize && <nav aria-label="Order history pagination" data-api-unique-id='appcustomerdetailview-skeleton-with-logic-rcfbbec0046eb4e74-s3309502392' data-api-unique-page-name='src/app/components/AppCustomerDetailView_skeleton_with_logic'>
                <button onClick={handlePrevPage} disabled={historyPage <= 1} data-api-unique-id='appcustomerdetailview-skeleton-with-logic-r35a1de8ba5d86f2e-s3309502392' data-api-unique-page-name='src/app/components/AppCustomerDetailView_skeleton_with_logic'>
                  Previous
                </button>
                <span data-api-unique-id='appcustomerdetailview-skeleton-with-logic-r3e351231af9d4be7-s3309502392' data-api-unique-page-name='src/app/components/AppCustomerDetailView_skeleton_with_logic'>
                  Page {historyPage} of {totalHistoryPages}
                </span>
                <button onClick={handleNextPage} disabled={historyPage >= totalHistoryPages} data-api-unique-id='appcustomerdetailview-skeleton-with-logic-r67dca6f1eebb22c6-s3309502392' data-api-unique-page-name='src/app/components/AppCustomerDetailView_skeleton_with_logic'>
                  Next
                </button>
              </nav>}
          </div>}
      </section>
    </main>;
}