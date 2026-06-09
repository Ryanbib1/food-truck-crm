'use client'

import React from 'react';
import { MobileButton } from "@/components/ui/mobileButton";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Utensils, PenLine, ToggleLeft, Tag, Loader2, Sparkles } from 'lucide-react';
import type { AppMenuManagerState, AppMenuManagerHandlers } from '@/app/hooks/useAppMenuManager';
import EditableImg from '@/@base/EditableImg';

interface Props {
  state: AppMenuManagerState;
  handlers: AppMenuManagerHandlers;
}

export const AppMenuManagerView = ({ state, handlers }: Props) => {
  // ===== Render Loading =====
  if (state.isLoading) {
    return (
      <main className="flex flex-col items-center justify-center min-h-[100dvh] bg-background p-6">
        <div className="flex flex-col items-center gap-4 animate-float-gentle">
          <div className="icon-pill !bg-primary !text-primary-foreground animate-pulse-glow">
            <Loader2 className="size-8 animate-spin" strokeWidth={2.5} />
          </div>
          <p className="text-h3 text-primary truncate">Loading your kitchen...</p>
        </div>
      </main>
    );
  }

  return (
    <article className="min-h-full bg-background font-body text-foreground flex flex-col no-scrollbar overflow-y-auto">
      {/* 1. Page Header Section */}
      <header 
        data-controller-name="Menu Header"
        className="pt-12 px-6 pb-6 flex flex-col gap-2"
      >
        <h1 className="text-h1 text-foreground line-clamp-1">Menu Manager</h1>
        <p className="text-body text-muted-foreground line-clamp-2">
          Tweak your toppings and perfect your potatoes.
        </p>
      </header>

      {/* 2. Main Module Shell (Feature Card) */}
      <section 
        data-controller-name="Coming Soon Preview"
        className="px-4 flex-1 pb-32"
      >
        <Card className="card-feature gap-0 overflow-hidden border-2 border-secondary shadow-2xl">
          <div className="relative h-48 w-full bg-muted overflow-hidden">
             <EditableImg 
                propKey="menu_manager_preview"
                keywords="jacket potato food truck kitchen"
                description="A steaming hot jacket potato with fresh herbs"
                className="w-full h-full object-cover"
             />
             <div className="absolute top-4 left-4">
                <div className="icon-pill !bg-white/90 !text-primary shadow-md">
                   <Utensils className="size-7" strokeWidth={2.5} />
                </div>
             </div>
             <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
          </div>

          <CardHeader className="pt-6 px-4 pb-2">
            <CardTitle className="text-h3 text-foreground flex items-center gap-2">
              <Sparkles className="size-5 text-accent" strokeWidth={2.5} />
              <span className="line-clamp-1">The Prep Station is Warming Up</span>
            </CardTitle>
            <p className="text-body text-muted-foreground mt-2 line-clamp-3">
              We are currently building your ultimate menu control toolkit. 
              Soon, you will be able to manage your daily offerings right from the truck.
            </p>
          </CardHeader>

          <CardContent className="px-3 pb-6 flex flex-col gap-4">
            <div className="divider mx-1 opacity-50" />
            
            <ul className="flex flex-col gap-5 mt-2">
              <li className="flex items-center gap-4 group">
                <div className="size-12 rounded-full bg-muted flex items-center justify-center text-secondary-foreground shrink-0 border-2 border-secondary/30">
                  <PenLine className="size-6" strokeWidth={2.5} />
                </div>
                <span className="text-body font-bold text-foreground truncate">Customise Spuds & Fillings</span>
              </li>
              
              <li className="flex items-center gap-4 group">
                <div className="size-12 rounded-full bg-muted flex items-center justify-center text-secondary-foreground shrink-0 border-2 border-secondary/30">
                  <ToggleLeft className="size-6" strokeWidth={2.5} />
                </div>
                <span className="text-body font-bold text-foreground truncate">One-Tap 'Out of Stock' Controls</span>
              </li>

              <li className="flex items-center gap-4 group">
                <div className="size-12 rounded-full bg-muted flex items-center justify-center text-secondary-foreground shrink-0 border-2 border-secondary/30">
                  <Tag className="size-6" strokeWidth={2.5} />
                </div>
                <span className="text-body font-bold text-foreground truncate">Live Pricing Adjustments</span>
              </li>
            </ul>
          </CardContent>
        </Card>
      </section>

      {/* 3. Action/Footer Area - Sticky/Fixed at bottom with Tab Bar avoidance */}
      {/* Since app_page_level is primary, we need heavy bottom padding to clear the 80px+ tab bar */}
      <footer 
        data-controller-name="Navigation"
        className="fixed bottom-0 left-0 right-0 bg-background p-4 pb-28 border-t border-border z-10"
      >
        <MobileButton 
          onClick={handlers.handleReturnToDashboard} 
          variant="default" 
          size="lg"
          className="w-full !h-14 !text-lg !rounded-full shadow-glow active:scale-[0.98] transition-all"
        >
          Return to Dashboard
        </MobileButton>
      </footer>
    </article>
  );
};

export default AppMenuManagerView;
