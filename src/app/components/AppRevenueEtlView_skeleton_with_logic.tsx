'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { AppRevenueEtl, AppTruckDashboard } from '@/app/route-params';
import type { GetEtlStatusOutput, EtlModuleStatus } from '@/app/actions/AppRevenueEtl';
import { getEtlStatus } from '@/app/actions/AppRevenueEtl';
import { Clock, CheckCircle2, Receipt } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';

// ===== Enums Mapping =====
const STATUS_LABELS: Record<EtlModuleStatus, string> = {
  IN_DEVELOPMENT: 'Currently in the Oven',
  ACTIVE: 'Active and Ready'
};
export default function AppRevenueEtlPage() {
  // ===== Hooks =====
  const router = useRouter();
  const searchParams = useSearchParams();
  const params = AppRevenueEtl.getParams(searchParams);

  // ===== State =====
  const [loading, setLoading] = useState<boolean>(true);
  const [statusData, setStatusData] = useState<GetEtlStatusOutput | null>(null);

  // ===== Effects =====
  useEffect(() => {
    let mounted = true;
    const fetchStatus = async () => {
      try {
        const data = await getEtlStatus({});
        if (mounted) {
          setStatusData(data);
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };
    fetchStatus();
    return () => {
      mounted = false;
    };
  }, []);

  // ===== Handlers =====
  const handleReturnToDashboard = () => {
    AppTruckDashboard.navigateTo(router);
  };

  // ===== Render =====
  if (loading) {
    return <main data-api-unique-id='apprevenueetlview-skeleton-with-logic-r0732d141e56c37f5-s3909203422' data-api-unique-page-name='src/app/components/AppRevenueEtlView_skeleton_with_logic'>
        <Skeleton data-api-unique-id='apprevenueetlview-skeleton-with-logic-r149008c7521e3526-s3909203422' data-api-unique-page-name='src/app/components/AppRevenueEtlView_skeleton_with_logic' />
        <Skeleton data-api-unique-id='apprevenueetlview-skeleton-with-logic-rc144310e843032de-s3909203422' data-api-unique-page-name='src/app/components/AppRevenueEtlView_skeleton_with_logic' />
        <Skeleton data-api-unique-id='apprevenueetlview-skeleton-with-logic-r74cc9deeccd1217e-s3909203422' data-api-unique-page-name='src/app/components/AppRevenueEtlView_skeleton_with_logic' />
        <Skeleton data-api-unique-id='apprevenueetlview-skeleton-with-logic-r014ffb71d9daddb0-s3909203422' data-api-unique-page-name='src/app/components/AppRevenueEtlView_skeleton_with_logic' />
      </main>;
  }
  if (!statusData) {
    return <main data-api-unique-id='apprevenueetlview-skeleton-with-logic-r16b9066fe58a9650-s3909203422' data-api-unique-page-name='src/app/components/AppRevenueEtlView_skeleton_with_logic'>
        <p data-api-unique-id='apprevenueetlview-skeleton-with-logic-r6fa9fd4f0ae39a1c-s3909203422' data-api-unique-page-name='src/app/components/AppRevenueEtlView_skeleton_with_logic'>No revenue data structure found.</p>
      </main>;
  }
  return <main data-api-unique-id='apprevenueetlview-skeleton-with-logic-r21c396fd9e2b66ed-s3909203422' data-api-unique-page-name='src/app/components/AppRevenueEtlView_skeleton_with_logic'>
      <header data-api-unique-id='apprevenueetlview-skeleton-with-logic-ra2504c091cba5a60-s3909203422' data-api-unique-page-name='src/app/components/AppRevenueEtlView_skeleton_with_logic'>
        <Receipt data-api-unique-id='apprevenueetlview-skeleton-with-logic-r97ffbfcf52cf4cd4-s3909203422' data-api-unique-page-name='src/app/components/AppRevenueEtlView_skeleton_with_logic' />
        <h1 data-api-unique-id='apprevenueetlview-skeleton-with-logic-rbaa311b53dc5334c-s3909203422' data-api-unique-page-name='src/app/components/AppRevenueEtlView_skeleton_with_logic'>Revenue Processing</h1>
        <p data-api-unique-id='apprevenueetlview-skeleton-with-logic-r24928285dbe79fb4-s3909203422' data-api-unique-page-name='src/app/components/AppRevenueEtlView_skeleton_with_logic'>Your financial ingredients and data exports.</p>
      </header>

      <section data-api-unique-id='apprevenueetlview-skeleton-with-logic-r3004ce48f81d272c-s3909203422' data-api-unique-page-name='src/app/components/AppRevenueEtlView_skeleton_with_logic'>
        <Card data-api-unique-id='apprevenueetlview-skeleton-with-logic-rd56e086de12e438c-s3909203422' data-api-unique-page-name='src/app/components/AppRevenueEtlView_skeleton_with_logic'>
          <CardHeader data-api-unique-id='apprevenueetlview-skeleton-with-logic-r1599d4990297e6d7-s3909203422' data-api-unique-page-name='src/app/components/AppRevenueEtlView_skeleton_with_logic'>
            <Badge variant="secondary" data-api-unique-id='apprevenueetlview-skeleton-with-logic-r64e3f41e48eae4a1-s3909203422' data-api-unique-page-name='src/app/components/AppRevenueEtlView_skeleton_with_logic'>
              <Clock data-api-unique-id='apprevenueetlview-skeleton-with-logic-rc4535e4d3647a885-s3909203422' data-api-unique-page-name='src/app/components/AppRevenueEtlView_skeleton_with_logic' />
              <span data-api-unique-id='apprevenueetlview-skeleton-with-logic-rf3e8d03fadec9608-s3909203422' data-api-unique-page-name='src/app/components/AppRevenueEtlView_skeleton_with_logic'>{STATUS_LABELS[statusData.etl_status]}</span>
            </Badge>
          </CardHeader>
          
          <CardContent data-api-unique-id='apprevenueetlview-skeleton-with-logic-r05d2c2b2fb2b065a-s3909203422' data-api-unique-page-name='src/app/components/AppRevenueEtlView_skeleton_with_logic'>
            <img alt="A jacket potato sitting next to a neat stack of paper receipts or a pie chart made of melting butter." data-api-unique-id='apprevenueetlview-skeleton-with-logic-r956c02f902dd655b-s3909203422' data-api-unique-page-name='src/app/components/AppRevenueEtlView_skeleton_with_logic' />
            
            <article data-api-unique-id='apprevenueetlview-skeleton-with-logic-r9d9e6ce282782eaa-s3909203422' data-api-unique-page-name='src/app/components/AppRevenueEtlView_skeleton_with_logic'>
              <CardTitle data-api-unique-id='apprevenueetlview-skeleton-with-logic-rd107378bc7c8189b-s3909203422' data-api-unique-page-name='src/app/components/AppRevenueEtlView_skeleton_with_logic'>Cooking up your data tools...</CardTitle>
              <ul data-api-unique-id='apprevenueetlview-skeleton-with-logic-r9236c5c8e5108ebf-s3909203422' data-api-unique-page-name='src/app/components/AppRevenueEtlView_skeleton_with_logic'>
                {statusData.etl_features.map((feature, index) => <li key={feature.feature_id} data-api-unique-id='apprevenueetlview-skeleton-with-logic-rb349044f17bcfe57-s3909203422' data-api-unique-page-name='src/app/components/AppRevenueEtlView_skeleton_with_logic' data-api-in-loop='1'>
                    <CheckCircle2 data-api-unique-id='apprevenueetlview-skeleton-with-logic-rce018d46668e330f-s3909203422' data-api-unique-page-name='src/app/components/AppRevenueEtlView_skeleton_with_logic' data-api-in-loop='1' />
                    <span data-api-unique-id='apprevenueetlview-skeleton-with-logic-r7386567f70f3464b-s3909203422' data-api-unique-page-name='src/app/components/AppRevenueEtlView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`statusData.etl_features-${index}-feature_name`} data-api-map-var-name='feature'>{feature.feature_name}</span>
                  </li>)}
              </ul>
            </article>
          </CardContent>
        </Card>
      </section>

      <footer data-api-unique-id='apprevenueetlview-skeleton-with-logic-r24a24e856ffa2fc8-s3909203422' data-api-unique-page-name='src/app/components/AppRevenueEtlView_skeleton_with_logic'>
        <Button onClick={handleReturnToDashboard} size="lg" variant="default" data-api-unique-id='apprevenueetlview-skeleton-with-logic-r390fbe5004b3a854-s3909203422' data-api-unique-page-name='src/app/components/AppRevenueEtlView_skeleton_with_logic'>
          Back to Dashboard
        </Button>
      </footer>
    </main>;
}