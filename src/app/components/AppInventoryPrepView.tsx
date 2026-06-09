'use client';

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
export const AppInventoryPrepView = ({
  state,
  handlers
}: Props) => {
  const {
    loading,
    error,
    data
  } = state;
  const {
    handleReturnToDashboard,
    handleRetry
  } = handlers;

  // ===== Loading State =====
  if (loading) {
    return <div className="flex flex-col items-center justify-center min-h-screen bg-background p-6" data-api-unique-id="appinventoryprepview-r636e81e269cc66d0-s3506944054" data-api-unique-page-name="src/app/components/AppInventoryPrepView">
        <div className="animate-float-gentle" data-api-unique-id="appinventoryprepview-r480f15404ffec32a-s3506944054" data-api-unique-page-name="src/app/components/AppInventoryPrepView">
          <div className="icon-pill bg-secondary mb-6" data-api-unique-id="appinventoryprepview-r74e977d2b49336bd-s3506944054" data-api-unique-page-name="src/app/components/AppInventoryPrepView">
            <RefreshCw className="size-8 animate-spin text-secondary-foreground" strokeWidth={2.5} data-api-unique-id="appinventoryprepview-rdeea582aa663bfb1-s3506944054" data-api-unique-page-name="src/app/components/AppInventoryPrepView" />
          </div>
        </div>
        <p className="text-h3 text-foreground text-center line-clamp-1" data-api-unique-id="appinventoryprepview-r683aa11f48d60661-s3506944054" data-api-unique-page-name="src/app/components/AppInventoryPrepView">Warming up the oven...</p>
        <p className="text-body text-muted-foreground text-center mt-2 max-w-[20rem]" data-api-unique-id="appinventoryprepview-r771fea4351f082d6-s3506944054" data-api-unique-page-name="src/app/components/AppInventoryPrepView">
          Getting your digital prep station ready for service.
        </p>
      </div>;
  }

  // ===== Error State =====
  if (error) {
    return <div className="flex flex-col items-center justify-center min-h-screen bg-background p-6" data-api-unique-id="appinventoryprepview-r0030c670c60ae9d6-s3506944054" data-api-unique-page-name="src/app/components/AppInventoryPrepView">
        <div className="icon-pill bg-destructive/10 text-destructive mb-6" data-api-unique-id="appinventoryprepview-rec9275c0bee1c3e0-s3506944054" data-api-unique-page-name="src/app/components/AppInventoryPrepView">
          <RefreshCw className="size-8" strokeWidth={2.5} data-api-unique-id="appinventoryprepview-ra1ec64675cc15c57-s3506944054" data-api-unique-page-name="src/app/components/AppInventoryPrepView" />
        </div>
        <h2 className="text-h3 text-foreground text-center mb-2" data-api-unique-id="appinventoryprepview-r3ff3a78bbadecb7f-s3506944054" data-api-unique-page-name="src/app/components/AppInventoryPrepView">Something went wrong</h2>
        <p className="text-body text-muted-foreground text-center mb-8 max-w-[20rem] line-clamp-2" data-api-unique-id="appinventoryprepview-rffb0d0f6cc9fe706-s3506944054" data-api-unique-page-name="src/app/components/AppInventoryPrepView">
          {error || "We couldn't load the prep station. Please try again."}
        </p>
        <MobileButton onClick={handleRetry} variant="default" className="w-full max-w-[200px]" data-api-unique-id="appinventoryprepview-r2b3ae51aa1ad95df-s3506944054" data-api-unique-page-name="src/app/components/AppInventoryPrepView">
          Retry
        </MobileButton>
      </div>;
  }
  if (!data) return null;
  return <div className="min-h-full bg-background flex flex-col no-scrollbar overflow-y-auto" data-api-unique-id="appinventoryprepview-r09d8159437b8ab10-s3506944054" data-api-unique-page-name="src/app/components/AppInventoryPrepView">
      {/* Header Section */}
      <header data-controller-name="Morning Prep Header" className="pt-12 pb-6 px-6 flex items-center justify-between gap-4" data-api-unique-id="appinventoryprepview-r424e8bdd2cc9fde8-s3506944054" data-api-unique-page-name="src/app/components/AppInventoryPrepView">
        <div className="flex-1" data-api-unique-id="appinventoryprepview-r8982393055941d30-s3506944054" data-api-unique-page-name="src/app/components/AppInventoryPrepView">
          <h1 className="text-h2 text-foreground truncate" data-api-unique-id="appinventoryprepview-r1ccd661759ef6fff-s3506944054" data-api-unique-page-name="src/app/components/AppInventoryPrepView">Morning Prep</h1>
          <p className="text-body text-muted-foreground line-clamp-1" data-api-unique-id="appinventoryprepview-rda3ea4e48dc50da4-s3506944054" data-api-unique-page-name="src/app/components/AppInventoryPrepView">Getting the truck ready for service.</p>
        </div>
        <div className="size-16 shrink-0 rounded-full overflow-hidden border-2 border-secondary shadow-sm" data-api-unique-id="appinventoryprepview-rda2167b0b4fa8519-s3506944054" data-api-unique-page-name="src/app/components/AppInventoryPrepView">
          <EditableImg propKey="prep-hero-potato" keywords="jacket potato food truck" description="A warm, steaming jacket potato" className="w-full h-full object-cover" data-api-unique-id="appinventoryprepview-r536027b7901789e5-s3506944054" data-api-unique-page-name="src/app/components/AppInventoryPrepView" />
        </div>
      </header>

      <main className="flex-1 px-4 space-y-6 pb-32" data-api-unique-id="appinventoryprepview-r7da60bbd588c70b8-s3506944054" data-api-unique-page-name="src/app/components/AppInventoryPrepView">
        {/* Status Card */}
        <section data-controller-name="Prep Status" data-api-unique-id="appinventoryprepview-r436598cd9326efe4-s3506944054" data-api-unique-page-name="src/app/components/AppInventoryPrepView">
          <Card className="gap-0 card-feature overflow-hidden border-none !shadow-2xl bg-card" data-api-unique-id="appinventoryprepview-r89250f158f868b33-s3506944054" data-api-unique-page-name="src/app/components/AppInventoryPrepView">
            <CardContent className="p-6 flex flex-col items-center text-center" data-api-unique-id="appinventoryprepview-rb4cb5515f5c41e55-s3506944054" data-api-unique-page-name="src/app/components/AppInventoryPrepView">
              <div className="icon-pill bg-secondary mb-4 animate-pulse-glow" data-api-unique-id="appinventoryprepview-r043cf6a5a35e8878-s3506944054" data-api-unique-page-name="src/app/components/AppInventoryPrepView">
                <UtensilsCrossed className="size-8 text-secondary-foreground" strokeWidth={2.5} data-api-unique-id="appinventoryprepview-r151aaf78b16cd0ed-s3506944054" data-api-unique-page-name="src/app/components/AppInventoryPrepView" />
              </div>
              <h2 className="text-h3 text-foreground mb-3 line-clamp-1" data-api-unique-id="appinventoryprepview-r667818168a8b4355-s3506944054" data-api-unique-page-name="src/app/components/AppInventoryPrepView">Prep Station is Heating Up</h2>
              <p className="text-body text-muted-foreground line-clamp-4" data-api-unique-id="appinventoryprepview-rff053fa3207f076f-s3506944054" data-api-unique-page-name="src/app/components/AppInventoryPrepView">
                We're currently building your digital prep station. Soon, you will be able to track your daily bake times, batch quantities, and topping levels all in one place.
              </p>
            </CardContent>
          </Card>
        </section>

        {/* Features List Section */}
        <section data-controller-name="Prep Features" className="space-y-4" data-api-unique-id="appinventoryprepview-r619c8bdc47465916-s3506944054" data-api-unique-page-name="src/app/components/AppInventoryPrepView">
          <h3 className="text-caption text-muted-foreground px-2" data-api-unique-id="appinventoryprepview-rb5d49f38c5ceff0a-s3506944054" data-api-unique-page-name="src/app/components/AppInventoryPrepView">COMING SOON</h3>
          <ul className="space-y-3" data-api-unique-id="appinventoryprepview-r69aebe14639a226e-s3506944054" data-api-unique-page-name="src/app/components/AppInventoryPrepView">
            {[{
            icon: Timer,
            title: "Bake Schedule",
            desc: "Track oven batches"
          }, {
            icon: CookingPot,
            title: "Toppings Management",
            desc: "Manage beans, cheese, and slaw"
          }, {
            icon: ClipboardList,
            title: "Daily Restock List",
            desc: "Automated prep checklists"
          }].map((item, index) => <li key={index} className="card flex items-center gap-4 p-4 !shadow-sm border border-border/50" data-api-unique-id="appinventoryprepview-r329965684c3d4a47-s3506944054" data-api-unique-page-name="src/app/components/AppInventoryPrepView" data-api-in-loop="1">
                <div className="size-12 rounded-full bg-muted flex items-center justify-center shrink-0" data-api-unique-id="appinventoryprepview-rd706a4a99f5a2868-s3506944054" data-api-unique-page-name="src/app/components/AppInventoryPrepView" data-api-in-loop="1">
                  <item.icon className="size-6 text-muted-foreground" strokeWidth={2.5} data-api-unique-id="appinventoryprepview-r6220ee7dd41bd6d8-s3506944054" data-api-unique-page-name="src/app/components/AppInventoryPrepView" data-api-in-loop="1" data-api-bind-info={`list-${index}-icon`} data-api-map-var-name='item' />
                </div>
                <div className="flex-1 min-w-0" data-api-unique-id="appinventoryprepview-ra747989923638933-s3506944054" data-api-unique-page-name="src/app/components/AppInventoryPrepView" data-api-in-loop="1">
                  <strong className="block text-h3 !text-lg text-foreground truncate" data-api-unique-id="appinventoryprepview-r1f3fb557d156c76b-s3506944054" data-api-unique-page-name="src/app/components/AppInventoryPrepView" data-api-in-loop="1" data-api-bind-info={`list-${index}-title`} data-api-map-var-name='item'>{item.title}</strong>
                  <p className="text-body !text-sm text-muted-foreground truncate" data-api-unique-id="appinventoryprepview-red9f9524773a2809-s3506944054" data-api-unique-page-name="src/app/components/AppInventoryPrepView" data-api-in-loop="1" data-api-bind-info={`list-${index}-desc`} data-api-map-var-name='item'>{item.desc}</p>
                </div>
              </li>)}
          </ul>
        </section>
      </main>

      {/* Fixed Footer CTA - Avoiding Bottom Tab Bar */}
      <footer className="fixed bottom-24 left-0 right-0 px-6 z-10 pointer-events-none" data-api-unique-id="appinventoryprepview-r7634dff3385f601f-s3506944054" data-api-unique-page-name="src/app/components/AppInventoryPrepView">
        <div className="max-w-md mx-auto pointer-events-auto" data-api-unique-id="appinventoryprepview-r2d1fa7e4501156d7-s3506944054" data-api-unique-page-name="src/app/components/AppInventoryPrepView">
          <MobileButton onClick={handleReturnToDashboard} variant="default" className="w-full !shadow-glow h-14 text-lg" data-api-unique-id="appinventoryprepview-r33abb13bd6c3d124-s3506944054" data-api-unique-page-name="src/app/components/AppInventoryPrepView">
            <LayoutDashboard className="mr-2 size-5" strokeWidth={2.5} data-api-unique-id="appinventoryprepview-r7befab69f3e4b2a8-s3506944054" data-api-unique-page-name="src/app/components/AppInventoryPrepView" />
            Return to Dashboard
          </MobileButton>
        </div>
      </footer>
      
      {/* Bottom padding for content to clear the floating button + tab bar */}
      <div className="h-40 shrink-0" data-api-unique-id="appinventoryprepview-rc6e1be7a969e7517-s3506944054" data-api-unique-page-name="src/app/components/AppInventoryPrepView" />
    </div>;
};