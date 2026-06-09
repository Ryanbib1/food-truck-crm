// {"router": "/appinventoryprep", "id": "a11", "en_name": "AppInventoryPrep"}
'use client'
import { useAppInventoryPrep } from '@/app/hooks/useAppInventoryPrep';
import { AppInventoryPrepView } from '@/app/components/AppInventoryPrepView';

export default function AppInventoryPrepPage() {
    const { state, handlers } = useAppInventoryPrep();
    return <AppInventoryPrepView state={state} handlers={handlers} />;
}
