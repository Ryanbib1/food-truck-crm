'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { AppTruckDashboard } from '@/app/route-params';
import { getLocationShiftsInitData } from '@/app/actions/AppLocationShifts';
import type { GetLocationShiftsInitDataOutput } from '@/app/actions/AppLocationShifts';
import { Button } from "@/components/ui/button";
import { Calendar, Users, MapPin } from "lucide-react";
export default function AppLocationShiftsPage() {
  const router = useRouter();

  // ===== State =====
  const [isLoading, setIsLoading] = useState(true);
  const [pageData, setPageData] = useState<GetLocationShiftsInitDataOutput | null>(null);

  // ===== Effects =====
  useEffect(() => {
    let isMounted = true;
    const fetchInitData = async () => {
      try {
        const data = await getLocationShiftsInitData({});
        if (isMounted) {
          setPageData(data);
        }
      } catch (error) {
        // Framework RPC layer handles toasts and throwing errors.
        // We catch here simply to ensure execution flows to finally block.
        console.error(error);
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };
    fetchInitData();
    return () => {
      isMounted = false;
    };
  }, []);

  // ===== Handlers =====
  const handleBackToDashboard = () => {
    AppTruckDashboard.navigateTo(router);
  };

  // ===== Render =====
  if (isLoading) {
    return <div data-api-unique-id='applocationshiftsview-skeleton-with-logic-rc43931db3a3c2ea3-s125806532' data-api-unique-page-name='src/app/components/AppLocationShiftsView_skeleton_with_logic'>
        <p data-api-unique-id='applocationshiftsview-skeleton-with-logic-r2b44dbc7be67109e-s125806532' data-api-unique-page-name='src/app/components/AppLocationShiftsView_skeleton_with_logic'>Loading module...</p>
      </div>;
  }
  if (!pageData || !pageData.isAccessible) {
    return <div data-api-unique-id='applocationshiftsview-skeleton-with-logic-r681a16c801a33fda-s125806532' data-api-unique-page-name='src/app/components/AppLocationShiftsView_skeleton_with_logic'>
        <p data-api-unique-id='applocationshiftsview-skeleton-with-logic-r52b288ea23c3db35-s125806532' data-api-unique-page-name='src/app/components/AppLocationShiftsView_skeleton_with_logic'>Module currently unavailable.</p>
        <Button onClick={handleBackToDashboard} variant="default" data-api-unique-id='applocationshiftsview-skeleton-with-logic-r47535921f5abc972-s125806532' data-api-unique-page-name='src/app/components/AppLocationShiftsView_skeleton_with_logic'>
          Back to Dashboard
        </Button>
      </div>;
  }
  return <article data-api-unique-id='applocationshiftsview-skeleton-with-logic-ra332e779f9ababbf-s125806532' data-api-unique-page-name='src/app/components/AppLocationShiftsView_skeleton_with_logic'>
      <header data-api-unique-id='applocationshiftsview-skeleton-with-logic-r062dd83d96ca2c6c-s125806532' data-api-unique-page-name='src/app/components/AppLocationShiftsView_skeleton_with_logic'>
        <h1 data-api-unique-id='applocationshiftsview-skeleton-with-logic-r29f00b00707594d0-s125806532' data-api-unique-page-name='src/app/components/AppLocationShiftsView_skeleton_with_logic'>Location Shifts</h1>
        <h2 data-api-unique-id='applocationshiftsview-skeleton-with-logic-r1b9094cbe9b9e5c5-s125806532' data-api-unique-page-name='src/app/components/AppLocationShiftsView_skeleton_with_logic'>Fleet Operations & Pitch Planning</h2>
      </header>

      <main data-api-unique-id='applocationshiftsview-skeleton-with-logic-r03c192fa13781d81-s125806532' data-api-unique-page-name='src/app/components/AppLocationShiftsView_skeleton_with_logic'>
        <div data-api-unique-id='applocationshiftsview-skeleton-with-logic-r72f3af020a6a3780-s125806532' data-api-unique-page-name='src/app/components/AppLocationShiftsView_skeleton_with_logic'>
          {/* Visual Centrepiece (Hero Graphic) placeholder mapping */}
          <MapPin size={48} data-api-unique-id='applocationshiftsview-skeleton-with-logic-r3f5c164950198405-s125806532' data-api-unique-page-name='src/app/components/AppLocationShiftsView_skeleton_with_logic' />
        </div>

        <section data-api-unique-id='applocationshiftsview-skeleton-with-logic-r114976468880e39b-s125806532' data-api-unique-page-name='src/app/components/AppLocationShiftsView_skeleton_with_logic'>
          <span data-api-unique-id='applocationshiftsview-skeleton-with-logic-r91e2b4c1e5b48833-s125806532' data-api-unique-page-name='src/app/components/AppLocationShiftsView_skeleton_with_logic'>Currently Baking...</span>
          <h3 data-api-unique-id='applocationshiftsview-skeleton-with-logic-r414de4f86350140e-s125806532' data-api-unique-page-name='src/app/components/AppLocationShiftsView_skeleton_with_logic'>New Scheduling Workspace</h3>
          <p data-api-unique-id='applocationshiftsview-skeleton-with-logic-red797701875775e5-s125806532' data-api-unique-page-name='src/app/components/AppLocationShiftsView_skeleton_with_logic'>{pageData.placeholderMessage}</p>

          <ul data-api-unique-id='applocationshiftsview-skeleton-with-logic-r2661a43db55b2941-s125806532' data-api-unique-page-name='src/app/components/AppLocationShiftsView_skeleton_with_logic'>
            <li data-api-unique-id='applocationshiftsview-skeleton-with-logic-r8be02da5f71edb1e-s125806532' data-api-unique-page-name='src/app/components/AppLocationShiftsView_skeleton_with_logic'>
              <Calendar data-api-unique-id='applocationshiftsview-skeleton-with-logic-r27816180366cbb78-s125806532' data-api-unique-page-name='src/app/components/AppLocationShiftsView_skeleton_with_logic' />
              <span data-api-unique-id='applocationshiftsview-skeleton-with-logic-r915ce0ee57781f41-s125806532' data-api-unique-page-name='src/app/components/AppLocationShiftsView_skeleton_with_logic'>Plan weekly street locations</span>
            </li>
            <li data-api-unique-id='applocationshiftsview-skeleton-with-logic-reedde1c0e66a90df-s125806532' data-api-unique-page-name='src/app/components/AppLocationShiftsView_skeleton_with_logic'>
              <Users data-api-unique-id='applocationshiftsview-skeleton-with-logic-rd31a17aa558e5076-s125806532' data-api-unique-page-name='src/app/components/AppLocationShiftsView_skeleton_with_logic' />
              <span data-api-unique-id='applocationshiftsview-skeleton-with-logic-r83d7f018d5e18666-s125806532' data-api-unique-page-name='src/app/components/AppLocationShiftsView_skeleton_with_logic'>Assign crew to daily shifts</span>
            </li>
            <li data-api-unique-id='applocationshiftsview-skeleton-with-logic-rf4d00ad9c296ce73-s125806532' data-api-unique-page-name='src/app/components/AppLocationShiftsView_skeleton_with_logic'>
              <MapPin data-api-unique-id='applocationshiftsview-skeleton-with-logic-ra70376648f6d5d04-s125806532' data-api-unique-page-name='src/app/components/AppLocationShiftsView_skeleton_with_logic' />
              <span data-api-unique-id='applocationshiftsview-skeleton-with-logic-ra1ecab4443111a00-s125806532' data-api-unique-page-name='src/app/components/AppLocationShiftsView_skeleton_with_logic'>Track market pitch fees</span>
            </li>
          </ul>
        </section>
      </main>

      <footer data-api-unique-id='applocationshiftsview-skeleton-with-logic-rb33b4501720a1374-s125806532' data-api-unique-page-name='src/app/components/AppLocationShiftsView_skeleton_with_logic'>
        {/* Primary CTA button text strictly <= 20 chars per rules */}
        <Button onClick={handleBackToDashboard} variant="default" size="lg" data-api-unique-id='applocationshiftsview-skeleton-with-logic-r3cd44525fdc82d81-s125806532' data-api-unique-page-name='src/app/components/AppLocationShiftsView_skeleton_with_logic'>
          Back to Dashboard
        </Button>
      </footer>
    </article>;
}