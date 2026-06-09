// {"router": "/applocationshifts", "id": "a12", "en_name": "AppLocationShifts"}
'use client'
import { useAppLocationShifts } from '@/app/hooks/useAppLocationShifts';
import { AppLocationShiftsView } from '@/app/components/AppLocationShiftsView';

export default function AppLocationShiftsPage() {
    const { state, handlers } = useAppLocationShifts();
    return <AppLocationShiftsView state={state} handlers={handlers} />;
}
