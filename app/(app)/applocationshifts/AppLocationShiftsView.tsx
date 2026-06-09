'use client'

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
export const AppLocationShiftsView = ({ state, handlers }: Props) => {
  const { isLoading, pageData } = state;
  // handleBackToDashboard is extracted but not rendered per Rule 11 (App Shell handles navigation)
  const { handleBackToDashboard: _unused } = handlers;

  // ===== Loading State =====
  if (isLoading) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center min-h-[60vh] bg-background p-6">
        <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center animate-pulse-glow mb-4 shadow-sm">
          <Loader2 className="size-8 text-primary animate-spin" strokeWidth={2.5} />
        </div>
        <p className="text-body font-bold text-muted-foreground animate-pulse">
          Baking your workspace...
        </p>
      </div>
    );
  }

  // ===== Inaccessible / Empty State =====
  if (!pageData || !pageData.isAccessible) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center min-h-[70vh] bg-background px-8 text-center">
        <div className="icon-pill mb-6 bg-destructive/10 text-destructive shadow-none border-2 border-destructive/20">
          <Info className="size-8" strokeWidth={2.5} />
        </div>
        <h2 className="text-h3 text-foreground mb-2 truncate w-full">
          Module Unavailable
        </h2>
        <p className="text-body text-muted-foreground max-w-[18rem] line-clamp-3">
          This area is currently being prepared. Please check back later for fleet updates.
        </p>
        {/* Rule 11: Navigation buttons like "Back to Dashboard" are handled by the App Shell and must be removed */}
      </div>
    );
  }

  return (
    <article className="min-h-full flex flex-col bg-background no-scrollbar overflow-y-auto">
      {/* Header Section - Warm typography with safety area */}
      <header 
        data-controller-name="Page Header"
        className="pt-10 px-6 pb-6 flex flex-col gap-1"
      >
        <h1 className="text-h1 text-foreground truncate">
          Location Shifts
        </h1>
        <h2 className="text-caption text-muted-foreground uppercase tracking-widest">
          Fleet Operations & Pitch Planning
        </h2>
      </header>

      <main className="flex-1 flex flex-col gap-6 px-6 pb-24">
        {/* Hero Graphic - Tactile Centrepiece */}
        <div 
          data-controller-name="Hero Visual"
          className="relative w-full aspect-[16/10] rounded-lg overflow-hidden card-feature !border-none"
        >
          <EditableImg 
            propKey="hero_location_graphic"
            keywords="food truck street map location"
            description="Fleet operation planning map"
            needLargeImage={true}
            className="w-full h-full object-cover"
          />
          <div className="!absolute inset-0 bg-gradient-to-t from-foreground/40 to-transparent pointer-events-none" />
          <div className="!absolute bottom-4 left-4 flex items-center gap-3">
            <div className="icon-pill !size-12 bg-primary text-primary-foreground shadow-glow">
              <MapPin className="size-6" strokeWidth={2.5} />
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-bold text-primary-foreground/80 uppercase tracking-tighter">Current Focus</span>
              <span className="text-base font-bold text-white truncate max-w-[200px]">Strategic Planning</span>
            </div>
          </div>
        </div>

        {/* Workspace Status Section */}
        <section 
          data-controller-name="Workspace Status"
          className="flex flex-col gap-4"
        >
          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 rounded-full bg-accent animate-pulse" />
            <span className="text-caption text-accent-foreground bg-accent/20 px-2 py-0.5 rounded-full">
              Currently Baking...
            </span>
          </div>
          
          <div className="flex flex-col gap-2">
            <h3 className="text-h3 text-foreground line-clamp-1">
              New Scheduling Workspace
            </h3>
            <p className="text-body text-muted-foreground line-clamp-3">
              {pageData.placeholderMessage}
            </p>
          </div>

          {/* Feature List - Tactile Cards */}
          <ul className="grid grid-cols-1 gap-3 mt-2">
            <Card className="gap-0 border-2 border-border shadow-sm active:scale-[0.98] transition-transform duration-150">
              <CardContent className="px-4 py-4 flex items-center gap-4">
                <div className="size-12 rounded-full bg-secondary flex items-center justify-center text-secondary-foreground shrink-0">
                  <Calendar className="size-6" strokeWidth={2.5} />
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="text-body font-bold text-foreground truncate">Plan weekly street locations</span>
                  <span className="text-xs text-muted-foreground truncate">Optimise route efficiency</span>
                </div>
              </CardContent>
            </Card>

            <Card className="gap-0 border-2 border-border shadow-sm active:scale-[0.98] transition-transform duration-150">
              <CardContent className="px-4 py-4 flex items-center gap-4">
                <div className="size-12 rounded-full bg-secondary flex items-center justify-center text-secondary-foreground shrink-0">
                  <Users className="size-6" strokeWidth={2.5} />
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="text-body font-bold text-foreground truncate">Assign crew to daily shifts</span>
                  <span className="text-xs text-muted-foreground truncate">Manage staff availability</span>
                </div>
              </CardContent>
            </Card>

            <Card className="gap-0 border-2 border-border shadow-sm active:scale-[0.98] transition-transform duration-150">
              <CardContent className="px-4 py-4 flex items-center gap-4">
                <div className="size-12 rounded-full bg-secondary flex items-center justify-center text-secondary-foreground shrink-0">
                  <MapPin className="size-6" strokeWidth={2.5} />
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="text-body font-bold text-foreground truncate">Track market pitch fees</span>
                  <span className="text-xs text-muted-foreground truncate">Monitor operational costs</span>
                </div>
              </CardContent>
            </Card>
          </ul>
        </section>

        {/* Rule 11: Footer CTA "Back to Dashboard" removed as it is a navigation element handled by the shell */}
      </main>

      {/* Primary level page: ensure content clears the bottom tab bar */}
      <div className="h-20 shrink-0" aria-hidden="true" />
    </article>
  );
};
