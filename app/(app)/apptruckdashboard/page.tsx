// {"router": "/apptruckdashboard", "id": "a03", "en_name": "AppTruckDashboard"}
'use client';

import { useAppTruckDashboard } from '@/app/hooks/useAppTruckDashboard';
import { AppTruckDashboardView } from '@/app/components/AppTruckDashboardView';
export default function AppTruckDashboardPage() {
  const {
    state,
    handlers
  } = useAppTruckDashboard();
  return <AppTruckDashboardView state={state} handlers={handlers} />;
}
