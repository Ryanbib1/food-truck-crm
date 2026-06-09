'use client';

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
export const AppMenuManagerView = ({
  state,
  handlers
}: Props) => {
  // ===== Render Loading =====
  if (state.isLoading) {
    return <main className="flex flex-col items-center justify-center min-h-[100dvh] bg-background p-6" data-api-unique-id="appmenumanagerview-r32de2ec6a4d2b9a9-s354324754" data-api-unique-page-name="src/app/components/AppMenuManagerView">
        <div className="flex flex-col items-center gap-4 animate-float-gentle" data-api-unique-id="appmenumanagerview-rf501495d150604bb-s354324754" data-api-unique-page-name="src/app/components/AppMenuManagerView">
          <div className="icon-pill !bg-primary !text-primary-foreground animate-pulse-glow" data-api-unique-id="appmenumanagerview-r64f62dcaab1600e0-s354324754" data-api-unique-page-name="src/app/components/AppMenuManagerView">
            <Loader2 className="size-8 animate-spin" strokeWidth={2.5} data-api-unique-id="appmenumanagerview-rfda5f707faae5ea8-s354324754" data-api-unique-page-name="src/app/components/AppMenuManagerView" />
          </div>
          <p className="text-h3 text-primary truncate" data-api-unique-id="appmenumanagerview-r991c2c976e42078d-s354324754" data-api-unique-page-name="src/app/components/AppMenuManagerView">Loading your kitchen...</p>
        </div>
      </main>;
  }
  return <article className="min-h-full bg-background font-body text-foreground flex flex-col no-scrollbar overflow-y-auto" data-api-unique-id="appmenumanagerview-rb677af7652b19926-s354324754" data-api-unique-page-name="src/app/components/AppMenuManagerView">
      {/* 1. Page Header Section */}
      <header data-controller-name="Menu Header" className="pt-12 px-6 pb-6 flex flex-col gap-2" data-api-unique-id="appmenumanagerview-r651dc2a0b6794799-s354324754" data-api-unique-page-name="src/app/components/AppMenuManagerView">
        <h1 className="text-h1 text-foreground line-clamp-1" data-api-unique-id="appmenumanagerview-r9e6fefe5849673d5-s354324754" data-api-unique-page-name="src/app/components/AppMenuManagerView">Menu Manager</h1>
        <p className="text-body text-muted-foreground line-clamp-2" data-api-unique-id="appmenumanagerview-r16925a9cb36657c9-s354324754" data-api-unique-page-name="src/app/components/AppMenuManagerView">
          Tweak your toppings and perfect your potatoes.
        </p>
      </header>

      {/* 2. Main Module Shell (Feature Card) */}
      <section data-controller-name="Coming Soon Preview" className="px-4 flex-1 pb-32" data-api-unique-id="appmenumanagerview-rd4811927185f9295-s354324754" data-api-unique-page-name="src/app/components/AppMenuManagerView">
        <Card className="card-feature gap-0 overflow-hidden border-2 border-secondary shadow-2xl" data-api-unique-id="appmenumanagerview-rc1c5a970a520e7f8-s354324754" data-api-unique-page-name="src/app/components/AppMenuManagerView">
          <div className="relative h-48 w-full bg-muted overflow-hidden" data-api-unique-id="appmenumanagerview-r10062e28b30e1383-s354324754" data-api-unique-page-name="src/app/components/AppMenuManagerView">
             <EditableImg propKey="menu_manager_preview" keywords="jacket potato food truck kitchen" description="A steaming hot jacket potato with fresh herbs" className="w-full h-full object-cover" data-api-unique-id="appmenumanagerview-rfd27168d210045fc-s354324754" data-api-unique-page-name="src/app/components/AppMenuManagerView" />
             <div className="absolute top-4 left-4" data-api-unique-id="appmenumanagerview-rc1e548b8247c45c9-s354324754" data-api-unique-page-name="src/app/components/AppMenuManagerView">
                <div className="icon-pill !bg-white/90 !text-primary shadow-md" data-api-unique-id="appmenumanagerview-r060d96dd1efc8889-s354324754" data-api-unique-page-name="src/app/components/AppMenuManagerView">
                   <Utensils className="size-7" strokeWidth={2.5} data-api-unique-id="appmenumanagerview-ra04ee66a4a1515b3-s354324754" data-api-unique-page-name="src/app/components/AppMenuManagerView" />
                </div>
             </div>
             <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" data-api-unique-id="appmenumanagerview-rff14d84875481fb7-s354324754" data-api-unique-page-name="src/app/components/AppMenuManagerView" />
          </div>

          <CardHeader className="pt-6 px-4 pb-2" data-api-unique-id="appmenumanagerview-r6dd5d09f713b1464-s354324754" data-api-unique-page-name="src/app/components/AppMenuManagerView">
            <CardTitle className="text-h3 text-foreground flex items-center gap-2" data-api-unique-id="appmenumanagerview-rea8c47b3b95b5e46-s354324754" data-api-unique-page-name="src/app/components/AppMenuManagerView">
              <Sparkles className="size-5 text-accent" strokeWidth={2.5} data-api-unique-id="appmenumanagerview-r1e1f68c5961486b5-s354324754" data-api-unique-page-name="src/app/components/AppMenuManagerView" />
              <span className="line-clamp-1" data-api-unique-id="appmenumanagerview-r5a6e3b60e85f276d-s354324754" data-api-unique-page-name="src/app/components/AppMenuManagerView">The Prep Station is Warming Up</span>
            </CardTitle>
            <p className="text-body text-muted-foreground mt-2 line-clamp-3" data-api-unique-id="appmenumanagerview-r8d46f0791de806b6-s354324754" data-api-unique-page-name="src/app/components/AppMenuManagerView">
              We are currently building your ultimate menu control toolkit. 
              Soon, you will be able to manage your daily offerings right from the truck.
            </p>
          </CardHeader>

          <CardContent className="px-3 pb-6 flex flex-col gap-4" data-api-unique-id="appmenumanagerview-re30bc8d26ed71cd1-s354324754" data-api-unique-page-name="src/app/components/AppMenuManagerView">
            <div className="divider mx-1 opacity-50" data-api-unique-id="appmenumanagerview-r1948611051cdfbfe-s354324754" data-api-unique-page-name="src/app/components/AppMenuManagerView" />
            
            <ul className="flex flex-col gap-5 mt-2" data-api-unique-id="appmenumanagerview-ra05e4668ed93041b-s354324754" data-api-unique-page-name="src/app/components/AppMenuManagerView">
              <li className="flex items-center gap-4 group" data-api-unique-id="appmenumanagerview-r9b22a00f569a968b-s354324754" data-api-unique-page-name="src/app/components/AppMenuManagerView">
                <div className="size-12 rounded-full bg-muted flex items-center justify-center text-secondary-foreground shrink-0 border-2 border-secondary/30" data-api-unique-id="appmenumanagerview-r3d99e7cfcd942707-s354324754" data-api-unique-page-name="src/app/components/AppMenuManagerView">
                  <PenLine className="size-6" strokeWidth={2.5} data-api-unique-id="appmenumanagerview-r5555eba387e26abd-s354324754" data-api-unique-page-name="src/app/components/AppMenuManagerView" />
                </div>
                <span className="text-body font-bold text-foreground truncate" data-api-unique-id="appmenumanagerview-r178fe66ef9d2ae8d-s354324754" data-api-unique-page-name="src/app/components/AppMenuManagerView">Customise Spuds & Fillings</span>
              </li>
              
              <li className="flex items-center gap-4 group" data-api-unique-id="appmenumanagerview-rfc96628c83ab63f5-s354324754" data-api-unique-page-name="src/app/components/AppMenuManagerView">
                <div className="size-12 rounded-full bg-muted flex items-center justify-center text-secondary-foreground shrink-0 border-2 border-secondary/30" data-api-unique-id="appmenumanagerview-rf898ad69314b7fb9-s354324754" data-api-unique-page-name="src/app/components/AppMenuManagerView">
                  <ToggleLeft className="size-6" strokeWidth={2.5} data-api-unique-id="appmenumanagerview-r99fa63ec030bc77d-s354324754" data-api-unique-page-name="src/app/components/AppMenuManagerView" />
                </div>
                <span className="text-body font-bold text-foreground truncate" data-api-unique-id="appmenumanagerview-r839bafec588bc536-s354324754" data-api-unique-page-name="src/app/components/AppMenuManagerView">One-Tap 'Out of Stock' Controls</span>
              </li>

              <li className="flex items-center gap-4 group" data-api-unique-id="appmenumanagerview-rc38b2e882be303f6-s354324754" data-api-unique-page-name="src/app/components/AppMenuManagerView">
                <div className="size-12 rounded-full bg-muted flex items-center justify-center text-secondary-foreground shrink-0 border-2 border-secondary/30" data-api-unique-id="appmenumanagerview-rc44d552e6d6ac33c-s354324754" data-api-unique-page-name="src/app/components/AppMenuManagerView">
                  <Tag className="size-6" strokeWidth={2.5} data-api-unique-id="appmenumanagerview-r931a298d98df7d73-s354324754" data-api-unique-page-name="src/app/components/AppMenuManagerView" />
                </div>
                <span className="text-body font-bold text-foreground truncate" data-api-unique-id="appmenumanagerview-re1eda04a9e22c30a-s354324754" data-api-unique-page-name="src/app/components/AppMenuManagerView">Live Pricing Adjustments</span>
              </li>
            </ul>
          </CardContent>
        </Card>
      </section>

      {/* 3. Action/Footer Area - Sticky/Fixed at bottom with Tab Bar avoidance */}
      {/* Since app_page_level is primary, we need heavy bottom padding to clear the 80px+ tab bar */}
      <footer data-controller-name="Navigation" className="fixed bottom-0 left-0 right-0 bg-background p-4 pb-28 border-t border-border z-10" data-api-unique-id="appmenumanagerview-r3905d9dbb507bc66-s354324754" data-api-unique-page-name="src/app/components/AppMenuManagerView">
        <MobileButton onClick={handlers.handleReturnToDashboard} variant="default" size="lg" className="w-full !h-14 !text-lg !rounded-full shadow-glow active:scale-[0.98] transition-all" data-api-unique-id="appmenumanagerview-r45e8130790267d1f-s354324754" data-api-unique-page-name="src/app/components/AppMenuManagerView">
          Return to Dashboard
        </MobileButton>
      </footer>
    </article>;
};
export default AppMenuManagerView;