// {"router": "/projectinitialization", "id": "b08", "en_name": "ProjectInitialization"}
'use client';

import { useProjectInitialization } from '@/backend/hooks/useProjectInitialization';
import { ProjectInitializationView } from '@/backend/components/ProjectInitializationView';
export default function ProjectInitializationPage() {
  const {
    state,
    handlers
  } = useProjectInitialization();
  return <ProjectInitializationView state={state} handlers={handlers} />;
}
