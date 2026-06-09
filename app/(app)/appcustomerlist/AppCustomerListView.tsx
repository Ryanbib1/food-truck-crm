'use client'

import React from 'react'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { MobileButton } from '@/components/ui/mobileButton'
import EditableImg from '@/@base/EditableImg'
import { 
  Search, 
  X, 
  ChevronRight, 
  Users, 
  Star, 
  Clock, 
  AlertCircle,
  Coins,
  ChevronLeft
} from 'lucide-react'
import type { AppCustomerListState, AppCustomerListHandlers } from '@/app/hooks/useAppCustomerList'
import type { AppAppCustomerListItem } from '@/app/types/AppCustomerList'

interface Props {
  state: AppCustomerListState
  handlers: AppCustomerListHandlers
}

export const AppCustomerListView = ({ state, handlers }: Props) => {
  return (
    <main className="min-h-full bg-background font-body pb-32">
      {/* Header Module */}
      <header 
        className="sticky top-0 z-20 bg-background pt-6 px-4 pb-4 space-y-4"
        data-controller-name="Customer Directory Header"
      >
        <div className="flex items-center justify-between">
          <h1 className="text-h2 text-foreground">Our Regulars</h1>
          <div className="icon-pill scale-75">
            <Users className="size-6" strokeWidth={2.5} />
          </div>
        </div>
        
        {/* Search Input */}
        <div className="relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-5 text-muted-foreground pointer-events-none" strokeWidth={2.5} />
          <Input 
            className="input !pl-10 !pr-12 w-full shadow-sm"
            placeholder="Search by name or phone..." 
            value={state.searchInput}
            onChange={handlers.handleSearchChange}
            onCompositionStart={handlers.handleCompositionStart}
            onCompositionEnd={handlers.handleCompositionEnd}
          />
          {state.searchInput && (
            <button 
              onClick={handlers.handleClearSearch}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full bg-secondary text-secondary-foreground press-scale"
            >
              <X className="size-4" strokeWidth={3} />
            </button>
          )}
        </div>

        {/* Quick Filter Carousel */}
        <div 
          className="flex overflow-x-auto no-scrollbar gap-2 py-1 -mx-4 px-4"
          data-controller-name="Quick Filter Selection"
        >
          {state.allQuickFilters.map((filter) => {
            const isActive = state.quickFilter === filter
            return (
              <MobileButton
                key={filter}
                variant={isActive ? 'default' : 'outline'}
                onClick={() => handlers.handleQuickFilterSelect(filter)}
                className={`flex-shrink-0 !h-10 !px-4 !text-sm ${isActive ? 'btn-primary' : 'btn-ghost'}`}
              >
                {state.quickFilterLabels[filter]}
              </MobileButton>
            )
          })}
        </div>
      </header>

      {/* Results Summary */}
      <section 
        className="px-4 py-2"
        data-controller-name="Results Stats"
      >
        <div className="flex items-center gap-2 text-caption text-muted-foreground uppercase">
          <div className="h-px flex-1 bg-border" />
          <span>Showing {state.total} regulars</span>
          <div className="h-px flex-1 bg-border" />
        </div>
      </section>

      {/* Main Feed Content */}
      <section 
        className="px-4 space-y-4 mt-2"
        data-controller-name="Customer List Feed"
      >
        {state.loading && (
          <div className="flex flex-col items-center justify-center min-h-[40vh] space-y-4">
            <div className="animate-float-gentle">
              <div className="size-16 rounded-full border-4 border-primary border-t-transparent animate-spin" />
            </div>
            <p className="text-body text-muted-foreground font-semibold">Loading regulars...</p>
          </div>
        )}

        {!state.loading && state.list.length === 0 && (
          <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-6">
            <div className="icon-pill size-20 mb-6 bg-muted">
              <Users className="size-10 text-muted-foreground" strokeWidth={2} />
            </div>
            <h3 className="text-h3 text-foreground mb-2">No regulars found</h3>
            <p className="text-body text-muted-foreground max-w-[20rem] mb-8">
              We couldn't find anyone matching those details. Try a different search term.
            </p>
            <MobileButton 
              className="btn-secondary w-full max-w-xs"
              onClick={handlers.handleClearAllFilters}
            >
              Clear All Filters
            </MobileButton>
          </div>
        )}

        {!state.loading && state.list.length > 0 && (
          <div className="grid gap-4">
            {state.list.map((customer: AppCustomerListItem) => {
              const isRewardReady = customer.customer_loyaltyPoints >= state.rewardThreshold

              return (
                <Card 
                  key={customer.customer_id} 
                  className="gap-0 overflow-hidden border-2 border-transparent active:border-primary transition-all duration-200"
                  onClick={() => handlers.handleCustomerClick(customer.customer_id)}
                >
                  <CardContent className="p-4 flex gap-4">
                    {/* Customer Avatar */}
                    <div className="relative flex-shrink-0">
                      <div className="size-16 rounded-full overflow-hidden border-2 border-secondary shadow-sm">
                        <EditableImg 
                          propKey={`avatar-${customer.customer_id}`}
                          keywords={customer.customer_name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      {isRewardReady && (
                        <div className="absolute -top-1 -right-1 bg-accent text-accent-foreground p-1 rounded-full shadow-glow animate-pulse-glow">
                          <Star className="size-3 fill-current" />
                        </div>
                      )}
                    </div>

                    {/* Customer Info */}
                    <div className="flex-1 min-w-0 flex flex-col justify-center">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h2 className="text-lg font-bold text-foreground truncate leading-tight">
                            {customer.customer_name}
                          </h2>
                          <p className="text-sm text-muted-foreground font-medium truncate">
                            {customer.customer_phone}
                          </p>
                        </div>
                        <Badge 
                          className={`flex-shrink-0 !rounded-full !px-3 !py-1 ${
                            isRewardReady ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground'
                          }`}
                        >
                          <Coins className="size-3 mr-1" />
                          {customer.customer_loyaltyPoints} pts
                        </Badge>
                      </div>

                      <div className="mt-2 flex items-center gap-3 text-xs text-muted-foreground font-semibold">
                        <span className="flex items-center gap-1">
                          <Users className="size-3" />
                          {customer.customer_visitCount} visits
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="size-3" />
                          {handlers.formatLastVisit(customer.customer_lastVisitAt)}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center ml-1">
                      <ChevronRight className="size-5 text-border" strokeWidth={3} />
                    </div>
                  </CardContent>

                  {/* Operational Cues Footer */}
                  <div className="px-4 pb-4 pt-0 flex items-center justify-between border-t border-dashed border-border mt-1 pt-3">
                    <div className="flex flex-wrap gap-1.5 min-w-0">
                      {customer.customer_dietaryTags?.map(tag => (
                        <Badge 
                          key={tag} 
                          variant="outline" 
                          className="!text-[10px] !px-1.5 !py-0 !rounded-full border-border text-muted-foreground uppercase tracking-wider"
                        >
                          {tag.replace(/_/g, ' ')}
                        </Badge>
                      ))}
                      {customer.customer_dietaryNotesText && (
                        <div className="flex items-center text-destructive ml-1">
                          <AlertCircle className="size-3.5" />
                        </div>
                      )}
                    </div>
                    
                    {customer.customer_paymentPreference && (
                      <div 
                        className="flex items-center gap-1 text-xs font-bold text-secondary-foreground bg-secondary/30 px-2 py-0.5 rounded-full"
                        title={state.paymentMethodLabels[customer.customer_paymentPreference]}
                      >
                        <span className="scale-90">{state.paymentMethodIcons[customer.customer_paymentPreference]}</span>
                        <span className="truncate max-w-[60px]">
                          {state.paymentMethodLabels[customer.customer_paymentPreference]}
                        </span>
                      </div>
                    )}
                  </div>
                </Card>
              )
            })}
          </div>
        )}
      </section>

      {/* Pagination Module */}
      {!state.loading && state.total > state.pageSize && (
        <footer 
          className="mt-8 px-4 flex items-center justify-between gap-4"
          data-controller-name="Pagination Navigation"
        >
          <MobileButton 
            variant="outline" 
            className="btn-ghost flex-1 !h-12"
            onClick={handlers.handlePrevPage} 
            disabled={state.page === 1}
          >
            <ChevronLeft className="size-5 mr-1" strokeWidth={3} />
            Prev
          </MobileButton>
          
          <div className="flex flex-col items-center">
            <span className="text-caption text-muted-foreground">PAGE</span>
            <span className="text-lg font-extrabold text-foreground">
              {state.page}<span className="text-muted-foreground/40 mx-1">/</span>{Math.ceil(state.total / state.pageSize)}
            </span>
          </div>

          <MobileButton 
            variant="outline" 
            className="btn-ghost flex-1 !h-12"
            onClick={handlers.handleNextPage} 
            disabled={state.page >= Math.ceil(state.total / state.pageSize)}
          >
            Next
            <ChevronRight className="size-5 ml-1" strokeWidth={3} />
          </MobileButton>
        </footer>
      )}
    </main>
  )
}
