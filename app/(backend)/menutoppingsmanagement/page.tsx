// {"router": "/menutoppingsmanagement", "id": "b04", "en_name": "MenuToppingsManagement"}
'use client';

import { useMenuToppingsManagement } from '@/backend/hooks/useMenuToppingsManagement';
import { MenuToppingsManagementView } from '@/backend/components/MenuToppingsManagementView';
export default function MenuToppingsManagementPage() {
  const {
    state,
    handlers
  } = useMenuToppingsManagement();
  return <MenuToppingsManagementView state={state} handlers={handlers} />;
}
