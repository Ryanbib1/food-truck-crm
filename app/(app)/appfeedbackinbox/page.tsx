// {"router": "/appfeedbackinbox", "id": "a09", "en_name": "AppFeedbackInbox"}
'use client'
import { useAppFeedbackInbox } from '@/app/hooks/useAppFeedbackInbox';
import { AppFeedbackInboxView } from '@/app/components/AppFeedbackInboxView';

export default function AppFeedbackInboxPage() {
    const { state, handlers } = useAppFeedbackInbox();
    return <AppFeedbackInboxView state={state} handlers={handlers} />;
}
