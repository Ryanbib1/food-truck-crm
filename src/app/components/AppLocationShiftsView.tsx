'use client';

import React from 'react';
import { Calendar, Users, MapPin, Loader2, Info } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import EditableImg from '@/@base/EditableImg';
import type { AppLocationShiftsState, AppLocationShiftsHandlers } from '@/app/hooks/useAppLocationShifts';
interface Props {
  state: AppLocationShiftsState;
  handlers: AppLocationShiftsHandlers;
}

/**
 * 4th Node: Mobile UI Implementation & Visual Refinement
 * Design System: Jacket Potato Food Truck (Warm, Tactile, Herb Green)
 */
export const AppLocationShiftsView = ({
  state,
  handlers
}: Props) => {
  const {
    isLoading,
    pageData
  } = state;
  // handleBackToDashboard is extracted but not rendered per Rule 11 (App Shell handles navigation)
  const {
    handleBackToDashboard: _unused
  } = handlers;

  // ===== Loading State =====
  if (isLoading) {
    return <div className="flex-1 flex flex-col items-center justify-center min-h-[60vh] bg-background p-6" data-api-unique-id="applocationshiftsview-r58413b5dfe0f1cf9-s2646876766" data-api-unique-page-name="src/app/components/AppLocationShiftsView">
        <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center animate-pulse-glow mb-4 shadow-sm" data-api-unique-id="applocationshiftsview-r24e4d6e56ad26026-s2646876766" data-api-unique-page-name="src/app/components/AppLocationShiftsView">
          <Loader2 className="size-8 text-primary animate-spin" strokeWidth={2.5} data-api-unique-id="applocationshiftsview-r99c2a78c24824fd0-s2646876766" data-api-unique-page-name="src/app/components/AppLocationShiftsView" />
        </div>
        <p className="text-body font-bold text-muted-foreground animate-pulse" data-api-unique-id="applocationshiftsview-re02b310edc62b0d5-s2646876766" data-api-unique-page-name="src/app/components/AppLocationShiftsView">
          Baking your workspace...
        </p>
      </div>;
  }

  // ===== Inaccessible / Empty State =====
  if (!pageData || !pageData.isAccessible) {
    return <div className="flex-1 flex flex-col items-center justify-center min-h-[70vh] bg-background px-8 text-center" data-api-unique-id="applocationshiftsview-r7826864547700bf6-s2646876766" data-api-unique-page-name="src/app/components/AppLocationShiftsView">
        <div className="icon-pill mb-6 bg-destructive/10 text-destructive shadow-none border-2 border-destructive/20" data-api-unique-id="applocationshiftsview-r69ce7d4663fd2ba2-s2646876766" data-api-unique-page-name="src/app/components/AppLocationShiftsView">
          <Info className="size-8" strokeWidth={2.5} data-api-unique-id="applocationshiftsview-r9af3684972d6a89f-s2646876766" data-api-unique-page-name="src/app/components/AppLocationShiftsView" />
        </div>
        <h2 className="text-h3 text-foreground mb-2 truncate w-full" data-api-unique-id="applocationshiftsview-r080f38d3288bbc2b-s2646876766" data-api-unique-page-name="src/app/components/AppLocationShiftsView">
          Module Unavailable
        </h2>
        <p className="text-body text-muted-foreground max-w-[18rem] line-clamp-3" data-api-unique-id="applocationshiftsview-rb6ddba7f7238b50e-s2646876766" data-api-unique-page-name="src/app/components/AppLocationShiftsView">
          This area is currently being prepared. Please check back later for fleet updates.
        </p>
        {/* Rule 11: Navigation buttons like "Back to Dashboard" are handled by the App Shell and must be removed */}
      </div>;
  }
  return <article className="min-h-full flex flex-col bg-background no-scrollbar overflow-y-auto" data-api-unique-id="applocationshiftsview-r1a777a013331dfae-s2646876766" data-api-unique-page-name="src/app/components/AppLocationShiftsView">
      {/* Header Section - Warm typography with safety area */}
      <header data-controller-name="Page Header" className="pt-10 px-6 pb-6 flex flex-col gap-1" data-api-unique-id="applocationshiftsview-r9c45bab24a7f0774-s2646876766" data-api-unique-page-name="src/app/components/AppLocationShiftsView">
        <h1 className="text-h1 text-foreground truncate" data-api-unique-id="applocationshiftsview-r09d23488504c2efb-s2646876766" data-api-unique-page-name="src/app/components/AppLocationShiftsView">
          Location Shifts
        </h1>
        <h2 className="text-caption text-muted-foreground uppercase tracking-widest" data-api-unique-id="applocationshiftsview-r016f84d370bd70cb-s2646876766" data-api-unique-page-name="src/app/components/AppLocationShiftsView">
          Fleet Operations & Pitch Planning
        </h2>
      </header>

      <main className="flex-1 flex flex-col gap-6 px-6 pb-24" data-api-unique-id="applocationshiftsview-rcd6ec02d32d550d5-s2646876766" data-api-unique-page-name="src/app/components/AppLocationShiftsView">
        {/* Hero Graphic - Tactile Centrepiece */}
        <div data-controller-name="Hero Visual" className="relative w-full aspect-[16/10] rounded-lg overflow-hidden card-feature !border-none" data-api-unique-id="applocationshiftsview-rc46bad5963894388-s2646876766" data-api-unique-page-name="src/app/components/AppLocationShiftsView">
          <EditableImg propKey="hero_location_graphic" keywords="food truck street map location" description="Fleet operation planning map" needLargeImage={true} className="w-full h-full object-cover" data-api-unique-id="applocationshiftsview-red2c2c4f3b1692f8-s2646876766" data-api-unique-page-name="src/app/components/AppLocationShiftsView" />
          <div className="!absolute inset-0 bg-gradient-to-t from-foreground/40 to-transparent pointer-events-none" data-api-unique-id="applocationshiftsview-rb57d66f8750c92aa-s2646876766" data-api-unique-page-name="src/app/components/AppLocationShiftsView" />
          <div className="!absolute bottom-4 left-4 flex items-center gap-3" data-api-unique-id="applocationshiftsview-r39cfdb5e7c33f0ff-s2646876766" data-api-unique-page-name="src/app/components/AppLocationShiftsView">
            <div className="icon-pill !size-12 bg-primary text-primary-foreground shadow-glow" data-api-unique-id="applocationshiftsview-r2f3b98d34de73a8c-s2646876766" data-api-unique-page-name="src/app/components/AppLocationShiftsView">
              <MapPin className="size-6" strokeWidth={2.5} data-api-unique-id="applocationshiftsview-rbbc5aa8c4702e470-s2646876766" data-api-unique-page-name="src/app/components/AppLocationShiftsView" />
            </div>
            <div className="flex flex-col" data-api-unique-id="applocationshiftsview-r61f01b95533b4261-s2646876766" data-api-unique-page-name="src/app/components/AppLocationShiftsView">
              <span className="text-xs font-bold text-primary-foreground/80 uppercase tracking-tighter" data-api-unique-id="applocationshiftsview-rbad45fd58263b14c-s2646876766" data-api-unique-page-name="src/app/components/AppLocationShiftsView">Current Focus</span>
              <span className="text-base font-bold text-white truncate max-w-[200px]" data-api-unique-id="applocationshiftsview-ra657f714e22b05a5-s2646876766" data-api-unique-page-name="src/app/components/AppLocationShiftsView">Strategic Planning</span>
            </div>
          </div>
        </div>

        {/* Workspace Status Section */}
        <section data-controller-name="Workspace Status" className="flex flex-col gap-4" data-api-unique-id="applocationshiftsview-r36182123ec4bb480-s2646876766" data-api-unique-page-name="src/app/components/AppLocationShiftsView">
          <div className="flex items-center gap-2" data-api-unique-id="applocationshiftsview-rb469e0ee20c7b3f4-s2646876766" data-api-unique-page-name="src/app/components/AppLocationShiftsView">
            <span className="flex h-2 w-2 rounded-full bg-accent animate-pulse" data-api-unique-id="applocationshiftsview-re2c180ab58dcd15d-s2646876766" data-api-unique-page-name="src/app/components/AppLocationShiftsView" />
            <span className="text-caption text-accent-foreground bg-accent/20 px-2 py-0.5 rounded-full" data-api-unique-id="applocationshiftsview-rbb518cdaa0dbe6b2-s2646876766" data-api-unique-page-name="src/app/components/AppLocationShiftsView">
              Currently Baking...
            </span>
          </div>
          
          <div className="flex flex-col gap-2" data-api-unique-id="applocationshiftsview-r7c49faad26a7c7a7-s2646876766" data-api-unique-page-name="src/app/components/AppLocationShiftsView">
            <h3 className="text-h3 text-foreground line-clamp-1" data-api-unique-id="applocationshiftsview-r21a6fc0927b8d417-s2646876766" data-api-unique-page-name="src/app/components/AppLocationShiftsView">
              New Scheduling Workspace
            </h3>
            <p className="text-body text-muted-foreground line-clamp-3" data-api-unique-id="applocationshiftsview-r355e6135b43a851e-s2646876766" data-api-unique-page-name="src/app/components/AppLocationShiftsView">
              {pageData.placeholderMessage}
            </p>
          </div>

          {/* Feature List - Tactile Cards */}
          <ul className="grid grid-cols-1 gap-3 mt-2" data-api-unique-id="applocationshiftsview-r38be89903abd9279-s2646876766" data-api-unique-page-name="src/app/components/AppLocationShiftsView">
            <Card className="gap-0 border-2 border-border shadow-sm active:scale-[0.98] transition-transform duration-150" data-api-unique-id="applocationshiftsview-r44cd221941ad9517-s2646876766" data-api-unique-page-name="src/app/components/AppLocationShiftsView">
              <CardContent className="px-4 py-4 flex items-center gap-4" data-api-unique-id="applocationshiftsview-rd228cf9bd9754859-s2646876766" data-api-unique-page-name="src/app/components/AppLocationShiftsView">
                <div className="size-12 rounded-full bg-secondary flex items-center justify-center text-secondary-foreground shrink-0" data-api-unique-id="applocationshiftsview-r6d3954396ba3f958-s2646876766" data-api-unique-page-name="src/app/components/AppLocationShiftsView">
                  <Calendar className="size-6" strokeWidth={2.5} data-api-unique-id="applocationshiftsview-r18f5de1a40394c0f-s2646876766" data-api-unique-page-name="src/app/components/AppLocationShiftsView" />
                </div>
                <div className="flex flex-col min-w-0" data-api-unique-id="applocationshiftsview-r8a7d70a97a6dd60e-s2646876766" data-api-unique-page-name="src/app/components/AppLocationShiftsView">
                  <span className="text-body font-bold text-foreground truncate" data-api-unique-id="applocationshiftsview-r08a73711258d8ebf-s2646876766" data-api-unique-page-name="src/app/components/AppLocationShiftsView">Plan weekly street locations</span>
                  <span className="text-xs text-muted-foreground truncate" data-api-unique-id="applocationshiftsview-r3a5e18306658ceb5-s2646876766" data-api-unique-page-name="src/app/components/AppLocationShiftsView">Optimise route efficiency</span>
                </div>
              </CardContent>
            </Card>

            <Card className="gap-0 border-2 border-border shadow-sm active:scale-[0.98] transition-transform duration-150" data-api-unique-id="applocationshiftsview-rbc527908fc17016e-s2646876766" data-api-unique-page-name="src/app/components/AppLocationShiftsView">
              <CardContent className="px-4 py-4 flex items-center gap-4" data-api-unique-id="applocationshiftsview-r3e2670d2462dc758-s2646876766" data-api-unique-page-name="src/app/components/AppLocationShiftsView">
                <div className="size-12 rounded-full bg-secondary flex items-center justify-center text-secondary-foreground shrink-0" data-api-unique-id="applocationshiftsview-re7f0733077678a84-s2646876766" data-api-unique-page-name="src/app/components/AppLocationShiftsView">
                  <Users className="size-6" strokeWidth={2.5} data-api-unique-id="applocationshiftsview-r10574b09cfd15f96-s2646876766" data-api-unique-page-name="src/app/components/AppLocationShiftsView" />
                </div>
                <div className="flex flex-col min-w-0" data-api-unique-id="applocationshiftsview-rd3cfd9d6123e1912-s2646876766" data-api-unique-page-name="src/app/components/AppLocationShiftsView">
                  <span className="text-body font-bold text-foreground truncate" data-api-unique-id="applocationshiftsview-r3088fdfaa7f73b51-s2646876766" data-api-unique-page-name="src/app/components/AppLocationShiftsView">Assign crew to daily shifts</span>
                  <span className="text-xs text-muted-foreground truncate" data-api-unique-id="applocationshiftsview-r549d57a555571b2e-s2646876766" data-api-unique-page-name="src/app/components/AppLocationShiftsView">Manage staff availability</span>
                </div>
              </CardContent>
            </Card>

            <Card className="gap-0 border-2 border-border shadow-sm active:scale-[0.98] transition-transform duration-150" data-api-unique-id="applocationshiftsview-r9b58cae500749b5f-s2646876766" data-api-unique-page-name="src/app/components/AppLocationShiftsView">
              <CardContent className="px-4 py-4 flex items-center gap-4" data-api-unique-id="applocationshiftsview-rae877d10387cf6a9-s2646876766" data-api-unique-page-name="src/app/components/AppLocationShiftsView">
                <div className="size-12 rounded-full bg-secondary flex items-center justify-center text-secondary-foreground shrink-0" data-api-unique-id="applocationshiftsview-r6d39b182f3f8a516-s2646876766" data-api-unique-page-name="src/app/components/AppLocationShiftsView">
                  <MapPin className="size-6" strokeWidth={2.5} data-api-unique-id="applocationshiftsview-r892944692c0b38aa-s2646876766" data-api-unique-page-name="src/app/components/AppLocationShiftsView" />
                </div>
                <div className="flex flex-col min-w-0" data-api-unique-id="applocationshiftsview-rd43562f908a60dd2-s2646876766" data-api-unique-page-name="src/app/components/AppLocationShiftsView">
                  <span className="text-body font-bold text-foreground truncate" data-api-unique-id="applocationshiftsview-r25b7e6f8d8e2b14b-s2646876766" data-api-unique-page-name="src/app/components/AppLocationShiftsView">Track market pitch fees</span>
                  <span className="text-xs text-muted-foreground truncate" data-api-unique-id="applocationshiftsview-r7f3f0380da72933f-s2646876766" data-api-unique-page-name="src/app/components/AppLocationShiftsView">Monitor operational costs</span>
                </div>
              </CardContent>
            </Card>
          </ul>
        </section>

        {/* Rule 11: Footer CTA "Back to Dashboard" removed as it is a navigation element handled by the shell */}
      </main>

      {/* Primary level page: ensure content clears the bottom tab bar */}
      <div className="h-20 shrink-0" aria-hidden="true" data-api-unique-id="applocationshiftsview-rc47cbcdc253965f9-s2646876766" data-api-unique-page-name="src/app/components/AppLocationShiftsView" />
    </article>;
};