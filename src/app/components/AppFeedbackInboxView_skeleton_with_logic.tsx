'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { AppCustomerList } from '@/app/route-params';
import { getFeedbackStats } from '@/app/actions/AppFeedbackInbox';
import type { FeedbackStats } from '@/app/actions/AppFeedbackInbox';
import { toast } from "sonner";
import { ChefHat } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
export default function AppFeedbackInboxPage() {
  const router = useRouter();

  // ===== State =====
  const [stats, setStats] = useState<FeedbackStats | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // ===== Effects =====
  useEffect(() => {
    let isMounted = true;
    const fetchStats = async () => {
      try {
        setIsLoading(true);
        const data = await getFeedbackStats();
        if (isMounted) {
          setStats(data.stats);
        }
      } catch (error) {
        if (isMounted) {
          toast.error(error instanceof Error ? error.message : "Failed to load feedback statistics");
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };
    fetchStats();
    return () => {
      isMounted = false;
    };
  }, []);

  // ===== Handlers =====
  const handleNavigateToCustomerList = useCallback(() => {
    AppCustomerList.navigateToDefaultList(router);
  }, [router]);

  // ===== Render =====
  if (isLoading) {
    return <main data-api-unique-id='appfeedbackinboxview-skeleton-with-logic-rb7e36575f66f8bc4-s2948327780' data-api-unique-page-name='src/app/components/AppFeedbackInboxView_skeleton_with_logic'>
        <p data-api-unique-id='appfeedbackinboxview-skeleton-with-logic-rf0a3feb1ce513b6e-s2948327780' data-api-unique-page-name='src/app/components/AppFeedbackInboxView_skeleton_with_logic'>Loading feedback inbox...</p>
      </main>;
  }
  return <main data-api-unique-id='appfeedbackinboxview-skeleton-with-logic-r888a54b6a2855c3d-s2948327780' data-api-unique-page-name='src/app/components/AppFeedbackInboxView_skeleton_with_logic'>
      <header data-api-unique-id='appfeedbackinboxview-skeleton-with-logic-r29220184eba5736b-s2948327780' data-api-unique-page-name='src/app/components/AppFeedbackInboxView_skeleton_with_logic'>
        <h1 data-api-unique-id='appfeedbackinboxview-skeleton-with-logic-r7c47a99d6c40c3e9-s2948327780' data-api-unique-page-name='src/app/components/AppFeedbackInboxView_skeleton_with_logic'>Guest Feedback</h1>
        <p data-api-unique-id='appfeedbackinboxview-skeleton-with-logic-rda0271ccc008d77c-s2948327780' data-api-unique-page-name='src/app/components/AppFeedbackInboxView_skeleton_with_logic'>Listen, respond, and perfect the potato.</p>
        
        <section data-api-unique-id='appfeedbackinboxview-skeleton-with-logic-rec24415c1e01325c-s2948327780' data-api-unique-page-name='src/app/components/AppFeedbackInboxView_skeleton_with_logic'>
          {stats ? <div data-api-unique-id='appfeedbackinboxview-skeleton-with-logic-ra93a6bfd994de206-s2948327780' data-api-unique-page-name='src/app/components/AppFeedbackInboxView_skeleton_with_logic'>
              <Badge variant="outline" data-api-unique-id='appfeedbackinboxview-skeleton-with-logic-r87e1d3c53adb64ca-s2948327780' data-api-unique-page-name='src/app/components/AppFeedbackInboxView_skeleton_with_logic'>
                {stats.unread_count} Unread
              </Badge>
              <Badge variant="outline" data-api-unique-id='appfeedbackinboxview-skeleton-with-logic-r3e96a094476ef057-s2948327780' data-api-unique-page-name='src/app/components/AppFeedbackInboxView_skeleton_with_logic'>
                Rating: {stats.average_rating !== null ? stats.average_rating : '--'}
              </Badge>
            </div> : <p data-api-unique-id='appfeedbackinboxview-skeleton-with-logic-r0fac4bfdd0d58d55-s2948327780' data-api-unique-page-name='src/app/components/AppFeedbackInboxView_skeleton_with_logic'>Statistics unavailable</p>}
        </section>
      </header>

      <section data-api-unique-id='appfeedbackinboxview-skeleton-with-logic-r3203755dd5630567-s2948327780' data-api-unique-page-name='src/app/components/AppFeedbackInboxView_skeleton_with_logic'>
        <Tabs defaultValue="all" data-api-unique-id='appfeedbackinboxview-skeleton-with-logic-red6028d160aac98f-s2948327780' data-api-unique-page-name='src/app/components/AppFeedbackInboxView_skeleton_with_logic'>
          <TabsList data-api-unique-id='appfeedbackinboxview-skeleton-with-logic-r5b0e6050536380bf-s2948327780' data-api-unique-page-name='src/app/components/AppFeedbackInboxView_skeleton_with_logic'>
            <TabsTrigger value="all" data-api-unique-id='appfeedbackinboxview-skeleton-with-logic-r7fe9458116e3ce7a-s2948327780' data-api-unique-page-name='src/app/components/AppFeedbackInboxView_skeleton_with_logic'>All Reviews</TabsTrigger>
            <TabsTrigger value="needs_reply" data-api-unique-id='appfeedbackinboxview-skeleton-with-logic-re0d493e516c22513-s2948327780' data-api-unique-page-name='src/app/components/AppFeedbackInboxView_skeleton_with_logic'>Needs Reply</TabsTrigger>
            <TabsTrigger value="praise" data-api-unique-id='appfeedbackinboxview-skeleton-with-logic-r00af3adaa8637e7f-s2948327780' data-api-unique-page-name='src/app/components/AppFeedbackInboxView_skeleton_with_logic'>Praise</TabsTrigger>
          </TabsList>
        </Tabs>
        
        <div data-api-unique-id='appfeedbackinboxview-skeleton-with-logic-r3c9017d49a938414-s2948327780' data-api-unique-page-name='src/app/components/AppFeedbackInboxView_skeleton_with_logic'>
          <Input type="search" placeholder="Search feedback..." disabled data-api-unique-id='appfeedbackinboxview-skeleton-with-logic-rc9599e8a36f0a966-s2948327780' data-api-unique-page-name='src/app/components/AppFeedbackInboxView_skeleton_with_logic' />
        </div>
      </section>

      <section data-api-unique-id='appfeedbackinboxview-skeleton-with-logic-r3a0710c657bbe332-s2948327780' data-api-unique-page-name='src/app/components/AppFeedbackInboxView_skeleton_with_logic'>
        <Card data-api-unique-id='appfeedbackinboxview-skeleton-with-logic-rc76c7fa4d73e63eb-s2948327780' data-api-unique-page-name='src/app/components/AppFeedbackInboxView_skeleton_with_logic'>
          <CardHeader data-api-unique-id='appfeedbackinboxview-skeleton-with-logic-r9cbf7a81bbaca72e-s2948327780' data-api-unique-page-name='src/app/components/AppFeedbackInboxView_skeleton_with_logic'>
            <ChefHat aria-hidden="true" data-api-unique-id='appfeedbackinboxview-skeleton-with-logic-rc4efa98a925ca96d-s2948327780' data-api-unique-page-name='src/app/components/AppFeedbackInboxView_skeleton_with_logic' />
            <CardTitle data-api-unique-id='appfeedbackinboxview-skeleton-with-logic-r0929b00926364d58-s2948327780' data-api-unique-page-name='src/app/components/AppFeedbackInboxView_skeleton_with_logic'>The Inbox is Baking...</CardTitle>
          </CardHeader>
          <CardContent data-api-unique-id='appfeedbackinboxview-skeleton-with-logic-r7144530b03f1d683-s2948327780' data-api-unique-page-name='src/app/components/AppFeedbackInboxView_skeleton_with_logic'>
            <p data-api-unique-id='appfeedbackinboxview-skeleton-with-logic-rb52c17c6826e7bcd-s2948327780' data-api-unique-page-name='src/app/components/AppFeedbackInboxView_skeleton_with_logic'>
              We're currently preparing a dedicated space for you to review guest feedback, 
              handle replies with grace, and track satisfaction. Soon, all direct customer 
              thoughts will arrive piping hot right here.
            </p>
          </CardContent>
          <CardFooter data-api-unique-id='appfeedbackinboxview-skeleton-with-logic-rf943b15e352da129-s2948327780' data-api-unique-page-name='src/app/components/AppFeedbackInboxView_skeleton_with_logic'>
            <Button onClick={handleNavigateToCustomerList} variant="default" size="default" data-api-unique-id='appfeedbackinboxview-skeleton-with-logic-r137be868f1f63cf2-s2948327780' data-api-unique-page-name='src/app/components/AppFeedbackInboxView_skeleton_with_logic'>
              View Customer List
            </Button>
          </CardFooter>
        </Card>
      </section>
    </main>;
}