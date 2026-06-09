// {"router": "/apporderdetail", "id": "a07", "en_name": "AppOrderDetail"}
'use client';

import { useAppOrderDetail } from '@/app/hooks/useAppOrderDetail';
import { AppOrderDetailView } from '@/app/components/AppOrderDetailView';
export default function AppOrderDetailPage() {
  const {
    state,
    handlers
  } = useAppOrderDetail();
  return <AppOrderDetailView state={state} handlers={handlers} />;
}
