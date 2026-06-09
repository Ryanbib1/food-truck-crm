// {"router": "/appcustomerdetail", "id": "a06", "en_name": "AppCustomerDetail"}
'use client'
import { useAppCustomerDetail } from '@/app/hooks/useAppCustomerDetail';
import { AppCustomerDetailView } from '@/app/components/AppCustomerDetailView';

export default function AppCustomerDetailPage() {
    const { state, handlers } = useAppCustomerDetail();
    return <AppCustomerDetailView state={state} handlers={handlers} />;
}
