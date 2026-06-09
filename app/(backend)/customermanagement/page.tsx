// {"router": "/customermanagement", "id": "b05", "en_name": "CustomerManagement"}
'use client';

import { useCustomerManagement } from '@/backend/hooks/useCustomerManagement';
import { CustomerManagementView } from '@/backend/components/CustomerManagementView';
export default function CustomerManagementPage() {
  const {
    state,
    handlers
  } = useCustomerManagement();
  return <CustomerManagementView state={state} handlers={handlers} />;
}
