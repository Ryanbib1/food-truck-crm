'use client'

import React from 'react';
import { Timer, CookingPot, ClipboardList, UtensilsCrossed, RefreshCw, LayoutDashboard } from "lucide-react";
import { MobileButton } from "@/components/ui/mobileButton";
import { Card, CardContent } from "@/components/ui/card";
import EditableImg from '@/@base/EditableImg';
import type { AppInventoryPrepState, AppInventoryPrepHandlers } from '@/app/hooks/useAppInventoryPrep';

interface Props {
  state: AppInventoryPrepState;
  handlers: AppInventoryPrepHandlers;
}

export const AppInventoryPrepView = ({ state, handlers }: Props) => {
  const { loading, error, data } = state;
  const { handleReturnToDashboard, handleRetry } = handlers;

  // ===== Loading State =====
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-background p-6">
        <div className="animate-float-gentle">
          <div className="icon-pill bg-secondary mb-6">
            <RefreshCw className="size-8 animate-spin text-secondary-foreground" strokeWidth={2.5} />
          </div>
        </div>
        <p className="text-h3 text-foreground text-center line-clamp-1">Warming up the oven...</p>
        <p className="text-body text-muted-foreground text-center mt-2 max-w-[20rem]">
          Getting your digital prep station ready for service.
        </p>
      </div>
    );
  }

  // ===== Error State =====
  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-background p-6">
        <div className="icon-pill bg-destructive/10 text-destructive mb-6">
          <RefreshCw className="size-8" strokeWidth={2.5} />
        </div>
        <h2 className="text-h3 text-foreground text-center mb-2">Something went wrong</h2>
        <p className="text-body text-muted-foreground text-center mb-8 max-w-[20rem] line-clamp-2">
          {error || "We couldn't load the prep station. Please try again."}
        </p>
        <MobileButton 
          onClick={handleRetry} 
          variant="default" 
          className="w-full max-w-[200px]"
        >
          Retry
        </MobileButton>
      </div>
    );
  }

  if (!data) return null;

  return (
    <div className="min-h-full bg-background flex flex-col no-scrollbar overflow-y-auto">
      {/* Header Section */}
      <header 
        data-controller-name="Morning Prep Header"
        className="pt-12 pb-6 px-6 flex items-center justify-between gap-4"
      >
        <div className="flex-1">
          <h1 className="text-h2 text-foreground truncate">Morning Prep</h1>
          <p className="text-body text-muted-foreground line-clamp-1">Getting the truck ready for service.</p>
        </div>
        <div className="size-16 shrink-0 rounded-full overflow-hidden border-2 border-secondary shadow-sm">
          <EditableImg 
            propKey="prep-hero-potato"
            keywords="jacket potato food truck"
            description="A warm, steaming jacket potato"
            className="w-full h-full object-cover"
          />
        </div>
      </header>

      <main className="flex-1 px-4 space-y-6 pb-32">
        {/* Status Card */}
        <section data-controller-name="Prep Status">
          <Card className="gap-0 card-feature overflow-hidden border-none !shadow-2xl bg-card">
            <CardContent className="p-6 flex flex-col items-center text-center">
              <div className="icon-pill bg-secondary mb-4 animate-pulse-glow">
                <UtensilsCrossed className="size-8 text-secondary-foreground" strokeWidth={2.5} />
              </div>
              <h2 className="text-h3 text-foreground mb-3 line-clamp-1">Prep Station is Heating Up</h2>
              <p className="text-body text-muted-foreground line-clamp-4">
                We're currently building your digital prep station. Soon, you will be able to track your daily bake times, batch quantities, and topping levels all in one place.
              </p>
            </CardContent>
          </Card>
        </section>

        {/* Features List Section */}
        <section data-controller-name="Prep Features" className="space-y-4">
          <h3 className="text-caption text-muted-foreground px-2">COMING SOON</h3>
          <ul className="space-y-3">
            {[
              { icon: Timer, title: "Bake Schedule", desc: "Track oven batches" },
              { icon: CookingPot, title: "Toppings Management", desc: "Manage beans, cheese, and slaw" },
              { icon: ClipboardList, title: "Daily Restock List", desc: "Automated prep checklists" }
            ].map((item, idx) => (
              <li 
                key={idx}
                className="card flex items-center gap-4 p-4 !shadow-sm border border-border/50"
              >
                <div className="size-12 rounded-full bg-muted flex items-center justify-center shrink-0">
                  <item.icon className="size-6 text-muted-foreground" strokeWidth={2.5} />
                </div>
                <div className="flex-1 min-w-0">
                  <strong className="block text-h3 !text-lg text-foreground truncate">{item.title}</strong>
                  <p className="text-body !text-sm text-muted-foreground truncate">{item.desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </main>

      {/* Fixed Footer CTA - Avoiding Bottom Tab Bar */}
      <footer className="fixed bottom-24 left-0 right-0 px-6 z-10 pointer-events-none">
        <div className="max-w-md mx-auto pointer-events-auto">
          <MobileButton 
            onClick={handleReturnToDashboard} 
            variant="default"
            className="w-full !shadow-glow h-14 text-lg"
          >
            <LayoutDashboard className="mr-2 size-5" strokeWidth={2.5} />
            Return to Dashboard
          </MobileButton>
        </div>
      </footer>
      
      {/* Bottom padding for content to clear the floating button + tab bar */}
      <div className="h-40 shrink-0" />
    </div>
  );
};
