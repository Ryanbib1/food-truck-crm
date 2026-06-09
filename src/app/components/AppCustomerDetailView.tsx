'use client';

import React from 'react';
import { User, Phone, Mail, History, Star, AlertCircle, ChevronLeft, ChevronRight, Receipt, RotateCcw, UtensilsCrossed } from 'lucide-react';
import type { AppCustomerDetailState, AppCustomerDetailHandlers } from '@/app/hooks/useAppCustomerDetail';
import type { OrderStatus as AppOrderStatus } from '@/app/types/AppCustomerDetail';
import { MobileButton } from '@/components/ui/mobileButton';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import EditableImg from '@/@base/EditableImg';
interface Props {
  state: AppCustomerDetailState;
  handlers: AppCustomerDetailHandlers;
}
type CustomerProfileWithLatestNeed = NonNullable<AppCustomerDetailState['profile']> & {
  latestActionableNeed?: string | null;
};

// ===== Enumeration Mappings =====
const PAYMENT_PREFERENCE_LABELS: Record<string, string> = {
  CASH: 'Cash',
  CREDIT_CARD: 'Card',
  ZELLE: 'Zelle'
};
const ORDER_STATUS_CONFIG: Record<AppOrderStatus, {
  label: string;
  color: string;
}> = {
  TODO: {
    label: 'Pending',
    color: 'bg-accent/20 text-accent'
  },
  IN_PROGRESS: {
    label: 'Preparing',
    color: 'bg-primary/20 text-primary'
  },
  DONE: {
    label: 'Completed',
    color: 'bg-secondary-foreground/10 text-secondary-foreground'
  },
  CANCELLED: {
    label: 'Cancelled',
    color: 'bg-destructive/10 text-destructive'
  }
};
export const AppCustomerDetailView = ({
  state,
  handlers
}: Props) => {
  const {
    customerId,
    isProfileLoading,
    profile,
    usuals,
    isHistoryLoading,
    historyList,
    historyTotal,
    historyPage,
    totalHistoryPages
  } = state;
  const {
    handleReorder,
    handleViewReceipt,
    handlePrevPage,
    handleNextPage,
    formatDate
  } = handlers;
  if (!customerId) return null;

  // --- Loading State ---
  if (isProfileLoading) {
    return <main className="flex flex-col items-center justify-center min-h-[60vh] p-6 space-y-4" data-api-unique-id='appcustomerdetailview-r9d3a4fc491ae2fb3-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView'>
        <div className="animate-float-gentle" data-api-unique-id='appcustomerdetailview-r1d31306e8921efd0-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView'>
          <div className="icon-pill" data-api-unique-id='appcustomerdetailview-rd9049ecc6609c8d6-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView'>
            <User className="size-8" data-api-unique-id='appcustomerdetailview-r2d90d6651702039d-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView' />
          </div>
        </div>
        <p className="text-h3 text-foreground animate-pulse" data-api-unique-id='appcustomerdetailview-r402821ff6c37b18c-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView'>Loading profileData...</p>
      </main>;
  }

  // --- Empty / Not Found State ---
  if (!profile && !isProfileLoading) {
    return <main className="flex flex-col items-center justify-center min-h-[80vh] p-6 text-center" data-api-unique-id='appcustomerdetailview-re046182b62deb7f6-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView'>
        <div className="icon-pill mb-6 bg-muted text-muted-foreground" data-api-unique-id='appcustomerdetailview-r4e80d0c59eb2a149-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView'>
          <AlertCircle className="size-8" data-api-unique-id='appcustomerdetailview-r92a49524ba571280-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView' />
        </div>
        <h2 className="text-h2 mb-2" data-api-unique-id='appcustomerdetailview-r9aa93af62aeebb97-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView'>Customer Not Found</h2>
        <p className="text-body text-muted-foreground max-w-[20rem]" data-api-unique-id='appcustomerdetailview-rf1e4f3e145c85b51-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView'>
          We couldn't find this customer profileData. It might have been removed or access is restricted.
        </p>
      </main>;
  }
  const profileData = profile as CustomerProfileWithLatestNeed;
  return <main className="flex flex-col min-h-full pb-10 bg-background overflow-y-auto no-scrollbar" data-api-unique-id='appcustomerdetailview-rc91423662325b21b-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView'>
      {/* 1. Customer Identity Hero */}
      <section data-controller-name="Customer Header" className="relative pt-12 pb-6 px-4 bg-gradient-to-b from-secondary/30 to-background" data-api-unique-id='appcustomerdetailview-re1195a4efb8ff591-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView'>
        <div className="flex flex-col items-center text-center space-y-3" data-api-unique-id='appcustomerdetailview-ra4b3f1d3ad07ded0-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView'>
          <div className="icon-pill ring-4 ring-card shadow-xl" data-api-unique-id='appcustomerdetailview-rfe43eef85e6e2f56-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView'>
            <User className="size-8" data-api-unique-id='appcustomerdetailview-ra527bdae6d58c4eb-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView' />
          </div>
          <div className="space-y-1" data-api-unique-id='appcustomerdetailview-r1670d0378aa8fe62-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView'>
            <h1 className="text-h2 truncate max-w-[90vw]" data-api-unique-id='appcustomerdetailview-re800383dff991f00-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView'>{profileData.name}</h1>
            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-caption text-muted-foreground" data-api-unique-id='appcustomerdetailview-rc085f6f1772e23f3-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView'>
              <span className="flex items-center gap-1" data-api-unique-id='appcustomerdetailview-r04eb35de3c0412b0-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView'>
                <Phone className="size-3.5" data-api-unique-id='appcustomerdetailview-r6b61b1d421f5e1cd-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView' />
                {profileData.phone}
              </span>
              {profileData.email && <span className="flex items-center gap-1 truncate max-w-[150px]" data-api-unique-id='appcustomerdetailview-ra7acdae2fa953ebb-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView'>
                  <Mail className="size-3.5" data-api-unique-id='appcustomerdetailview-ra1bda0bf0b6868f3-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView' />
                  {profileData.email}
                </span>}
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-3 mt-8" data-api-unique-id='appcustomerdetailview-ra9c81b03fc0d8bb9-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView'>
          <Card className="gap-0 bg-card/50 border-none shadow-sm" data-api-unique-id='appcustomerdetailview-r55e353ec818b80f2-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView'>
            <CardContent className="px-3 py-4 flex flex-col items-center justify-center text-center" data-api-unique-id='appcustomerdetailview-r0cac8eef31668152-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView'>
              <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-1" data-api-unique-id='appcustomerdetailview-r6a73a4735beea496-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView'>Visits</span>
              <span className="text-h3 text-primary" data-api-unique-id='appcustomerdetailview-r5dfaa7805b3ba55a-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView'>{profileData.visitCount}</span>
            </CardContent>
          </Card>
          <Card className="gap-0 bg-card/50 border-none shadow-sm" data-api-unique-id='appcustomerdetailview-r3ca3b427cde95129-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView'>
            <CardContent className="px-3 py-4 flex flex-col items-center justify-center text-center" data-api-unique-id='appcustomerdetailview-r2fb19363899e68c4-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView'>
              <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-1" data-api-unique-id='appcustomerdetailview-rd76acc3a82714a89-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView'>Last Seen</span>
              <span className="text-caption truncate w-full" data-api-unique-id='appcustomerdetailview-re25d4329f3bf693c-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView'>
                {profileData.lastVisitAt ? formatDate(profileData.lastVisitAt).split(',')[0] : 'Never'}
              </span>
            </CardContent>
          </Card>
          <Card className="gap-0 bg-card/50 border-none shadow-sm" data-api-unique-id='appcustomerdetailview-r2be37a9ad36f6d23-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView'>
            <CardContent className="px-3 py-4 flex flex-col items-center justify-center text-center" data-api-unique-id='appcustomerdetailview-r66adf72d0b12b822-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView'>
              <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-1" data-api-unique-id='appcustomerdetailview-r10d1232f6b746d46-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView'>Payment</span>
              <span className="text-caption truncate w-full" data-api-unique-id='appcustomerdetailview-r82a43a8bbc1d0f5d-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView'>
                {profileData.paymentPreference ? PAYMENT_PREFERENCE_LABELS[profileData.paymentPreference] : 'N/A'}
              </span>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* 2. Dietary Alerts - Only shows if relevant */}
      {/* 2. Dietary Alerts - Only shows if relevant */}
      {(profileData.dietaryTags && profileData.dietaryTags.length > 0 || profileData.dietaryNotesText || profileData.latestActionableNeed) && <section data-controller-name="Dietary Alerts" className="px-4 py-4" data-api-unique-id='appcustomerdetailview-rea7f691fd6ca1f49-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView'>
          <div className="bg-destructive/5 border-2 border-destructive/20 rounded-lg p-4 space-y-3" data-api-unique-id='appcustomerdetailview-rbd14dc4d58063a8f-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView'>
            <div className="flex items-center gap-2 text-destructive" data-api-unique-id='appcustomerdetailview-ra2fc686e19732a4e-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView'>
              <AlertCircle className="size-5" data-api-unique-id='appcustomerdetailview-rc312f9f3ff23ae48-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView' />
              <h3 className="text-h3 text-lg" data-api-unique-id='appcustomerdetailview-rdf6d276fd19e6875-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView'>Dietary Notes</h3>
            </div>

            <div className="flex flex-wrap gap-2" data-api-unique-id='appcustomerdetailview-r10c34b6c84adc779-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView'>
              {profileData.latestActionableNeed && <Badge className="bg-accent text-accent-foreground border-accent text-xs py-1 rounded-full font-bold shadow-sm" data-api-unique-id='appcustomerdetailview-r4b8427544e4de679-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView'>
                  Recent Need: {profileData.latestActionableNeed}
                </Badge>}
              {profileData.dietaryTags && profileData.dietaryTags.map((tag, index) => <Badge key={tag} variant="outline" className="bg-destructive/10 border-destructive/30 text-destructive text-xs py-1 rounded-full" data-api-unique-id='appcustomerdetailview-r503650280793349c-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView' data-api-in-loop='1'>
                    {tag.replace(/_/g, ' ')}
                  </Badge>)}
            </div>

            {profileData.dietaryNotesText && <p className="text-body text-sm text-destructive/80 leading-relaxed italic" data-api-unique-id='appcustomerdetailview-r3ff04b58bc1e860a-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView'>
                "{profileData.dietaryNotesText}"
              </p>}
          </div>
        </section>}
      {/* 3. Loyalty Progress */}
      {profileData.loyaltyInfo && <section data-controller-name="Loyalty Programme" className="px-4 py-4" data-api-unique-id='appcustomerdetailview-r87f47eaecd0d1bbb-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView'>
          <Card className="gap-0 card-feature overflow-hidden" data-api-unique-id='appcustomerdetailview-rc691e2a3d4e7f601-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView'>
            <CardContent className="px-4 py-6" data-api-unique-id='appcustomerdetailview-r8ed59534d25253ec-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView'>
              <div className="flex justify-between items-start mb-4" data-api-unique-id='appcustomerdetailview-r7822607b6999ee38-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView'>
                <div className="space-y-1" data-api-unique-id='appcustomerdetailview-r439f81c5842f6981-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView'>
                  <h3 className="text-h3" data-api-unique-id='appcustomerdetailview-rdf5cee7e1f0435a8-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView'>Loyalty Card</h3>
                  <p className="text-caption text-muted-foreground" data-api-unique-id='appcustomerdetailview-r02a85af4bf303ebb-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView'>Collect stamps for free toppings</p>
                </div>
                <div className="bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-bold shadow-sm" data-api-unique-id='appcustomerdetailview-r1a1f92b461c2ee5b-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView'>
                  {profileData.loyaltyPoints} Pts
                </div>
              </div>

              {/* Stamp Grid */}
              <div className="grid grid-cols-6 gap-3 mb-6" data-api-unique-id='appcustomerdetailview-r27cc504c7d0988d4-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView'>
                {Array.from({
              length: 12
            }).map((_, index) => {
              const isEarned = index < (profileData.loyaltyPoints ?? 0);
              const isTarget = index === (profileData.loyaltyInfo?.rewardPointsCost ?? 0) - 1;
              return <div key={index} className={`aspect-square rounded-full flex items-center justify-center border-2 transition-all duration-500 ${isEarned ? 'bg-primary border-primary text-primary-foreground shadow-md' : 'bg-muted border-dashed border-border text-muted-foreground/30'} ${isTarget && !isEarned ? 'animate-pulse border-accent/50' : ''}`} data-api-unique-id='appcustomerdetailview-r82dacc4247047c03-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView' data-api-in-loop='1'>
                      {isEarned ? <Star className="size-5 fill-current" data-api-unique-id='appcustomerdetailview-r9ec6b6f89c813c83-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView' data-api-in-loop='1' /> : <span className="text-xs font-bold" data-api-unique-id='appcustomerdetailview-r6e1b585c66a05602-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView' data-api-in-loop='1'>{index + 1}</span>}
                    </div>;
            })}
              </div>

              <div className="p-4 rounded-xl bg-secondary/50 border-2 border-secondary" data-api-unique-id='appcustomerdetailview-r677ee053e998f484-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView'>
                {profileData.loyaltyInfo.isRedeemable ? <div className="flex items-center gap-3" data-api-unique-id='appcustomerdetailview-rc44cb5c92b6c5d1a-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView'>
                    <div className="size-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground animate-bounce" data-api-unique-id='appcustomerdetailview-raf0e066e5d030341-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView'>
                      <Star className="size-6 fill-current" data-api-unique-id='appcustomerdetailview-rf70f498d198a41c1-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView' />
                    </div>
                    <div data-api-unique-id='appcustomerdetailview-ra4e2af4b1c34af07-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView'>
                      <p className="font-bold text-secondary-foreground" data-api-unique-id='appcustomerdetailview-r52763130192caaa6-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView'>Reward Ready!</p>
                      <p className="text-xs text-secondary-foreground/80 line-clamp-1" data-api-unique-id='appcustomerdetailview-r87439e9d2d686f0d-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView'>{profileData.loyaltyInfo.rewardDescription}</p>
                    </div>
                  </div> : <div className="flex items-center gap-3" data-api-unique-id='appcustomerdetailview-r3b1bb97c3163e3f6-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView'>
                    <div className="size-10 rounded-full bg-muted flex items-center justify-center text-muted-foreground" data-api-unique-id='appcustomerdetailview-rf3f2549f97c296da-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView'>
                      <UtensilsCrossed className="size-5" data-api-unique-id='appcustomerdetailview-r54066997f4e99b45-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView' />
                    </div>
                    <p className="text-sm font-medium text-secondary-foreground" data-api-unique-id='appcustomerdetailview-rff47200d8988018f-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView'>
                      <span className="font-bold text-primary" data-api-unique-id='appcustomerdetailview-r0188edf336685e78-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView'>{profileData.loyaltyInfo.pointsToNextReward}</span> more orders to your next reward!
                    </p>
                  </div>}
              </div>
            </CardContent>
          </Card>
        </section>}

      {/* 4. "The Usual" */}
      {usuals.length > 0 && <section data-controller-name="Favourite Orders" className="px-4 py-4 space-y-4" data-api-unique-id='appcustomerdetailview-r5e011fe8c37ac349-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView'>
          <h3 className="text-h3 flex items-center gap-2" data-api-unique-id='appcustomerdetailview-r8fe45f77c834f90d-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView'>
            <Star className="size-5 text-accent fill-accent" data-api-unique-id='appcustomerdetailview-rb75b927484d3e7f2-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView' />
            The Usual
          </h3>
          <div className="space-y-3" data-api-unique-id='appcustomerdetailview-r74f2e7eec87f3297-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView'>
            {usuals.map((usual, index) => <Card key={usual.orderId} className="gap-0 overflow-hidden border-2 border-transparent active:border-primary/20 transition-all" data-api-unique-id='appcustomerdetailview-rb08a42fb271bebe3-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView' data-api-in-loop='1'>
                <CardContent className="px-0 py-0 flex h-32" data-api-unique-id='appcustomerdetailview-red450a930c52ae50-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView' data-api-in-loop='1'>
                  <div className="w-32 h-full shrink-0" data-api-unique-id='appcustomerdetailview-r4fafbf5063145f63-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView' data-api-in-loop='1'>
                    <EditableImg propKey={`usual-${usual.orderId}`} keywords={usual.buildTitle} className="w-full h-full object-cover" data-api-unique-id='appcustomerdetailview-re66a4c10adaa48c4-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView' data-api-in-loop='1' />
                  </div>
                  <div className="flex-1 p-3 flex flex-col justify-between min-w-0" data-api-unique-id='appcustomerdetailview-rb6a719df1c7c70c1-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView' data-api-in-loop='1'>
                    <div data-api-unique-id='appcustomerdetailview-rd688ff532b18c71b-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView' data-api-in-loop='1'>
                      <h4 className="text-base font-bold text-foreground truncate" data-api-unique-id='appcustomerdetailview-r3d30a31d3a5d3e1c-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView' data-api-in-loop='1' data-api-bind-info={`usuals-${index}-buildTitle`} data-api-map-var-name='usual'>{usual.buildTitle}</h4>
                      <p className="text-xs text-muted-foreground line-clamp-2 mt-0.5" data-api-unique-id='appcustomerdetailview-r58c9d0907c3406d2-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView' data-api-in-loop='1' data-api-bind-info={`usuals-${index}-ingredientsDesc`} data-api-map-var-name='usual'>{usual.ingredientsDesc}</p>
                    </div>
                    <MobileButton size="sm" className="w-full h-8 text-xs gap-1.5" onClick={() => handleReorder(usual.orderId)} data-api-unique-id='appcustomerdetailview-r518887c379847573-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView' data-api-in-loop='1'>
                      <RotateCcw className="size-3.5" data-api-unique-id='appcustomerdetailview-r78c4a71f5895126c-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView' data-api-in-loop='1' />
                      1-Tap Reorder
                    </MobileButton>
                  </div>
                </CardContent>
              </Card>)}
          </div>
        </section>}

      {/* 5. Order History Timeline */}
      <section data-controller-name="Order History" className="px-4 py-4 space-y-4" data-api-unique-id='appcustomerdetailview-r901c23582352ab05-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView'>
        <div className="flex items-center justify-between" data-api-unique-id='appcustomerdetailview-r51286922d21b9b0d-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView'>
          <h3 className="text-h3 flex items-center gap-2" data-api-unique-id='appcustomerdetailview-r9e02b941b4c4c03c-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView'>
            <History className="size-5 text-primary" data-api-unique-id='appcustomerdetailview-r5416750b0ea26725-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView' />
            Recent Orders
          </h3>
          <span className="text-caption text-muted-foreground bg-muted px-2 py-0.5 rounded-full" data-api-unique-id='appcustomerdetailview-r5c61ea648bbfa2ff-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView'>
            {historyTotal} Total
          </span>
        </div>
        
        {isHistoryLoading ? <div className="py-12 flex flex-col items-center justify-center gap-3 opacity-50" data-api-unique-id='appcustomerdetailview-r8837d8f6f1727f3f-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView'>
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" data-api-unique-id='appcustomerdetailview-r5f22f87ef3f66891-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView' />
            <p className="text-sm" data-api-unique-id='appcustomerdetailview-r12fc1ab7307c6468-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView'>Loading history...</p>
          </div> : historyList.length === 0 ? <div className="py-12 flex flex-col items-center justify-center text-center bg-card rounded-2xl border-2 border-dashed border-border/50" data-api-unique-id='appcustomerdetailview-rd3cb7633f9029483-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView'>
            <History className="size-10 text-muted-foreground/30 mb-2" data-api-unique-id='appcustomerdetailview-r1481b53667e5cb65-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView' />
            <p className="text-muted-foreground" data-api-unique-id='appcustomerdetailview-r1aa4ed256baa3cd9-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView'>No past orders yet.</p>
          </div> : <div className="space-y-4" data-api-unique-id='appcustomerdetailview-rcc5ab2e68af64253-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView'>
            <div className="space-y-3" data-api-unique-id='appcustomerdetailview-r9775eb4c38d3a8d5-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView'>
              {historyList.map((order, index) => {
            const status = ORDER_STATUS_CONFIG[order.status];
            return <Card key={order.id} className="gap-0 border-none shadow-md overflow-hidden" data-api-unique-id='appcustomerdetailview-r62f43f41d7d1faae-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView' data-api-in-loop='1'>
                    <CardContent className="px-4 py-4 space-y-3" data-api-unique-id='appcustomerdetailview-rb26eacf2db7d2bdc-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView' data-api-in-loop='1'>
                      <div className="flex justify-between items-start" data-api-unique-id='appcustomerdetailview-rf09f7237f2c503f6-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView' data-api-in-loop='1'>
                        <div className="space-y-0.5" data-api-unique-id='appcustomerdetailview-rbab437627a3ad981-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView' data-api-in-loop='1'>
                          <div className="flex items-center gap-2" data-api-unique-id='appcustomerdetailview-r2f492091d5512e35-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView' data-api-in-loop='1'>
                            <span className="text-caption font-black text-muted-foreground" data-api-unique-id='appcustomerdetailview-ra483a06459f1d711-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView' data-api-in-loop='1' data-api-bind-info={`historyList-${index}-orderNumber`} data-api-map-var-name='order'>#{order.orderNumber}</span>
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${status.color}`} data-api-unique-id='appcustomerdetailview-r64fdf29b73d33a84-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView' data-api-in-loop='1'>
                              {status.label}
                            </span>
                          </div>
                          <time className="text-xs text-muted-foreground block" data-api-unique-id='appcustomerdetailview-r0faa3fb1dda88148-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView' data-api-in-loop='1'>{formatDate(order.createdAt)}</time>
                        </div>
                        <span className="text-h3 text-lg" data-api-unique-id='appcustomerdetailview-rf7af1f3fc2714065-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView' data-api-in-loop='1'>£{order.totalPrice.toFixed(2)}</span>
                      </div>

                      <div className="pb-2 border-b border-border/50" data-api-unique-id='appcustomerdetailview-r99464cf856153ab9-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView' data-api-in-loop='1'>
                        <strong className="text-base font-bold text-foreground line-clamp-1" data-api-unique-id='appcustomerdetailview-r5aa7555aee750093-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView' data-api-in-loop='1' data-api-bind-info={`historyList-${index}-buildTitle`} data-api-map-var-name='order'>{order.buildTitle}</strong>
                        <div className="flex gap-2 mt-1" data-api-unique-id='appcustomerdetailview-rc8e0c717b0f59a39-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView' data-api-in-loop='1'>
                          {order.loyaltyPointsEarned > 0 && <span className="text-[10px] text-primary font-bold flex items-center gap-0.5" data-api-unique-id='appcustomerdetailview-rf7b8f93cd3cf6b0b-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView' data-api-in-loop='1' data-api-bind-info={`historyList-${index}-loyaltyPointsEarned`} data-api-map-var-name='order'>
                              <Star className="size-2.5 fill-current" data-api-unique-id='appcustomerdetailview-r86bcc027525cb2da-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView' data-api-in-loop='1' /> +{order.loyaltyPointsEarned} pts
                            </span>}
                          {order.loyaltyPointsRedeemed > 0 && <span className="text-[10px] text-accent font-bold flex items-center gap-0.5" data-api-unique-id='appcustomerdetailview-rd589dc1597a42b5c-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView' data-api-in-loop='1' data-api-bind-info={`historyList-${index}-loyaltyPointsRedeemed`} data-api-map-var-name='order'>
                              <Star className="size-2.5 fill-current" data-api-unique-id='appcustomerdetailview-r081548e2767402db-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView' data-api-in-loop='1' /> -{order.loyaltyPointsRedeemed} pts
                            </span>}
                        </div>
                      </div>

                      <div className="flex gap-2" data-api-unique-id='appcustomerdetailview-r77451bcdeb3e4808-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView' data-api-in-loop='1'>
                        <MobileButton variant="secondary" className="flex-1 h-10 text-sm gap-2" onClick={() => handleReorder(order.id)} data-api-unique-id='appcustomerdetailview-r00d0d22777805739-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView' data-api-in-loop='1'>
                          <RotateCcw className="size-4" data-api-unique-id='appcustomerdetailview-r59650eb528fc8d8d-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView' data-api-in-loop='1' />
                          Clone
                        </MobileButton>
                        <MobileButton variant="ghost" className="flex-1 h-10 text-sm gap-2" onClick={() => handleViewReceipt(order.id)} data-api-unique-id='appcustomerdetailview-r0855cb6b9072a7ad-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView' data-api-in-loop='1'>
                          <Receipt className="size-4" data-api-unique-id='appcustomerdetailview-r7950d8e5c6b845d2-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView' data-api-in-loop='1' />
                          Receipt
                        </MobileButton>
                      </div>
                    </CardContent>
                  </Card>;
          })}
            </div>

            {/* Pagination */}
            {historyTotal > 10 && <nav aria-label="Order history pagination" className="flex items-center justify-between pt-4 pb-2" data-api-unique-id='appcustomerdetailview-r3fcb25e69518210c-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView'>
                <MobileButton variant="ghost" size="sm" className="rounded-full w-12 h-12 p-0 flex items-center justify-center" onClick={handlePrevPage} disabled={historyPage <= 1} data-api-unique-id='appcustomerdetailview-rbcdde743530b2102-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView'>
                  <ChevronLeft className="size-6" data-api-unique-id='appcustomerdetailview-r3b6238fd699babfc-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView' />
                </MobileButton>
                
                <div className="flex flex-col items-center" data-api-unique-id='appcustomerdetailview-r347b72ffe24caeda-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView'>
                  <span className="text-caption text-muted-foreground uppercase tracking-widest text-[10px]" data-api-unique-id='appcustomerdetailview-r3fa574f1b6523632-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView'>Page</span>
                  <span className="text-h3 text-lg leading-none" data-api-unique-id='appcustomerdetailview-rcde1fe825d36b3cc-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView'>{historyPage} <span className="text-muted-foreground font-normal text-sm" data-api-unique-id='appcustomerdetailview-rc879772519f86c64-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView'>/ {totalHistoryPages}</span></span>
                </div>

                <MobileButton variant="ghost" size="sm" className="rounded-full w-12 h-12 p-0 flex items-center justify-center" onClick={handleNextPage} disabled={historyPage >= totalHistoryPages} data-api-unique-id='appcustomerdetailview-r80dbcb9dd53b8a7e-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView'>
                  <ChevronRight className="size-6" data-api-unique-id='appcustomerdetailview-r2619445a722b231d-s1496879957' data-api-unique-page-name='src/app/components/AppCustomerDetailView' />
                </MobileButton>
              </nav>}
          </div>}
      </section>
    </main>;
};