'use client'

import React from 'react';
import { Timer, Loader2, Info } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { MobileButton } from '@/components/ui/mobileButton';
import type { AppActiveQueueState, AppActiveQueueHandlers } from '@/app/hooks/useAppActiveQueue';

interface Props {
  state: AppActiveQueueState;
  handlers: AppActiveQueueHandlers;
}

/**
 * AppActiveQueueView - Mobile UI refined for the Food Truck experience.
 * Incorporates warm "Jacket Potato" theme with chunky borders and pill-shaped elements.
 */
export const AppActiveQueueView = ({ state, handlers }: Props) => {
  const { isLoading, contextData } = state;
  // handleReturnToDashboard is removed from view per mobile navigation standards (Constraint 11)
  // as the App Shell handles back/home navigation.

  // 1. Loading State - Centered and themed
  if (isLoading) {
    return (
      <main className="flex flex-col items-center justify-center min-h-full bg-background p-6">
        <div className="flex flex-col items-center gap-4 animate-float-gentle">
          <div className="icon-pill !bg-primary !text-primary-foreground animate-pulse-glow">
            <Loader2 className="animate-spin" size={32} strokeWidth={2.5} />
          </div>
          <p className="text-body font-bold text-muted-foreground">Preparing your queue...</p>
        </div>
      </main>
    );
  }

  // 2. Empty/Error State - Centered visual focus
  if (!contextData) {
    return (
      <main className="flex flex-col items-center justify-center min-h-full bg-background p-8">
        <div className="flex flex-col items-center text-center max-w-[22rem]">
          <div className="icon-pill mb-6">
            <Info size={32} strokeWidth={2.5} />
          </div>
          <h2 className="text-h3 mb-2">Information Unavailable</h2>
          <p className="text-body text-muted-foreground">
            We couldn't retrieve the active queue details at this moment. Please check your connection.
          </p>
          {/* Back button removed per Constraint 11: Return navigation handled by App Shell */}
        </div>
      </main>
    );
  }

  return (
    <main className="flex flex-col min-h-full bg-background no-scrollbar overflow-y-auto">
      {/* 1. Operational Header - Warm and clear hierarchy */}
      <header 
        data-controller-name="Queue Header"
        className="flex flex-col pt-10 px-6 pb-6 bg-card border-b-2 border-border"
      >
        <div className="flex items-center justify-between mb-2">
          <h1 className="text-h1 truncate max-w-[70%]">Active Queue</h1>
          <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-caption border-2 border-primary/20">
            {contextData.queue_status}
          </span>
        </div>
        
        <div className="flex items-center gap-2 text-muted-foreground">
          <p className="text-body font-semibold line-clamp-1">
            {contextData.shift_name}
          </p>
          <span className="w-1.5 h-1.5 rounded-full bg-border" />
          <p className="text-caption text-accent font-extrabold">
            {contextData.active_staff_count} STAFF ACTIVE
          </p>
        </div>
      </header>

      {/* 2. Main Content Area - Feature Card implementation */}
      <section 
        data-controller-name="Queue Status"
        className="flex-1 p-6 space-y-6"
      >
        <Card className="card-feature gap-0 overflow-hidden">
          <CardContent className="flex flex-col items-center text-center p-8 gap-0">
            <div className="icon-pill mb-6 !bg-secondary !text-secondary-foreground">
              <Timer size={32} strokeWidth={2.5} />
            </div>
            
            <h2 className="text-h2 mb-4 text-foreground leading-tight">
              Live Orders Coming Soon
            </h2>
            
            <p className="text-body text-muted-foreground mb-6 max-w-[20rem]">
              This area is being prepared for the live order queue. Soon, you will be able to manage incoming tickets, track preparation times, and mark orders as ready.
            </p>

            {/* Visual divider for tactile feel */}
            <div className="w-full h-[2px] bg-secondary/50 rounded-full mb-6" />
            
            <div className="flex items-center gap-2 text-caption text-primary font-extrabold uppercase tracking-widest">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
              </span>
              System Ready
            </div>
          </CardContent>
        </Card>

        {/* Informational Footer Area within content flow */}
        <div className="p-4 rounded-3xl bg-muted/50 border-2 border-dashed border-border text-center">
          <p className="text-caption text-muted-foreground italic">
            Real-time updates will appear here automatically once the shift begins.
          </p>
        </div>
      </section>

      {/* 
          3. Contextual Navigation 
          Note: handleReturnToDashboard button removed per Constraint 11 (Back button rule).
          Bottom padding added to accommodate the primary-level tab bar (app_page_level = primary).
      */}
      <footer className="h-28 flex items-center justify-center pointer-events-none">
        {/* Safe area spacer for Bottom Tab Bar */}
      </footer>
    </main>
  );
};
