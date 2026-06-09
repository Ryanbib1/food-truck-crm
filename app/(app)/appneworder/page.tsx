// {"router": "/appneworder", "id": "a04", "en_name": "AppNewOrder"}
'use client'
import { useAppNewOrder } from '@/app/hooks/useAppNewOrder';
import { AppNewOrderView } from '@/app/components/AppNewOrderView';

export default function AppNewOrderPage() {
    const { state, handlers } = useAppNewOrder();
    return <AppNewOrderView state={state} handlers={handlers} />;
}
