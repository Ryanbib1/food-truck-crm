'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { AppActiveQueue, AppTruckDashboard } from '@/app/route-params';
import { getQueueContext } from '@/app/actions/AppActiveQueue';
import type { QueueContextData } from '@/app/actions/AppActiveQueue';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Timer } from 'lucide-react';
export default function AppActiveQueuePage() {
  const router = useRouter();

  // ===== State =====
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [contextData, setContextData] = useState<QueueContextData | null>(null);

  // ===== Handlers =====
  const handleReturnToDashboard = useCallback(() => {
    AppTruckDashboard.navigateTo(router);
  }, [router]);
  const fetchContextData = useCallback(async () => {
    try {
      setIsLoading(true);
      const data = await getQueueContext();
      setContextData(data.context);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to load context');
    } finally {
      setIsLoading(false);
    }
  }, []);

  // ===== Effects =====
  useEffect(() => {
    fetchContextData();
  }, [fetchContextData]);

  // ===== Render =====
  if (isLoading) {
    return <main data-api-unique-id='appactivequeueview-skeleton-with-logic-r84d05537da1844cf-s1827186831' data-api-unique-page-name='src/app/components/AppActiveQueueView_skeleton_with_logic'>
        <p data-api-unique-id='appactivequeueview-skeleton-with-logic-r187af18822824d8f-s1827186831' data-api-unique-page-name='src/app/components/AppActiveQueueView_skeleton_with_logic'>Loading active queue...</p>
      </main>;
  }
  if (!contextData) {
    return <main data-api-unique-id='appactivequeueview-skeleton-with-logic-r3bb5131dce3dd926-s1827186831' data-api-unique-page-name='src/app/components/AppActiveQueueView_skeleton_with_logic'>
        <p data-api-unique-id='appactivequeueview-skeleton-with-logic-ra2fa3599551bd959-s1827186831' data-api-unique-page-name='src/app/components/AppActiveQueueView_skeleton_with_logic'>Information not available.</p>
        <Button onClick={handleReturnToDashboard} variant="default" size="lg" data-api-unique-id='appactivequeueview-skeleton-with-logic-r0b1f079b6e8501fb-s1827186831' data-api-unique-page-name='src/app/components/AppActiveQueueView_skeleton_with_logic'>
          Back to Dashboard
        </Button>
      </main>;
  }
  return <main data-api-unique-id='appactivequeueview-skeleton-with-logic-rb881d2cd2a334ec1-s1827186831' data-api-unique-page-name='src/app/components/AppActiveQueueView_skeleton_with_logic'>
      {/* 1. Operational Header */}
      <header data-api-unique-id='appactivequeueview-skeleton-with-logic-r232e632531623376-s1827186831' data-api-unique-page-name='src/app/components/AppActiveQueueView_skeleton_with_logic'>
        <h1 data-api-unique-id='appactivequeueview-skeleton-with-logic-r1b9946076d885e34-s1827186831' data-api-unique-page-name='src/app/components/AppActiveQueueView_skeleton_with_logic'>Active Queue</h1>
        <span data-api-unique-id='appactivequeueview-skeleton-with-logic-r6cc301d84aea5ff7-s1827186831' data-api-unique-page-name='src/app/components/AppActiveQueueView_skeleton_with_logic'>{contextData.queue_status}</span>
        <p data-api-unique-id='appactivequeueview-skeleton-with-logic-r84284774ac8ed3c2-s1827186831' data-api-unique-page-name='src/app/components/AppActiveQueueView_skeleton_with_logic'>
          Shift: {contextData.shift_name} • {contextData.active_staff_count} Staff Active
        </p>
      </header>

      {/* 2. The Queue Module Shell */}
      <section data-api-unique-id='appactivequeueview-skeleton-with-logic-re451be20457a9959-s1827186831' data-api-unique-page-name='src/app/components/AppActiveQueueView_skeleton_with_logic'>
        <Card data-api-unique-id='appactivequeueview-skeleton-with-logic-r0389fdf83bb808a2-s1827186831' data-api-unique-page-name='src/app/components/AppActiveQueueView_skeleton_with_logic'>
          <CardContent data-api-unique-id='appactivequeueview-skeleton-with-logic-r6137777a42305ba8-s1827186831' data-api-unique-page-name='src/app/components/AppActiveQueueView_skeleton_with_logic'>
            <Timer data-api-unique-id='appactivequeueview-skeleton-with-logic-raae989cd524dc898-s1827186831' data-api-unique-page-name='src/app/components/AppActiveQueueView_skeleton_with_logic' />
            <h2 data-api-unique-id='appactivequeueview-skeleton-with-logic-r5d90f1f77bc18dd0-s1827186831' data-api-unique-page-name='src/app/components/AppActiveQueueView_skeleton_with_logic'>Live Orders Coming Soon</h2>
            <p data-api-unique-id='appactivequeueview-skeleton-with-logic-r2059c55b40ceb5b2-s1827186831' data-api-unique-page-name='src/app/components/AppActiveQueueView_skeleton_with_logic'>
              This area is being prepared for the live order queue. Soon, you will be able to manage incoming tickets, track preparation times, and mark orders as ready for collection directly from this screen.
            </p>
          </CardContent>
        </Card>
      </section>

      {/* 3. Contextual Navigation */}
      <footer data-api-unique-id='appactivequeueview-skeleton-with-logic-r2b3cc56da587806c-s1827186831' data-api-unique-page-name='src/app/components/AppActiveQueueView_skeleton_with_logic'>
        {/* Full-width primary CTA Button, <= 20 chars, 2-4 words */}
        <Button onClick={handleReturnToDashboard} variant="default" size="lg" data-api-unique-id='appactivequeueview-skeleton-with-logic-rd5eed32fed0b9c6c-s1827186831' data-api-unique-page-name='src/app/components/AppActiveQueueView_skeleton_with_logic'>
          Back to Dashboard
        </Button>
      </footer>
    </main>;
}