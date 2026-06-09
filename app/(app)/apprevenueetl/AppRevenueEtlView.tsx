'use client'

import React from 'react';
import { Clock, CheckCircle2, Receipt } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MobileButton } from '@/components/ui/mobileButton';
import { Skeleton } from '@/components/ui/skeleton';
import EditableImg from '@/@base/EditableImg';
import type { AppRevenueEtlState, AppRevenueEtlHandlers } from '@/app/hooks/useAppRevenueEtl';

interface Props {
  state: AppRevenueEtlState;
  handlers: AppRevenueEtlHandlers;
}

/**
 * AppRevenueEtlView - Mobile-first Revenue Processing View
 * Designed with the "Jacket Potato" Design System: Butter Yellows, Herb Greens, and Rounded Geometry.
 */
export const AppRevenueEtlView = ({ state, handlers }: Props) => {
  const { loading, statusData, statusLabels } = state;
  const { handleReturnToDashboard } = handlers;

  // Loading State - Refined with theme-aware skeletons
  if (loading) {
    return (
      <main className="min-h-full bg-background p-6 space-y-6 flex flex-col pt-12">
        <div className="space-y-3">
          <Skeleton className="h-12 w-12 rounded-full bg-muted" />
          <Skeleton className="h-10 w-3/4 rounded-full bg-muted" />
          <Skeleton className="h-6 w-1/2 rounded-full bg-muted" />
        </div>
        <Skeleton className="h-[300px] w-full rounded-3xl bg-muted" />
        <div className="space-y-4">
          <Skeleton className="h-12 w-full rounded-full bg-muted" />
          <Skeleton className="h-12 w-full rounded-full bg-muted" />
        </div>
      </main>
    );
  }

  // Empty/Error State - Visually centered for mobile
  if (!statusData) {
    return (
      <main className="min-h-full flex flex-1 flex-col items-center justify-center bg-background p-8 text-center pt-20">
        <div className="icon-pill mb-6 animate-float-gentle">
          <Receipt size={32} strokeWidth={2.5} />
        </div>
        <h2 className="text-h2 text-foreground mb-2 line-clamp-2">No Data Found</h2>
        <p className="text-body text-muted-foreground max-w-[20rem] mb-8">
          We couldn't find your revenue data structure. Please try refreshing or checking back later.
        </p>
      </main>
    );
  }

  return (
    <main className="min-h-full bg-background flex flex-col no-scrollbar overflow-y-auto">
      {/* Header Section - Introduction */}
      <header 
        data-controller-name="Page Introduction"
        className="pt-12 pb-8 px-6 space-y-4"
      >
        <div className="icon-pill">
          <Receipt size={28} strokeWidth={2.5} />
        </div>
        <div className="space-y-1">
          <h1 className="text-h1 text-foreground line-clamp-1">
            Revenue Processing
          </h1>
          <p className="text-body text-muted-foreground line-clamp-2">
            Your financial ingredients and data exports.
          </p>
        </div>
      </header>

      {/* Main Content - Status Card */}
      <section 
        data-controller-name="Processing Status"
        className="px-6 pb-32" // Added large bottom padding for primary page level (bottom tab avoidance)
      >
        <Card className="card-feature overflow-hidden gap-0">
          {/* Status Badge Over Image Area */}
          <div className="relative h-56 w-full">
            <EditableImg
              propKey="etl_status_illustration"
              keywords="jacket potato receipts paper data chart"
              description="A jacket potato sitting next to a neat stack of paper receipts or a pie chart made of melting butter."
              className="w-full h-full object-cover"
            />
            <div className="!absolute top-4 left-4">
              <Badge 
                className="bg-secondary text-secondary-foreground border-2 border-secondary-active px-3 py-1.5 rounded-full shadow-sm flex items-center gap-2"
              >
                <Clock size={16} strokeWidth={2.5} className="text-secondary-foreground" />
                <span className="text-caption uppercase tracking-wider">
                  {statusLabels[statusData.etl_status]}
                </span>
              </Badge>
            </div>
          </div>
          
          <CardContent className="p-6 space-y-6">
            <article className="space-y-4">
              <h2 className="text-h3 text-foreground line-clamp-2">
                Cooking up your data tools...
              </h2>
              
              <ul className="space-y-3">
                {statusData.etl_features.map((feature) => (
                  <li 
                    key={feature.feature_id}
                    className="flex items-center gap-3 p-3 rounded-2xl bg-muted/50 border border-border/50"
                  >
                    <div className="flex-shrink-0 text-primary">
                      <CheckCircle2 size={24} strokeWidth={2.5} />
                    </div>
                    <span className="text-body font-semibold text-foreground truncate">
                      {feature.feature_name}
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          </CardContent>
        </Card>
      </section>

      {/* Footer Action - Navigation */}
      {/* Fixed at bottom with explicit avoidance for primary page level tab bar */}
      <footer 
        data-controller-name="Navigation Action"
        className="!fixed bottom-[100px] left-0 right-0 px-6 z-10"
      >
        <div className="bg-background/95 backdrop-blur-none p-2 rounded-full shadow-xl border-2 border-border">
          <MobileButton 
            onClick={handleReturnToDashboard} 
            size="lg" 
            variant="default"
            className="w-full btn-primary text-lg h-14"
          >
            Back to Dashboard
          </MobileButton>
        </div>
      </footer>
    </main>
  );
};

export default AppRevenueEtlView;
