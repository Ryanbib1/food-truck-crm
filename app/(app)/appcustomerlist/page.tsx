// {"router": "/appcustomerlist", "id": "a05", "en_name": "AppCustomerList"}
'use client'
import { useAppCustomerList } from '@/app/hooks/useAppCustomerList';
import { AppCustomerListView } from '@/app/components/AppCustomerListView';

export default function AppCustomerListPage() {
    const { state, handlers } = useAppCustomerList();
    return <AppCustomerListView state={state} handlers={handlers} />;
}
