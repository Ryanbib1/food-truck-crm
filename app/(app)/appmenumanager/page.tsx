// {"router": "/appmenumanager", "id": "a10", "en_name": "AppMenuManager"}
'use client'
import { useAppMenuManager } from '@/app/hooks/useAppMenuManager';
import { AppMenuManagerView } from '@/app/components/AppMenuManagerView';

export default function AppMenuManagerPage() {
    const { state, handlers } = useAppMenuManager();
    return <AppMenuManagerView state={state} handlers={handlers} />;
}
