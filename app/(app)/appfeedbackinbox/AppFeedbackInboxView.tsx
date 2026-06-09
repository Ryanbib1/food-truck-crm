'use client'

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

export const AppFeedbackInboxView = ({ state, handlers }: Props) => {
  const { stats, isLoading } = state;
  const { handleNavigateToCustomerList } = handlers;

  // Loading State - Centered and themed
  if (isLoading) {
    return (
      <main className="min-h-full bg-background flex flex-col items-center justify-center p-6 text-center">
        <div className="animate-float-gentle">
          <div className="icon-pill mb-4 bg-secondary shadow-md">
            <ChefHat size={32} strokeWidth={2.5} className="text-secondary-foreground" />
          </div>
        </div>
        <h2 className="text-h3 text-foreground mb-2">Preparing the Inbox...</h2>
        <p className="text-body text-muted-foreground max-w-[18rem]">
          Whisking together your guest reviews for a perfect serve.
        </p>
      </main>
    );
  }

  return (
    <main className="min-h-full bg-background flex flex-col no-scrollbar overflow-y-auto container-texture">
      {/* 1. Header Section */}
      <header 
        data-controller-name="Feedback Header"
        className="pt-10 px-6 pb-6 flex flex-col gap-2"
      >
        <h1 className="text-h2 text-foreground truncate">Guest Feedback</h1>
        <p className="text-body text-muted-foreground line-clamp-2">
          Listen, respond, and perfect the potato.
        </p>
      </header>

      {/* 2. Statistics Section */}
      <section 
        data-controller-name="Quick Stats"
        className="px-6 mb-8"
      >
        {stats ? (
          <div className="flex gap-3 overflow-x-auto no-scrollbar py-2">
            <div className="flex-1 min-w-[140px] bg-card border-2 border-border p-4 rounded-md shadow-sm flex flex-col gap-1">
              <div className="flex items-center gap-2 text-primary">
                <Inbox size={18} strokeWidth={2.5} />
                <span className="text-caption uppercase">Unread</span>
              </div>
              <span className="text-h3 text-foreground">{stats.unread_count}</span>
            </div>
            
            <div className="flex-1 min-w-[140px] bg-card border-2 border-border p-4 rounded-md shadow-sm flex flex-col gap-1">
              <div className="flex items-center gap-2 text-accent">
                <Star size={18} strokeWidth={2.5} />
                <span className="text-caption uppercase">Rating</span>
              </div>
              <span className="text-h3 text-foreground">
                {stats.average_rating !== null ? stats.average_rating.toFixed(1) : '--'}
              </span>
            </div>
          </div>
        ) : (
          <div className="bg-muted/30 rounded-md p-4 border-2 border-dashed border-border text-center">
            <p className="text-caption text-muted-foreground">Statistics unavailable</p>
          </div>
        )}
      </section>

      {/* 3. Filter and Search Section */}
      <section 
        data-controller-name="Inbox Filters"
        className="px-6 mb-6 flex flex-col gap-4"
      >
        <Tabs defaultValue="all" className="w-full">
          <TabsList className="tab-bar w-full flex justify-between gap-1 overflow-x-auto no-scrollbar">
            <TabsTrigger value="all" className="tab-item flex-1 text-sm font-bold data-[state=active]:tab-item-active">
              All Reviews
            </TabsTrigger>
            <TabsTrigger value="needs_reply" className="tab-item flex-1 text-sm font-bold data-[state=active]:tab-item-active">
              Needs Reply
            </TabsTrigger>
            <TabsTrigger value="praise" className="tab-item flex-1 text-sm font-bold data-[state=active]:tab-item-active">
              Praise
            </TabsTrigger>
          </TabsList>
        </Tabs>
        
        <div className="relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" size={20} strokeWidth={2.5} />
          <Input 
            type="search" 
            placeholder="Search feedback..." 
            disabled 
            className="input !pl-12 w-full bg-muted/50 border-border cursor-not-allowed opacity-70"
          />
        </div>
      </section>

      {/* 4. Main Empty State / Coming Soon Section */}
      <section 
        data-controller-name="Baking Status"
        className="flex-1 px-6 flex flex-col justify-center items-center min-h-[40vh] pb-32"
      >
        <Card className="gap-0 card-feature w-full max-w-sm overflow-hidden border-secondary">
          <CardContent className="px-6 pt-8 pb-8 flex flex-col items-center text-center">
            <div className="icon-pill mb-6 bg-secondary scale-110">
              <ChefHat size={32} strokeWidth={2.5} className="text-secondary-foreground" />
            </div>
            
            <h3 className="text-h3 text-foreground mb-3">The Inbox is Baking...</h3>
            
            <p className="text-body text-muted-foreground mb-8 line-clamp-4 max-w-[20rem]">
              We're currently preparing a dedicated space for you to review guest feedback, 
              handle replies with grace, and track satisfaction. Soon, all direct customer 
              thoughts will arrive piping hot right here.
            </p>

            <MobileButton 
              onClick={handleNavigateToCustomerList} 
              variant="default" 
              className="btn-primary w-full h-14 text-lg"
            >
              View Customer List
            </MobileButton>
          </CardContent>
        </Card>
      </section>

      {/* Primary Page Level Bottom Offset */}
      <div className="h-20 w-full shrink-0" aria-hidden="true" />
    </main>
  );
};
