// {"router": "/appactivequeue", "id": "a08", "en_name": "AppActiveQueue"}
'use client'
import { useAppActiveQueue } from '@/app/hooks/useAppActiveQueue';
import { AppActiveQueueView } from '@/app/components/AppActiveQueueView';

export default function AppActiveQueuePage() {
    const { state, handlers } = useAppActiveQueue();
    return <AppActiveQueueView state={state} handlers={handlers} />;
}
