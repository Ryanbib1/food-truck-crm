// {"router": "/apprevenueetl", "id": "a13", "en_name": "AppRevenueEtl"}
'use client'
import { useAppRevenueEtl } from '@/app/hooks/useAppRevenueEtl';
import { AppRevenueEtlView } from '@/app/components/AppRevenueEtlView';

export default function AppRevenueEtlPage() {
    const { state, handlers } = useAppRevenueEtl();
    return <AppRevenueEtlView state={state} handlers={handlers} />;
}
