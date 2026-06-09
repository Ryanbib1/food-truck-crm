// {"router": "/loyaltyprogrammemanagement", "id": "b07", "en_name": "LoyaltyProgrammeManagement"}
'use client';

import { useLoyaltyProgrammeManagement } from '@/backend/hooks/useLoyaltyProgrammeManagement';
import { LoyaltyProgrammeManagementView } from '@/backend/components/LoyaltyProgrammeManagementView';
export default function LoyaltyProgrammeManagementPage() {
  const {
    state,
    handlers
  } = useLoyaltyProgrammeManagement();
  return <LoyaltyProgrammeManagementView state={state} handlers={handlers} />;
}
