// {"router": "/appstaffregister", "id": "a02", "en_name": "AppStaffRegister"}
'use client';

import { useAppStaffRegister } from '@/app/hooks/useAppStaffRegister';
import { AppStaffRegisterView } from '@/app/components/AppStaffRegisterView';
export default function AppStaffRegisterPage() {
  const {
    state,
    handlers
  } = useAppStaffRegister();
  return <AppStaffRegisterView state={state} handlers={handlers} />;
}
