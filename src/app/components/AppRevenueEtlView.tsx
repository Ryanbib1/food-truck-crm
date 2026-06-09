'use client';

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
export const AppRevenueEtlView = ({
  state,
  handlers
}: Props) => {
  const {
    loading,
    statusData,
    statusLabels
  } = state;
  const {
    handleReturnToDashboard
  } = handlers;

  // Loading State - Refined with theme-aware skeletons
  if (loading) {
    return <main className="min-h-full bg-background p-6 space-y-6 flex flex-col pt-12" data-api-unique-id="apprevenueetlview-r1b4bad73293d9edf-s1918769550" data-api-unique-page-name="src/app/components/AppRevenueEtlView">
        <div className="space-y-3" data-api-unique-id="apprevenueetlview-r67edff1db5be2121-s1918769550" data-api-unique-page-name="src/app/components/AppRevenueEtlView">
          <Skeleton className="h-12 w-12 rounded-full bg-muted" data-api-unique-id="apprevenueetlview-r92f99bdcdaf1019c-s1918769550" data-api-unique-page-name="src/app/components/AppRevenueEtlView" />
          <Skeleton className="h-10 w-3/4 rounded-full bg-muted" data-api-unique-id="apprevenueetlview-r084948337d6a1ed4-s1918769550" data-api-unique-page-name="src/app/components/AppRevenueEtlView" />
          <Skeleton className="h-6 w-1/2 rounded-full bg-muted" data-api-unique-id="apprevenueetlview-r64d370d094580059-s1918769550" data-api-unique-page-name="src/app/components/AppRevenueEtlView" />
        </div>
        <Skeleton className="h-[300px] w-full rounded-3xl bg-muted" data-api-unique-id="apprevenueetlview-rba3955b672528427-s1918769550" data-api-unique-page-name="src/app/components/AppRevenueEtlView" />
        <div className="space-y-4" data-api-unique-id="apprevenueetlview-r11d1d1d40a3d69f8-s1918769550" data-api-unique-page-name="src/app/components/AppRevenueEtlView">
          <Skeleton className="h-12 w-full rounded-full bg-muted" data-api-unique-id="apprevenueetlview-rfc0fe35a94b8bb98-s1918769550" data-api-unique-page-name="src/app/components/AppRevenueEtlView" />
          <Skeleton className="h-12 w-full rounded-full bg-muted" data-api-unique-id="apprevenueetlview-r718356451ef0b988-s1918769550" data-api-unique-page-name="src/app/components/AppRevenueEtlView" />
        </div>
      </main>;
  }

  // Empty/Error State - Visually centered for mobile
  if (!statusData) {
    return <main className="min-h-full flex flex-1 flex-col items-center justify-center bg-background p-8 text-center pt-20" data-api-unique-id="apprevenueetlview-r9af85b60bcfc284a-s1918769550" data-api-unique-page-name="src/app/components/AppRevenueEtlView">
        <div className="icon-pill mb-6 animate-float-gentle" data-api-unique-id="apprevenueetlview-r5b5f3164b4f95d38-s1918769550" data-api-unique-page-name="src/app/components/AppRevenueEtlView">
          <Receipt size={32} strokeWidth={2.5} data-api-unique-id="apprevenueetlview-r321783858bf12836-s1918769550" data-api-unique-page-name="src/app/components/AppRevenueEtlView" />
        </div>
        <h2 className="text-h2 text-foreground mb-2 line-clamp-2" data-api-unique-id="apprevenueetlview-rfe49f74b86579c41-s1918769550" data-api-unique-page-name="src/app/components/AppRevenueEtlView">No Data Found</h2>
        <p className="text-body text-muted-foreground max-w-[20rem] mb-8" data-api-unique-id="apprevenueetlview-raec16a610898a425-s1918769550" data-api-unique-page-name="src/app/components/AppRevenueEtlView">
          We couldn't find your revenue data structure. Please try refreshing or checking back later.
        </p>
      </main>;
  }
  return <main className="min-h-full bg-background flex flex-col no-scrollbar overflow-y-auto" data-api-unique-id="apprevenueetlview-r3c8d1cad18edee0e-s1918769550" data-api-unique-page-name="src/app/components/AppRevenueEtlView">
      {/* Header Section - Introduction */}
      <header data-controller-name="Page Introduction" className="pt-12 pb-8 px-6 space-y-4" data-api-unique-id="apprevenueetlview-r34437e59dfaf55d4-s1918769550" data-api-unique-page-name="src/app/components/AppRevenueEtlView">
        <div className="icon-pill" data-api-unique-id="apprevenueetlview-radc498bada303fc4-s1918769550" data-api-unique-page-name="src/app/components/AppRevenueEtlView">
          <Receipt size={28} strokeWidth={2.5} data-api-unique-id="apprevenueetlview-r053e7cd4a31cbc16-s1918769550" data-api-unique-page-name="src/app/components/AppRevenueEtlView" />
        </div>
        <div className="space-y-1" data-api-unique-id="apprevenueetlview-r3f5b6272d4bffd0d-s1918769550" data-api-unique-page-name="src/app/components/AppRevenueEtlView">
          <h1 className="text-h1 text-foreground line-clamp-1" data-api-unique-id="apprevenueetlview-r8ed458944a6a64b9-s1918769550" data-api-unique-page-name="src/app/components/AppRevenueEtlView">
            Revenue Processing
          </h1>
          <p className="text-body text-muted-foreground line-clamp-2" data-api-unique-id="apprevenueetlview-re98576fe2201b904-s1918769550" data-api-unique-page-name="src/app/components/AppRevenueEtlView">
            Your financial ingredients and data exports.
          </p>
        </div>
      </header>

      {/* Main Content - Status Card */}
      <section data-controller-name="Processing Status" className="px-6 pb-32" // Added large bottom padding for primary page level (bottom tab avoidance)
    data-api-unique-id="apprevenueetlview-rf5df4dfde41c3158-s1918769550" data-api-unique-page-name="src/app/components/AppRevenueEtlView">
        <Card className="card-feature overflow-hidden gap-0" data-api-unique-id="apprevenueetlview-r6db5bc895c58828b-s1918769550" data-api-unique-page-name="src/app/components/AppRevenueEtlView">
          {/* Status Badge Over Image Area */}
          <div className="relative h-56 w-full" data-api-unique-id="apprevenueetlview-r4021cbaa8af1f8ce-s1918769550" data-api-unique-page-name="src/app/components/AppRevenueEtlView">
            <EditableImg propKey="etl_status_illustration" keywords="jacket potato receipts paper data chart" description="A jacket potato sitting next to a neat stack of paper receipts or a pie chart made of melting butter." className="w-full h-full object-cover" data-api-unique-id="apprevenueetlview-r807cbcdbf8252f60-s1918769550" data-api-unique-page-name="src/app/components/AppRevenueEtlView" />
            <div className="!absolute top-4 left-4" data-api-unique-id="apprevenueetlview-r6fbc2043781c5be4-s1918769550" data-api-unique-page-name="src/app/components/AppRevenueEtlView">
              <Badge className="bg-secondary text-secondary-foreground border-2 border-secondary-active px-3 py-1.5 rounded-full shadow-sm flex items-center gap-2" data-api-unique-id="apprevenueetlview-ra353bd6696199999-s1918769550" data-api-unique-page-name="src/app/components/AppRevenueEtlView">
                <Clock size={16} strokeWidth={2.5} className="text-secondary-foreground" data-api-unique-id="apprevenueetlview-r023457153583d84c-s1918769550" data-api-unique-page-name="src/app/components/AppRevenueEtlView" />
                <span className="text-caption uppercase tracking-wider" data-api-unique-id="apprevenueetlview-rbf34513976fb7a1b-s1918769550" data-api-unique-page-name="src/app/components/AppRevenueEtlView">
                  {statusLabels[statusData.etl_status]}
                </span>
              </Badge>
            </div>
          </div>
          
          <CardContent className="p-6 space-y-6" data-api-unique-id="apprevenueetlview-rdc6c6a4eab2088af-s1918769550" data-api-unique-page-name="src/app/components/AppRevenueEtlView">
            <article className="space-y-4" data-api-unique-id="apprevenueetlview-rda52ee3d1ef8cd62-s1918769550" data-api-unique-page-name="src/app/components/AppRevenueEtlView">
              <h2 className="text-h3 text-foreground line-clamp-2" data-api-unique-id="apprevenueetlview-r60114685b1d42095-s1918769550" data-api-unique-page-name="src/app/components/AppRevenueEtlView">
                Cooking up your data tools...
              </h2>
              
              <ul className="space-y-3" data-api-unique-id="apprevenueetlview-rd19cb6b7b7285d68-s1918769550" data-api-unique-page-name="src/app/components/AppRevenueEtlView">
                {statusData.etl_features.map((feature, index) => <li key={feature.feature_id} className="flex items-center gap-3 p-3 rounded-2xl bg-muted/50 border border-border/50" data-api-unique-id="apprevenueetlview-r1c75e851f68d6b15-s1918769550" data-api-unique-page-name="src/app/components/AppRevenueEtlView" data-api-in-loop="1">
                    <div className="flex-shrink-0 text-primary" data-api-unique-id="apprevenueetlview-r169323a55b8fadd6-s1918769550" data-api-unique-page-name="src/app/components/AppRevenueEtlView" data-api-in-loop="1">
                      <CheckCircle2 size={24} strokeWidth={2.5} data-api-unique-id="apprevenueetlview-r0174b69829ec1f5b-s1918769550" data-api-unique-page-name="src/app/components/AppRevenueEtlView" data-api-in-loop="1" />
                    </div>
                    <span className="text-body font-semibold text-foreground truncate" data-api-unique-id="apprevenueetlview-rb65206d42e731d92-s1918769550" data-api-unique-page-name="src/app/components/AppRevenueEtlView" data-api-in-loop="1" data-api-bind-info={`statusData.etl_features-${index}-feature_name`} data-api-map-var-name='feature'>
                      {feature.feature_name}
                    </span>
                  </li>)}
              </ul>
            </article>
          </CardContent>
        </Card>
      </section>

      {/* Footer Action - Navigation */}
      {/* Fixed at bottom with explicit avoidance for primary page level tab bar */}
      <footer data-controller-name="Navigation Action" className="!fixed bottom-[100px] left-0 right-0 px-6 z-10" data-api-unique-id="apprevenueetlview-r8c385d5470ec999d-s1918769550" data-api-unique-page-name="src/app/components/AppRevenueEtlView">
        <div className="bg-background/95 backdrop-blur-none p-2 rounded-full shadow-xl border-2 border-border" data-api-unique-id="apprevenueetlview-rda9b6157cf1a69ee-s1918769550" data-api-unique-page-name="src/app/components/AppRevenueEtlView">
          <MobileButton onClick={handleReturnToDashboard} size="lg" variant="default" className="w-full btn-primary text-lg h-14" data-api-unique-id="apprevenueetlview-r967b36ddd028693a-s1918769550" data-api-unique-page-name="src/app/components/AppRevenueEtlView">
            Back to Dashboard
          </MobileButton>
        </div>
      </footer>
    </main>;
};
export default AppRevenueEtlView;