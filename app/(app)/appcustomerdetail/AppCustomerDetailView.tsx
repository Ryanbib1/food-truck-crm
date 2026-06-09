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
    return <main className="flex flex-col items-center justify-center min-h-[60vh] p-6 space-y-4">
        <div className="animate-float-gentle">
          <div className="icon-pill">
            <User className="size-8" />
          </div>
        </div>
        <p className="text-h3 text-foreground animate-pulse">Loading profileData...</p>
      </main>;
  }

  // --- Empty / Not Found State ---
  if (!profile && !isProfileLoading) {
    return <main className="flex flex-col items-center justify-center min-h-[80vh] p-6 text-center">
        <div className="icon-pill mb-6 bg-muted text-muted-foreground">
          <AlertCircle className="size-8" />
        </div>
        <h2 className="text-h2 mb-2">Customer Not Found</h2>
        <p className="text-body text-muted-foreground max-w-[20rem]">
          We couldn't find this customer profileData. It might have been removed or access is restricted.
        </p>
      </main>;
  }
  const profileData = profile as CustomerProfileWithLatestNeed;
  return <main className="flex flex-col min-h-full pb-10 bg-background overflow-y-auto no-scrollbar">
      {/* 1. Customer Identity Hero */}
      <section data-controller-name="Customer Header" className="relative pt-12 pb-6 px-4 bg-gradient-to-b from-secondary/30 to-background">
        <div className="flex flex-col items-center text-center space-y-3">
          <div className="icon-pill ring-4 ring-card shadow-xl">
            <User className="size-8" />
          </div>
          <div className="space-y-1">
            <h1 className="text-h2 truncate max-w-[90vw]">{profileData.name}</h1>
            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-caption text-muted-foreground">
              <span className="flex items-center gap-1">
                <Phone className="size-3.5" />
                {profileData.phone}
              </span>
              {profileData.email && <span className="flex items-center gap-1 truncate max-w-[150px]">
                  <Mail className="size-3.5" />
                  {profileData.email}
                </span>}
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-3 mt-8">
          <Card className="gap-0 bg-card/50 border-none shadow-sm">
            <CardContent className="px-3 py-4 flex flex-col items-center justify-center text-center">
              <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-1">Visits</span>
              <span className="text-h3 text-primary">{profileData.visitCount}</span>
            </CardContent>
          </Card>
          <Card className="gap-0 bg-card/50 border-none shadow-sm">
            <CardContent className="px-3 py-4 flex flex-col items-center justify-center text-center">
              <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-1">Last Seen</span>
              <span className="text-caption truncate w-full">
                {profileData.lastVisitAt ? formatDate(profileData.lastVisitAt).split(',')[0] : 'Never'}
              </span>
            </CardContent>
          </Card>
          <Card className="gap-0 bg-card/50 border-none shadow-sm">
            <CardContent className="px-3 py-4 flex flex-col items-center justify-center text-center">
              <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-1">Payment</span>
              <span className="text-caption truncate w-full">
                {profileData.paymentPreference ? PAYMENT_PREFERENCE_LABELS[profileData.paymentPreference] : 'N/A'}
              </span>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* 2. Dietary Alerts - Only shows if relevant */}
      {/* 2. Dietary Alerts - Only shows if relevant */}
      {((profileData.dietaryTags && profileData.dietaryTags.length > 0) || profileData.dietaryNotesText || profileData.latestActionableNeed) && <section data-controller-name="Dietary Alerts" className="px-4 py-4">
          <div className="bg-destructive/5 border-2 border-destructive/20 rounded-lg p-4 space-y-3">
            <div className="flex items-center gap-2 text-destructive">
              <AlertCircle className="size-5" />
              <h3 className="text-h3 text-lg">Dietary Notes</h3>
            </div>

            <div className="flex flex-wrap gap-2">
              {profileData.latestActionableNeed && <Badge className="bg-accent text-accent-foreground border-accent text-xs py-1 rounded-full font-bold shadow-sm">
                  Recent Need: {profileData.latestActionableNeed}
                </Badge>}
              {profileData.dietaryTags && profileData.dietaryTags.map(tag => <Badge key={tag} variant="outline" className="bg-destructive/10 border-destructive/30 text-destructive text-xs py-1 rounded-full">
                    {tag.replace(/_/g, ' ')}
                  </Badge>)}
            </div>

            {profileData.dietaryNotesText && <p className="text-body text-sm text-destructive/80 leading-relaxed italic">
                "{profileData.dietaryNotesText}"
              </p>}
          </div>
        </section>}
      {/* 3. Loyalty Progress */}
      {profileData.loyaltyInfo && <section data-controller-name="Loyalty Programme" className="px-4 py-4">
          <Card className="gap-0 card-feature overflow-hidden">
            <CardContent className="px-4 py-6">
              <div className="flex justify-between items-start mb-4">
                <div className="space-y-1">
                  <h3 className="text-h3">Loyalty Card</h3>
                  <p className="text-caption text-muted-foreground">Collect stamps for free toppings</p>
                </div>
                <div className="bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-bold shadow-sm">
                  {profileData.loyaltyPoints} Pts
                </div>
              </div>

              {/* Stamp Grid */}
              <div className="grid grid-cols-6 gap-3 mb-6">
                {Array.from({
              length: 12
            }).map((_, index) => {
              const isEarned = index < (profileData.loyaltyPoints ?? 0);
              const isTarget = index === (profileData.loyaltyInfo?.rewardPointsCost ?? 0) - 1;
              return <div key={index} className={`aspect-square rounded-full flex items-center justify-center border-2 transition-all duration-500 ${isEarned ? 'bg-primary border-primary text-primary-foreground shadow-md' : 'bg-muted border-dashed border-border text-muted-foreground/30'} ${isTarget && !isEarned ? 'animate-pulse border-accent/50' : ''}`}>
                      {isEarned ? <Star className="size-5 fill-current" /> : <span className="text-xs font-bold">{index + 1}</span>}
                    </div>;
            })}
              </div>

              <div className="p-4 rounded-xl bg-secondary/50 border-2 border-secondary">
                {profileData.loyaltyInfo.isRedeemable ? <div className="flex items-center gap-3">
                    <div className="size-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground animate-bounce">
                      <Star className="size-6 fill-current" />
                    </div>
                    <div>
                      <p className="font-bold text-secondary-foreground">Reward Ready!</p>
                      <p className="text-xs text-secondary-foreground/80 line-clamp-1">{profileData.loyaltyInfo.rewardDescription}</p>
                    </div>
                  </div> : <div className="flex items-center gap-3">
                    <div className="size-10 rounded-full bg-muted flex items-center justify-center text-muted-foreground">
                      <UtensilsCrossed className="size-5" />
                    </div>
                    <p className="text-sm font-medium text-secondary-foreground">
                      <span className="font-bold text-primary">{profileData.loyaltyInfo.pointsToNextReward}</span> more orders to your next reward!
                    </p>
                  </div>}
              </div>
            </CardContent>
          </Card>
        </section>}

      {/* 4. "The Usual" */}
      {usuals.length > 0 && <section data-controller-name="Favourite Orders" className="px-4 py-4 space-y-4">
          <h3 className="text-h3 flex items-center gap-2">
            <Star className="size-5 text-accent fill-accent" />
            The Usual
          </h3>
          <div className="space-y-3">
            {usuals.map((usual, index) => <Card key={usual.orderId} className="gap-0 overflow-hidden border-2 border-transparent active:border-primary/20 transition-all">
                <CardContent className="px-0 py-0 flex h-32">
                  <div className="w-32 h-full shrink-0">
                    <EditableImg propKey={`usual-${usual.orderId}`} keywords={usual.buildTitle} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 p-3 flex flex-col justify-between min-w-0">
                    <div>
                      <h4 className="text-base font-bold text-foreground truncate">{usual.buildTitle}</h4>
                      <p className="text-xs text-muted-foreground line-clamp-2 mt-0.5">{usual.ingredientsDesc}</p>
                    </div>
                    <MobileButton size="sm" className="w-full h-8 text-xs gap-1.5" onClick={() => handleReorder(usual.orderId)}>
                      <RotateCcw className="size-3.5" />
                      1-Tap Reorder
                    </MobileButton>
                  </div>
                </CardContent>
              </Card>)}
          </div>
        </section>}

      {/* 5. Order History Timeline */}
      <section data-controller-name="Order History" className="px-4 py-4 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-h3 flex items-center gap-2">
            <History className="size-5 text-primary" />
            Recent Orders
          </h3>
          <span className="text-caption text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
            {historyTotal} Total
          </span>
        </div>
        
        {isHistoryLoading ? <div className="py-12 flex flex-col items-center justify-center gap-3 opacity-50">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
            <p className="text-sm">Loading history...</p>
          </div> : historyList.length === 0 ? <div className="py-12 flex flex-col items-center justify-center text-center bg-card rounded-2xl border-2 border-dashed border-border/50">
            <History className="size-10 text-muted-foreground/30 mb-2" />
            <p className="text-muted-foreground">No past orders yet.</p>
          </div> : <div className="space-y-4">
            <div className="space-y-3">
              {historyList.map((order, index) => {
            const status = ORDER_STATUS_CONFIG[order.status];
            return <Card key={order.id} className="gap-0 border-none shadow-md overflow-hidden">
                    <CardContent className="px-4 py-4 space-y-3">
                      <div className="flex justify-between items-start">
                        <div className="space-y-0.5">
                          <div className="flex items-center gap-2">
                            <span className="text-caption font-black text-muted-foreground">#{order.orderNumber}</span>
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${status.color}`}>
                              {status.label}
                            </span>
                          </div>
                          <time className="text-xs text-muted-foreground block">{formatDate(order.createdAt)}</time>
                        </div>
                        <span className="text-h3 text-lg">£{order.totalPrice.toFixed(2)}</span>
                      </div>

                      <div className="pb-2 border-b border-border/50">
                        <strong className="text-base font-bold text-foreground line-clamp-1">{order.buildTitle}</strong>
                        <div className="flex gap-2 mt-1">
                          {order.loyaltyPointsEarned > 0 && <span className="text-[10px] text-primary font-bold flex items-center gap-0.5">
                              <Star className="size-2.5 fill-current" /> +{order.loyaltyPointsEarned} pts
                            </span>}
                          {order.loyaltyPointsRedeemed > 0 && <span className="text-[10px] text-accent font-bold flex items-center gap-0.5">
                              <Star className="size-2.5 fill-current" /> -{order.loyaltyPointsRedeemed} pts
                            </span>}
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <MobileButton variant="secondary" className="flex-1 h-10 text-sm gap-2" onClick={() => handleReorder(order.id)}>
                          <RotateCcw className="size-4" />
                          Clone
                        </MobileButton>
                        <MobileButton variant="ghost" className="flex-1 h-10 text-sm gap-2" onClick={() => handleViewReceipt(order.id)}>
                          <Receipt className="size-4" />
                          Receipt
                        </MobileButton>
                      </div>
                    </CardContent>
                  </Card>;
          })}
            </div>

            {/* Pagination */}
            {historyTotal > 10 && <nav aria-label="Order history pagination" className="flex items-center justify-between pt-4 pb-2">
                <MobileButton variant="ghost" size="sm" className="rounded-full w-12 h-12 p-0 flex items-center justify-center" onClick={handlePrevPage} disabled={historyPage <= 1}>
                  <ChevronLeft className="size-6" />
                </MobileButton>
                
                <div className="flex flex-col items-center">
                  <span className="text-caption text-muted-foreground uppercase tracking-widest text-[10px]">Page</span>
                  <span className="text-h3 text-lg leading-none">{historyPage} <span className="text-muted-foreground font-normal text-sm">/ {totalHistoryPages}</span></span>
                </div>

                <MobileButton variant="ghost" size="sm" className="rounded-full w-12 h-12 p-0 flex items-center justify-center" onClick={handleNextPage} disabled={historyPage >= totalHistoryPages}>
                  <ChevronRight className="size-6" />
                </MobileButton>
              </nav>}
          </div>}
      </section>
    </main>;
};
