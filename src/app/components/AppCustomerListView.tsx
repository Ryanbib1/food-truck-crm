'use client';

import React from 'react';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { MobileButton } from '@/components/ui/mobileButton';
import EditableImg from '@/@base/EditableImg';
import { Search, X, ChevronRight, Users, Star, Clock, AlertCircle, Coins, ChevronLeft } from 'lucide-react';
import type { AppCustomerListState, AppCustomerListHandlers } from '@/app/hooks/useAppCustomerList';
import type { AppAppCustomerListItem } from '@/app/types/AppCustomerList';
interface Props {
  state: AppCustomerListState;
  handlers: AppCustomerListHandlers;
}
export const AppCustomerListView = ({
  state,
  handlers
}: Props) => {
  return <main className="min-h-full bg-background font-body pb-32" data-api-unique-id="appcustomerlistview-r2010fc39d9d656c9-s3883579613" data-api-unique-page-name="src/app/components/AppCustomerListView">
      {/* Header Module */}
      <header className="sticky top-0 z-20 bg-background pt-6 px-4 pb-4 space-y-4" data-controller-name="Customer Directory Header" data-api-unique-id="appcustomerlistview-r91a8a5a81c73eacc-s3883579613" data-api-unique-page-name="src/app/components/AppCustomerListView">
        <div className="flex items-center justify-between" data-api-unique-id="appcustomerlistview-rc8d1186979eb52a8-s3883579613" data-api-unique-page-name="src/app/components/AppCustomerListView">
          <h1 className="text-h2 text-foreground" data-api-unique-id="appcustomerlistview-r4b659b2f468ea0da-s3883579613" data-api-unique-page-name="src/app/components/AppCustomerListView">Our Regulars</h1>
          <div className="icon-pill scale-75" data-api-unique-id="appcustomerlistview-r7c440e4188477280-s3883579613" data-api-unique-page-name="src/app/components/AppCustomerListView">
            <Users className="size-6" strokeWidth={2.5} data-api-unique-id="appcustomerlistview-rd7764486baada49c-s3883579613" data-api-unique-page-name="src/app/components/AppCustomerListView" />
          </div>
        </div>
        
        {/* Search Input */}
        <div className="relative group" data-api-unique-id="appcustomerlistview-r6472f39e9ba37a3c-s3883579613" data-api-unique-page-name="src/app/components/AppCustomerListView">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-5 text-muted-foreground pointer-events-none" strokeWidth={2.5} data-api-unique-id="appcustomerlistview-r9bd9a505365cf1a1-s3883579613" data-api-unique-page-name="src/app/components/AppCustomerListView" />
          <Input className="input !pl-10 !pr-12 w-full shadow-sm" placeholder="Search by name or phone..." value={state.searchInput} onChange={handlers.handleSearchChange} onCompositionStart={handlers.handleCompositionStart} onCompositionEnd={handlers.handleCompositionEnd} data-api-unique-id="appcustomerlistview-r824d3c3198729d1b-s3883579613" data-api-unique-page-name="src/app/components/AppCustomerListView" />
          {state.searchInput && <button onClick={handlers.handleClearSearch} className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full bg-secondary text-secondary-foreground press-scale" data-api-unique-id="appcustomerlistview-r4d9afef2b6b49883-s3883579613" data-api-unique-page-name="src/app/components/AppCustomerListView">
              <X className="size-4" strokeWidth={3} data-api-unique-id="appcustomerlistview-ra3f0b4e44f6a62a8-s3883579613" data-api-unique-page-name="src/app/components/AppCustomerListView" />
            </button>}
        </div>

        {/* Quick Filter Carousel */}
        <div className="flex overflow-x-auto no-scrollbar gap-2 py-1 -mx-4 px-4" data-controller-name="Quick Filter Selection" data-api-unique-id="appcustomerlistview-r116b8d38bda566b6-s3883579613" data-api-unique-page-name="src/app/components/AppCustomerListView">
          {state.allQuickFilters.map((filter, index) => {
          const isActive = state.quickFilter === filter;
          return <MobileButton key={filter} variant={isActive ? 'default' : 'outline'} onClick={() => handlers.handleQuickFilterSelect(filter)} className={`flex-shrink-0 !h-10 !px-4 !text-sm ${isActive ? 'btn-primary' : 'btn-ghost'}`} data-api-unique-id="appcustomerlistview-r96a97f2ecccdde92-s3883579613" data-api-unique-page-name="src/app/components/AppCustomerListView" data-api-in-loop="1">
                {state.quickFilterLabels[filter]}
              </MobileButton>;
        })}
        </div>
      </header>

      {/* Results Summary */}
      <section className="px-4 py-2" data-controller-name="Results Stats" data-api-unique-id="appcustomerlistview-r8219cfe7d8d4b709-s3883579613" data-api-unique-page-name="src/app/components/AppCustomerListView">
        <div className="flex items-center gap-2 text-caption text-muted-foreground uppercase" data-api-unique-id="appcustomerlistview-rf4a84e5412c89efb-s3883579613" data-api-unique-page-name="src/app/components/AppCustomerListView">
          <div className="h-px flex-1 bg-border" data-api-unique-id="appcustomerlistview-rd1ddefb826305bbb-s3883579613" data-api-unique-page-name="src/app/components/AppCustomerListView" />
          <span data-api-unique-id="appcustomerlistview-r987f5f873bce2b4a-s3883579613" data-api-unique-page-name="src/app/components/AppCustomerListView">Showing {state.total} regulars</span>
          <div className="h-px flex-1 bg-border" data-api-unique-id="appcustomerlistview-r129a99d70150b23b-s3883579613" data-api-unique-page-name="src/app/components/AppCustomerListView" />
        </div>
      </section>

      {/* Main Feed Content */}
      <section className="px-4 space-y-4 mt-2" data-controller-name="Customer List Feed" data-api-unique-id="appcustomerlistview-r5d743e548ec53790-s3883579613" data-api-unique-page-name="src/app/components/AppCustomerListView">
        {state.loading && <div className="flex flex-col items-center justify-center min-h-[40vh] space-y-4" data-api-unique-id="appcustomerlistview-raeab6a042640d774-s3883579613" data-api-unique-page-name="src/app/components/AppCustomerListView">
            <div className="animate-float-gentle" data-api-unique-id="appcustomerlistview-r6c348caabdf7e08d-s3883579613" data-api-unique-page-name="src/app/components/AppCustomerListView">
              <div className="size-16 rounded-full border-4 border-primary border-t-transparent animate-spin" data-api-unique-id="appcustomerlistview-r6aefd9f503fb6500-s3883579613" data-api-unique-page-name="src/app/components/AppCustomerListView" />
            </div>
            <p className="text-body text-muted-foreground font-semibold" data-api-unique-id="appcustomerlistview-raa7611bd7baa5ee9-s3883579613" data-api-unique-page-name="src/app/components/AppCustomerListView">Loading regulars...</p>
          </div>}

        {!state.loading && state.list.length === 0 && <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-6" data-api-unique-id="appcustomerlistview-r165cd7ced7eda4c2-s3883579613" data-api-unique-page-name="src/app/components/AppCustomerListView">
            <div className="icon-pill size-20 mb-6 bg-muted" data-api-unique-id="appcustomerlistview-r18fcd3f727546077-s3883579613" data-api-unique-page-name="src/app/components/AppCustomerListView">
              <Users className="size-10 text-muted-foreground" strokeWidth={2} data-api-unique-id="appcustomerlistview-r179883452019701b-s3883579613" data-api-unique-page-name="src/app/components/AppCustomerListView" />
            </div>
            <h3 className="text-h3 text-foreground mb-2" data-api-unique-id="appcustomerlistview-r1c541170b6e53ba8-s3883579613" data-api-unique-page-name="src/app/components/AppCustomerListView">No regulars found</h3>
            <p className="text-body text-muted-foreground max-w-[20rem] mb-8" data-api-unique-id="appcustomerlistview-re59af9556b4f6894-s3883579613" data-api-unique-page-name="src/app/components/AppCustomerListView">
              We couldn't find anyone matching those details. Try a different search term.
            </p>
            <MobileButton className="btn-secondary w-full max-w-xs" onClick={handlers.handleClearAllFilters} data-api-unique-id="appcustomerlistview-ra66b7ae5425dbb56-s3883579613" data-api-unique-page-name="src/app/components/AppCustomerListView">
              Clear All Filters
            </MobileButton>
          </div>}

        {!state.loading && state.list.length > 0 && <div className="grid gap-4" data-api-unique-id="appcustomerlistview-r83dd9ae60eb5ef7b-s3883579613" data-api-unique-page-name="src/app/components/AppCustomerListView">
            {state.list.map((customer: AppCustomerListItem, index) => {
          const isRewardReady = customer.customer_loyaltyPoints >= state.rewardThreshold;
          return <Card key={customer.customer_id} className="gap-0 overflow-hidden border-2 border-transparent active:border-primary transition-all duration-200" onClick={() => handlers.handleCustomerClick(customer.customer_id)} data-api-unique-id="appcustomerlistview-r559a84b8b1b65990-s3883579613" data-api-unique-page-name="src/app/components/AppCustomerListView" data-api-in-loop="1">
                  <CardContent className="p-4 flex gap-4" data-api-unique-id="appcustomerlistview-re1644695d4389d1a-s3883579613" data-api-unique-page-name="src/app/components/AppCustomerListView" data-api-in-loop="1">
                    {/* Customer Avatar */}
                    <div className="relative flex-shrink-0" data-api-unique-id="appcustomerlistview-r8b0272a2d14a4200-s3883579613" data-api-unique-page-name="src/app/components/AppCustomerListView" data-api-in-loop="1">
                      <div className="size-16 rounded-full overflow-hidden border-2 border-secondary shadow-sm" data-api-unique-id="appcustomerlistview-rd71b39b7b596ad07-s3883579613" data-api-unique-page-name="src/app/components/AppCustomerListView" data-api-in-loop="1">
                        <EditableImg propKey={`avatar-${customer.customer_id}`} keywords={customer.customer_name} className="w-full h-full object-cover" data-api-unique-id="appcustomerlistview-raf97914d0efdb375-s3883579613" data-api-unique-page-name="src/app/components/AppCustomerListView" data-api-in-loop="1" />
                      </div>
                      {isRewardReady && <div className="absolute -top-1 -right-1 bg-accent text-accent-foreground p-1 rounded-full shadow-glow animate-pulse-glow" data-api-unique-id="appcustomerlistview-r1761949e6d0bbf95-s3883579613" data-api-unique-page-name="src/app/components/AppCustomerListView" data-api-in-loop="1">
                          <Star className="size-3 fill-current" data-api-unique-id="appcustomerlistview-r2cf6ad39af420a91-s3883579613" data-api-unique-page-name="src/app/components/AppCustomerListView" data-api-in-loop="1" />
                        </div>}
                    </div>

                    {/* Customer Info */}
                    <div className="flex-1 min-w-0 flex flex-col justify-center" data-api-unique-id="appcustomerlistview-rc8815a026c8189c2-s3883579613" data-api-unique-page-name="src/app/components/AppCustomerListView" data-api-in-loop="1">
                      <div className="flex items-start justify-between gap-2" data-api-unique-id="appcustomerlistview-rbca97dff3913bc7c-s3883579613" data-api-unique-page-name="src/app/components/AppCustomerListView" data-api-in-loop="1">
                        <div className="min-w-0" data-api-unique-id="appcustomerlistview-raccb7c25b40d55df-s3883579613" data-api-unique-page-name="src/app/components/AppCustomerListView" data-api-in-loop="1">
                          <h2 className="text-lg font-bold text-foreground truncate leading-tight" data-api-unique-id="appcustomerlistview-r96a5f6706bd221e1-s3883579613" data-api-unique-page-name="src/app/components/AppCustomerListView" data-api-in-loop="1">
                            {customer.customer_name}
                          </h2>
                          <p className="text-sm text-muted-foreground font-medium truncate" data-api-unique-id="appcustomerlistview-r1ff895ec9b16bf5f-s3883579613" data-api-unique-page-name="src/app/components/AppCustomerListView" data-api-in-loop="1">
                            {customer.customer_phone}
                          </p>
                        </div>
                        <Badge className={`flex-shrink-0 !rounded-full !px-3 !py-1 ${isRewardReady ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground'}`} data-api-unique-id="appcustomerlistview-r6e3d3a1843e89c7c-s3883579613" data-api-unique-page-name="src/app/components/AppCustomerListView" data-api-in-loop="1">
                          <Coins className="size-3 mr-1" data-api-unique-id="appcustomerlistview-redf9ce71a98078b1-s3883579613" data-api-unique-page-name="src/app/components/AppCustomerListView" data-api-in-loop="1" />
                          {customer.customer_loyaltyPoints} pts
                        </Badge>
                      </div>

                      <div className="mt-2 flex items-center gap-3 text-xs text-muted-foreground font-semibold" data-api-unique-id="appcustomerlistview-r023c626c0d90fcb7-s3883579613" data-api-unique-page-name="src/app/components/AppCustomerListView" data-api-in-loop="1">
                        <span className="flex items-center gap-1" data-api-unique-id="appcustomerlistview-ra6189d660e48a820-s3883579613" data-api-unique-page-name="src/app/components/AppCustomerListView" data-api-in-loop="1">
                          <Users className="size-3" data-api-unique-id="appcustomerlistview-ree33d1ab8abce0e1-s3883579613" data-api-unique-page-name="src/app/components/AppCustomerListView" data-api-in-loop="1" />
                          {customer.customer_visitCount} visits
                        </span>
                        <span className="flex items-center gap-1" data-api-unique-id="appcustomerlistview-rcffc6d09a3371525-s3883579613" data-api-unique-page-name="src/app/components/AppCustomerListView" data-api-in-loop="1">
                          <Clock className="size-3" data-api-unique-id="appcustomerlistview-rc3f434d49c143dd3-s3883579613" data-api-unique-page-name="src/app/components/AppCustomerListView" data-api-in-loop="1" />
                          {handlers.formatLastVisit(customer.customer_lastVisitAt)}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center ml-1" data-api-unique-id="appcustomerlistview-r360019d58422912b-s3883579613" data-api-unique-page-name="src/app/components/AppCustomerListView" data-api-in-loop="1">
                      <ChevronRight className="size-5 text-border" strokeWidth={3} data-api-unique-id="appcustomerlistview-r0c2f0ddb2eb354a4-s3883579613" data-api-unique-page-name="src/app/components/AppCustomerListView" data-api-in-loop="1" />
                    </div>
                  </CardContent>

                  {/* Operational Cues Footer */}
                  <div className="px-4 pb-4 pt-0 flex items-center justify-between border-t border-dashed border-border mt-1 pt-3" data-api-unique-id="appcustomerlistview-recdfd81f80b605db-s3883579613" data-api-unique-page-name="src/app/components/AppCustomerListView" data-api-in-loop="1">
                    <div className="flex flex-wrap gap-1.5 min-w-0" data-api-unique-id="appcustomerlistview-r9cc67335f0650116-s3883579613" data-api-unique-page-name="src/app/components/AppCustomerListView" data-api-in-loop="1">
                      {customer.customer_dietaryTags?.map(tag => <Badge key={tag} variant="outline" className="!text-[10px] !px-1.5 !py-0 !rounded-full border-border text-muted-foreground uppercase tracking-wider" data-api-unique-id="appcustomerlistview-r797c719dcce8e51e-s3883579613" data-api-unique-page-name="src/app/components/AppCustomerListView" data-api-in-loop="1">
                          {tag.replace(/_/g, ' ')}
                        </Badge>)}
                      {customer.customer_dietaryNotesText && <div className="flex items-center text-destructive ml-1" data-api-unique-id="appcustomerlistview-rd88ab7fec97fd862-s3883579613" data-api-unique-page-name="src/app/components/AppCustomerListView" data-api-in-loop="1">
                          <AlertCircle className="size-3.5" data-api-unique-id="appcustomerlistview-ra86cd6f7bf890f0a-s3883579613" data-api-unique-page-name="src/app/components/AppCustomerListView" data-api-in-loop="1" />
                        </div>}
                    </div>
                    
                    {customer.customer_paymentPreference && <div className="flex items-center gap-1 text-xs font-bold text-secondary-foreground bg-secondary/30 px-2 py-0.5 rounded-full" title={state.paymentMethodLabels[customer.customer_paymentPreference]} data-api-unique-id="appcustomerlistview-rab54838ca4dd9a1d-s3883579613" data-api-unique-page-name="src/app/components/AppCustomerListView" data-api-in-loop="1">
                        <span className="scale-90" data-api-unique-id="appcustomerlistview-rbc8352f7fc1a35e9-s3883579613" data-api-unique-page-name="src/app/components/AppCustomerListView" data-api-in-loop="1">{state.paymentMethodIcons[customer.customer_paymentPreference]}</span>
                        <span className="truncate max-w-[60px]" data-api-unique-id="appcustomerlistview-r40a40c704a40e88a-s3883579613" data-api-unique-page-name="src/app/components/AppCustomerListView" data-api-in-loop="1">
                          {state.paymentMethodLabels[customer.customer_paymentPreference]}
                        </span>
                      </div>}
                  </div>
                </Card>;
        })}
          </div>}
      </section>

      {/* Pagination Module */}
      {!state.loading && state.total > state.pageSize && <footer className="mt-8 px-4 flex items-center justify-between gap-4" data-controller-name="Pagination Navigation" data-api-unique-id="appcustomerlistview-r0ecb390a76d8bb41-s3883579613" data-api-unique-page-name="src/app/components/AppCustomerListView">
          <MobileButton variant="outline" className="btn-ghost flex-1 !h-12" onClick={handlers.handlePrevPage} disabled={state.page === 1} data-api-unique-id="appcustomerlistview-r99e7f3eca352136d-s3883579613" data-api-unique-page-name="src/app/components/AppCustomerListView">
            <ChevronLeft className="size-5 mr-1" strokeWidth={3} data-api-unique-id="appcustomerlistview-rfc698dc413b88f54-s3883579613" data-api-unique-page-name="src/app/components/AppCustomerListView" />
            Prev
          </MobileButton>
          
          <div className="flex flex-col items-center" data-api-unique-id="appcustomerlistview-r2b3935f2777d1c59-s3883579613" data-api-unique-page-name="src/app/components/AppCustomerListView">
            <span className="text-caption text-muted-foreground" data-api-unique-id="appcustomerlistview-r96ebbb8784e3f128-s3883579613" data-api-unique-page-name="src/app/components/AppCustomerListView">PAGE</span>
            <span className="text-lg font-extrabold text-foreground" data-api-unique-id="appcustomerlistview-r2267532c6c89eb00-s3883579613" data-api-unique-page-name="src/app/components/AppCustomerListView">
              {state.page}<span className="text-muted-foreground/40 mx-1" data-api-unique-id="appcustomerlistview-rc9b14f8b3dc7d2b4-s3883579613" data-api-unique-page-name="src/app/components/AppCustomerListView">/</span>{Math.ceil(state.total / state.pageSize)}
            </span>
          </div>

          <MobileButton variant="outline" className="btn-ghost flex-1 !h-12" onClick={handlers.handleNextPage} disabled={state.page >= Math.ceil(state.total / state.pageSize)} data-api-unique-id="appcustomerlistview-r9a66b878e7e143f8-s3883579613" data-api-unique-page-name="src/app/components/AppCustomerListView">
            Next
            <ChevronRight className="size-5 ml-1" strokeWidth={3} data-api-unique-id="appcustomerlistview-r25917d5a5cf9679b-s3883579613" data-api-unique-page-name="src/app/components/AppCustomerListView" />
          </MobileButton>
        </footer>}
    </main>;
};