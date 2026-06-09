'use client';

import React from 'react';
import { ChefHat, Search, Star, Inbox } from "lucide-react";
import { MobileButton } from "@/components/ui/mobileButton";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { AppFeedbackInboxState, AppFeedbackInboxHandlers } from '@/app/hooks/useAppFeedbackInbox';
interface Props {
  state: AppFeedbackInboxState;
  handlers: AppFeedbackInboxHandlers;
}
export const AppFeedbackInboxView = ({
  state,
  handlers
}: Props) => {
  const {
    stats,
    isLoading
  } = state;
  const {
    handleNavigateToCustomerList
  } = handlers;

  // Loading State - Centered and themed
  if (isLoading) {
    return <main className="min-h-full bg-background flex flex-col items-center justify-center p-6 text-center" data-api-unique-id="appfeedbackinboxview-r75590d85acb8403d-s2776646363" data-api-unique-page-name="src/app/components/AppFeedbackInboxView">
        <div className="animate-float-gentle" data-api-unique-id="appfeedbackinboxview-r7335bb0df91953a6-s2776646363" data-api-unique-page-name="src/app/components/AppFeedbackInboxView">
          <div className="icon-pill mb-4 bg-secondary shadow-md" data-api-unique-id="appfeedbackinboxview-re3446623106772d0-s2776646363" data-api-unique-page-name="src/app/components/AppFeedbackInboxView">
            <ChefHat size={32} strokeWidth={2.5} className="text-secondary-foreground" data-api-unique-id="appfeedbackinboxview-r47df14743709c0b3-s2776646363" data-api-unique-page-name="src/app/components/AppFeedbackInboxView" />
          </div>
        </div>
        <h2 className="text-h3 text-foreground mb-2" data-api-unique-id="appfeedbackinboxview-r60f7b040f6b300aa-s2776646363" data-api-unique-page-name="src/app/components/AppFeedbackInboxView">Preparing the Inbox...</h2>
        <p className="text-body text-muted-foreground max-w-[18rem]" data-api-unique-id="appfeedbackinboxview-raab0a5681b0bddc6-s2776646363" data-api-unique-page-name="src/app/components/AppFeedbackInboxView">
          Whisking together your guest reviews for a perfect serve.
        </p>
      </main>;
  }
  return <main className="min-h-full bg-background flex flex-col no-scrollbar overflow-y-auto container-texture" data-api-unique-id="appfeedbackinboxview-rb4643d3163dc0db7-s2776646363" data-api-unique-page-name="src/app/components/AppFeedbackInboxView">
      {/* 1. Header Section */}
      <header data-controller-name="Feedback Header" className="pt-10 px-6 pb-6 flex flex-col gap-2" data-api-unique-id="appfeedbackinboxview-r889b2c6958f55a50-s2776646363" data-api-unique-page-name="src/app/components/AppFeedbackInboxView">
        <h1 className="text-h2 text-foreground truncate" data-api-unique-id="appfeedbackinboxview-r8344b8333628ff05-s2776646363" data-api-unique-page-name="src/app/components/AppFeedbackInboxView">Guest Feedback</h1>
        <p className="text-body text-muted-foreground line-clamp-2" data-api-unique-id="appfeedbackinboxview-r88ab0ac29d153e03-s2776646363" data-api-unique-page-name="src/app/components/AppFeedbackInboxView">
          Listen, respond, and perfect the potato.
        </p>
      </header>

      {/* 2. Statistics Section */}
      <section data-controller-name="Quick Stats" className="px-6 mb-8" data-api-unique-id="appfeedbackinboxview-r2691532783026c38-s2776646363" data-api-unique-page-name="src/app/components/AppFeedbackInboxView">
        {stats ? <div className="flex gap-3 overflow-x-auto no-scrollbar py-2" data-api-unique-id="appfeedbackinboxview-re6a4852fad58df9d-s2776646363" data-api-unique-page-name="src/app/components/AppFeedbackInboxView">
            <div className="flex-1 min-w-[140px] bg-card border-2 border-border p-4 rounded-md shadow-sm flex flex-col gap-1" data-api-unique-id="appfeedbackinboxview-r055bc2a88751ff2a-s2776646363" data-api-unique-page-name="src/app/components/AppFeedbackInboxView">
              <div className="flex items-center gap-2 text-primary" data-api-unique-id="appfeedbackinboxview-redbd961c0153b512-s2776646363" data-api-unique-page-name="src/app/components/AppFeedbackInboxView">
                <Inbox size={18} strokeWidth={2.5} data-api-unique-id="appfeedbackinboxview-rdfdb86b04ab89ed9-s2776646363" data-api-unique-page-name="src/app/components/AppFeedbackInboxView" />
                <span className="text-caption uppercase" data-api-unique-id="appfeedbackinboxview-r21c2777d32d8aa58-s2776646363" data-api-unique-page-name="src/app/components/AppFeedbackInboxView">Unread</span>
              </div>
              <span className="text-h3 text-foreground" data-api-unique-id="appfeedbackinboxview-red3186a5e2cd0b71-s2776646363" data-api-unique-page-name="src/app/components/AppFeedbackInboxView">{stats.unread_count}</span>
            </div>
            
            <div className="flex-1 min-w-[140px] bg-card border-2 border-border p-4 rounded-md shadow-sm flex flex-col gap-1" data-api-unique-id="appfeedbackinboxview-r8669b6f4491183f6-s2776646363" data-api-unique-page-name="src/app/components/AppFeedbackInboxView">
              <div className="flex items-center gap-2 text-accent" data-api-unique-id="appfeedbackinboxview-rbfe5e91c7b61f541-s2776646363" data-api-unique-page-name="src/app/components/AppFeedbackInboxView">
                <Star size={18} strokeWidth={2.5} data-api-unique-id="appfeedbackinboxview-r8ede1b2642bbec2d-s2776646363" data-api-unique-page-name="src/app/components/AppFeedbackInboxView" />
                <span className="text-caption uppercase" data-api-unique-id="appfeedbackinboxview-re54b03c4b7a74627-s2776646363" data-api-unique-page-name="src/app/components/AppFeedbackInboxView">Rating</span>
              </div>
              <span className="text-h3 text-foreground" data-api-unique-id="appfeedbackinboxview-r13c5908dda919e20-s2776646363" data-api-unique-page-name="src/app/components/AppFeedbackInboxView">
                {stats.average_rating !== null ? stats.average_rating.toFixed(1) : '--'}
              </span>
            </div>
          </div> : <div className="bg-muted/30 rounded-md p-4 border-2 border-dashed border-border text-center" data-api-unique-id="appfeedbackinboxview-rf5a62fc0e0529a01-s2776646363" data-api-unique-page-name="src/app/components/AppFeedbackInboxView">
            <p className="text-caption text-muted-foreground" data-api-unique-id="appfeedbackinboxview-rbe0470ab71adc402-s2776646363" data-api-unique-page-name="src/app/components/AppFeedbackInboxView">Statistics unavailable</p>
          </div>}
      </section>

      {/* 3. Filter and Search Section */}
      <section data-controller-name="Inbox Filters" className="px-6 mb-6 flex flex-col gap-4" data-api-unique-id="appfeedbackinboxview-r8969f0ff6871ff76-s2776646363" data-api-unique-page-name="src/app/components/AppFeedbackInboxView">
        <Tabs defaultValue="all" className="w-full" data-api-unique-id="appfeedbackinboxview-rf2cd50a890e93a68-s2776646363" data-api-unique-page-name="src/app/components/AppFeedbackInboxView">
          <TabsList className="tab-bar w-full flex justify-between gap-1 overflow-x-auto no-scrollbar" data-api-unique-id="appfeedbackinboxview-rb259395d01e0b3b4-s2776646363" data-api-unique-page-name="src/app/components/AppFeedbackInboxView">
            <TabsTrigger value="all" className="tab-item flex-1 text-sm font-bold data-[state=active]:tab-item-active" data-api-unique-id="appfeedbackinboxview-rc6a9be6aa2482cc4-s2776646363" data-api-unique-page-name="src/app/components/AppFeedbackInboxView">
              All Reviews
            </TabsTrigger>
            <TabsTrigger value="needs_reply" className="tab-item flex-1 text-sm font-bold data-[state=active]:tab-item-active" data-api-unique-id="appfeedbackinboxview-rf039929031c7c7d6-s2776646363" data-api-unique-page-name="src/app/components/AppFeedbackInboxView">
              Needs Reply
            </TabsTrigger>
            <TabsTrigger value="praise" className="tab-item flex-1 text-sm font-bold data-[state=active]:tab-item-active" data-api-unique-id="appfeedbackinboxview-r78b4118b39f238fb-s2776646363" data-api-unique-page-name="src/app/components/AppFeedbackInboxView">
              Praise
            </TabsTrigger>
          </TabsList>
        </Tabs>
        
        <div className="relative group" data-api-unique-id="appfeedbackinboxview-rac663c1fb39cae50-s2776646363" data-api-unique-page-name="src/app/components/AppFeedbackInboxView">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" size={20} strokeWidth={2.5} data-api-unique-id="appfeedbackinboxview-rb6f130e5bd50f0b7-s2776646363" data-api-unique-page-name="src/app/components/AppFeedbackInboxView" />
          <Input type="search" placeholder="Search feedback..." disabled className="input !pl-12 w-full bg-muted/50 border-border cursor-not-allowed opacity-70" data-api-unique-id="appfeedbackinboxview-rf4287dc5e3cdc1a3-s2776646363" data-api-unique-page-name="src/app/components/AppFeedbackInboxView" />
        </div>
      </section>

      {/* 4. Main Empty State / Coming Soon Section */}
      <section data-controller-name="Baking Status" className="flex-1 px-6 flex flex-col justify-center items-center min-h-[40vh] pb-32" data-api-unique-id="appfeedbackinboxview-r3e6661345f3097b2-s2776646363" data-api-unique-page-name="src/app/components/AppFeedbackInboxView">
        <Card className="gap-0 card-feature w-full max-w-sm overflow-hidden border-secondary" data-api-unique-id="appfeedbackinboxview-r667c16907d508ce0-s2776646363" data-api-unique-page-name="src/app/components/AppFeedbackInboxView">
          <CardContent className="px-6 pt-8 pb-8 flex flex-col items-center text-center" data-api-unique-id="appfeedbackinboxview-r703438f1addb2f3f-s2776646363" data-api-unique-page-name="src/app/components/AppFeedbackInboxView">
            <div className="icon-pill mb-6 bg-secondary scale-110" data-api-unique-id="appfeedbackinboxview-rc75551f5c10f6ad6-s2776646363" data-api-unique-page-name="src/app/components/AppFeedbackInboxView">
              <ChefHat size={32} strokeWidth={2.5} className="text-secondary-foreground" data-api-unique-id="appfeedbackinboxview-r61f77a1aa295719c-s2776646363" data-api-unique-page-name="src/app/components/AppFeedbackInboxView" />
            </div>
            
            <h3 className="text-h3 text-foreground mb-3" data-api-unique-id="appfeedbackinboxview-r3fefb3504d244502-s2776646363" data-api-unique-page-name="src/app/components/AppFeedbackInboxView">The Inbox is Baking...</h3>
            
            <p className="text-body text-muted-foreground mb-8 line-clamp-4 max-w-[20rem]" data-api-unique-id="appfeedbackinboxview-ra19c048ba88fc8ac-s2776646363" data-api-unique-page-name="src/app/components/AppFeedbackInboxView">
              We're currently preparing a dedicated space for you to review guest feedback, 
              handle replies with grace, and track satisfaction. Soon, all direct customer 
              thoughts will arrive piping hot right here.
            </p>

            <MobileButton onClick={handleNavigateToCustomerList} variant="default" className="btn-primary w-full h-14 text-lg" data-api-unique-id="appfeedbackinboxview-rae481a07acaaba3f-s2776646363" data-api-unique-page-name="src/app/components/AppFeedbackInboxView">
              View Customer List
            </MobileButton>
          </CardContent>
        </Card>
      </section>

      {/* Primary Page Level Bottom Offset */}
      <div className="h-20 w-full shrink-0" aria-hidden="true" data-api-unique-id="appfeedbackinboxview-r3d47331cc0697f5c-s2776646363" data-api-unique-page-name="src/app/components/AppFeedbackInboxView" />
    </main>;
};