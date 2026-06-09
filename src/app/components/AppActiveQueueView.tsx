'use client';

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
export const AppActiveQueueView = ({
  state,
  handlers
}: Props) => {
  const {
    isLoading,
    contextData
  } = state;
  // handleReturnToDashboard is removed from view per mobile navigation standards (Constraint 11)
  // as the App Shell handles back/home navigation.

  // 1. Loading State - Centered and themed
  if (isLoading) {
    return <main className="flex flex-col items-center justify-center min-h-full bg-background p-6" data-api-unique-id="appactivequeueview-raa8f721d601e62c3-s1434765871" data-api-unique-page-name="src/app/components/AppActiveQueueView">
        <div className="flex flex-col items-center gap-4 animate-float-gentle" data-api-unique-id="appactivequeueview-r304bb81b64d8f3fb-s1434765871" data-api-unique-page-name="src/app/components/AppActiveQueueView">
          <div className="icon-pill !bg-primary !text-primary-foreground animate-pulse-glow" data-api-unique-id="appactivequeueview-r1a708922b754e35a-s1434765871" data-api-unique-page-name="src/app/components/AppActiveQueueView">
            <Loader2 className="animate-spin" size={32} strokeWidth={2.5} data-api-unique-id="appactivequeueview-rcd0f0c451cf536f7-s1434765871" data-api-unique-page-name="src/app/components/AppActiveQueueView" />
          </div>
          <p className="text-body font-bold text-muted-foreground" data-api-unique-id="appactivequeueview-rf1be0dc1e84caab1-s1434765871" data-api-unique-page-name="src/app/components/AppActiveQueueView">Preparing your queue...</p>
        </div>
      </main>;
  }

  // 2. Empty/Error State - Centered visual focus
  if (!contextData) {
    return <main className="flex flex-col items-center justify-center min-h-full bg-background p-8" data-api-unique-id="appactivequeueview-r09d0938e15b805a7-s1434765871" data-api-unique-page-name="src/app/components/AppActiveQueueView">
        <div className="flex flex-col items-center text-center max-w-[22rem]" data-api-unique-id="appactivequeueview-rb5fe82f75a76e52f-s1434765871" data-api-unique-page-name="src/app/components/AppActiveQueueView">
          <div className="icon-pill mb-6" data-api-unique-id="appactivequeueview-r391f83140f23f658-s1434765871" data-api-unique-page-name="src/app/components/AppActiveQueueView">
            <Info size={32} strokeWidth={2.5} data-api-unique-id="appactivequeueview-r26b86767fa906744-s1434765871" data-api-unique-page-name="src/app/components/AppActiveQueueView" />
          </div>
          <h2 className="text-h3 mb-2" data-api-unique-id="appactivequeueview-rfd3bf1a66d86028d-s1434765871" data-api-unique-page-name="src/app/components/AppActiveQueueView">Information Unavailable</h2>
          <p className="text-body text-muted-foreground" data-api-unique-id="appactivequeueview-rc19af212364699ad-s1434765871" data-api-unique-page-name="src/app/components/AppActiveQueueView">
            We couldn't retrieve the active queue details at this moment. Please check your connection.
          </p>
          {/* Back button removed per Constraint 11: Return navigation handled by App Shell */}
        </div>
      </main>;
  }
  return <main className="flex flex-col min-h-full bg-background no-scrollbar overflow-y-auto" data-api-unique-id="appactivequeueview-r75001d8d332be93a-s1434765871" data-api-unique-page-name="src/app/components/AppActiveQueueView">
      {/* 1. Operational Header - Warm and clear hierarchy */}
      <header data-controller-name="Queue Header" className="flex flex-col pt-10 px-6 pb-6 bg-card border-b-2 border-border" data-api-unique-id="appactivequeueview-r5146eed1ab831996-s1434765871" data-api-unique-page-name="src/app/components/AppActiveQueueView">
        <div className="flex items-center justify-between mb-2" data-api-unique-id="appactivequeueview-r553d62e3ead0fb4c-s1434765871" data-api-unique-page-name="src/app/components/AppActiveQueueView">
          <h1 className="text-h1 truncate max-w-[70%]" data-api-unique-id="appactivequeueview-r25594fd726d83a3a-s1434765871" data-api-unique-page-name="src/app/components/AppActiveQueueView">Active Queue</h1>
          <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-caption border-2 border-primary/20" data-api-unique-id="appactivequeueview-r43274d46c2fabe58-s1434765871" data-api-unique-page-name="src/app/components/AppActiveQueueView">
            {contextData.queue_status}
          </span>
        </div>
        
        <div className="flex items-center gap-2 text-muted-foreground" data-api-unique-id="appactivequeueview-rbba6de0d85028a07-s1434765871" data-api-unique-page-name="src/app/components/AppActiveQueueView">
          <p className="text-body font-semibold line-clamp-1" data-api-unique-id="appactivequeueview-r53a7573d1739964a-s1434765871" data-api-unique-page-name="src/app/components/AppActiveQueueView">
            {contextData.shift_name}
          </p>
          <span className="w-1.5 h-1.5 rounded-full bg-border" data-api-unique-id="appactivequeueview-r0a851eb3d1bbc2b0-s1434765871" data-api-unique-page-name="src/app/components/AppActiveQueueView" />
          <p className="text-caption text-accent font-extrabold" data-api-unique-id="appactivequeueview-rdd6aa5f21b319d2b-s1434765871" data-api-unique-page-name="src/app/components/AppActiveQueueView">
            {contextData.active_staff_count} STAFF ACTIVE
          </p>
        </div>
      </header>

      {/* 2. Main Content Area - Feature Card implementation */}
      <section data-controller-name="Queue Status" className="flex-1 p-6 space-y-6" data-api-unique-id="appactivequeueview-ra4971c0ab2e2cbe3-s1434765871" data-api-unique-page-name="src/app/components/AppActiveQueueView">
        <Card className="card-feature gap-0 overflow-hidden" data-api-unique-id="appactivequeueview-rd0cd8b2694b57d4b-s1434765871" data-api-unique-page-name="src/app/components/AppActiveQueueView">
          <CardContent className="flex flex-col items-center text-center p-8 gap-0" data-api-unique-id="appactivequeueview-r14b0e7fa5b0a9913-s1434765871" data-api-unique-page-name="src/app/components/AppActiveQueueView">
            <div className="icon-pill mb-6 !bg-secondary !text-secondary-foreground" data-api-unique-id="appactivequeueview-r9d943ffc50c5be94-s1434765871" data-api-unique-page-name="src/app/components/AppActiveQueueView">
              <Timer size={32} strokeWidth={2.5} data-api-unique-id="appactivequeueview-r51fd8bda61794279-s1434765871" data-api-unique-page-name="src/app/components/AppActiveQueueView" />
            </div>
            
            <h2 className="text-h2 mb-4 text-foreground leading-tight" data-api-unique-id="appactivequeueview-r982a45b9c9217097-s1434765871" data-api-unique-page-name="src/app/components/AppActiveQueueView">
              Live Orders Coming Soon
            </h2>
            
            <p className="text-body text-muted-foreground mb-6 max-w-[20rem]" data-api-unique-id="appactivequeueview-reebb7b8da602694a-s1434765871" data-api-unique-page-name="src/app/components/AppActiveQueueView">
              This area is being prepared for the live order queue. Soon, you will be able to manage incoming tickets, track preparation times, and mark orders as ready.
            </p>

            {/* Visual divider for tactile feel */}
            <div className="w-full h-[2px] bg-secondary/50 rounded-full mb-6" data-api-unique-id="appactivequeueview-r13ed27f5747e9d48-s1434765871" data-api-unique-page-name="src/app/components/AppActiveQueueView" />
            
            <div className="flex items-center gap-2 text-caption text-primary font-extrabold uppercase tracking-widest" data-api-unique-id="appactivequeueview-r6600ab1f45f8f824-s1434765871" data-api-unique-page-name="src/app/components/AppActiveQueueView">
              <span className="relative flex h-3 w-3" data-api-unique-id="appactivequeueview-rc0cc3dc9554ce820-s1434765871" data-api-unique-page-name="src/app/components/AppActiveQueueView">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" data-api-unique-id="appactivequeueview-red005e8a3c8859ed-s1434765871" data-api-unique-page-name="src/app/components/AppActiveQueueView"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-primary" data-api-unique-id="appactivequeueview-r467596e4ba7fc11d-s1434765871" data-api-unique-page-name="src/app/components/AppActiveQueueView"></span>
              </span>
              System Ready
            </div>
          </CardContent>
        </Card>

        {/* Informational Footer Area within content flow */}
        <div className="p-4 rounded-3xl bg-muted/50 border-2 border-dashed border-border text-center" data-api-unique-id="appactivequeueview-r969324a97e0d0144-s1434765871" data-api-unique-page-name="src/app/components/AppActiveQueueView">
          <p className="text-caption text-muted-foreground italic" data-api-unique-id="appactivequeueview-r3b09f9b070e8d4df-s1434765871" data-api-unique-page-name="src/app/components/AppActiveQueueView">
            Real-time updates will appear here automatically once the shift begins.
          </p>
        </div>
      </section>

      {/* 
          3. Contextual Navigation 
          Note: handleReturnToDashboard button removed per Constraint 11 (Back button rule).
          Bottom padding added to accommodate the primary-level tab bar (app_page_level = primary).
       */}
      <footer className="h-28 flex items-center justify-center pointer-events-none" data-api-unique-id="appactivequeueview-r59595017a20e5bad-s1434765871" data-api-unique-page-name="src/app/components/AppActiveQueueView">
        {/* Safe area spacer for Bottom Tab Bar */}
      </footer>
    </main>;
};