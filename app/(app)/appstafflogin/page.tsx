// {"router": "/appstafflogin", "id": "a01", "en_name": "AppStaffLogin"}
'use client';

import { useAppStaffLogin } from '@/app/hooks/useAppStaffLogin';
import { AppStaffLoginView } from '@/app/components/AppStaffLoginView';
export default function AppStaffLoginPage() {
  const {
    state,
    handlers
  } = useAppStaffLogin();
  return <AppStaffLoginView state={state} handlers={handlers} />;
}
