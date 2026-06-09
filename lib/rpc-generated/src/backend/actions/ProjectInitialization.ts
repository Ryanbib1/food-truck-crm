/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/backend/actions/ProjectInitialization');

export const getProjectInitializationData = (...args: Parameters<Actions["getProjectInitializationData"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getProjectInitializationData"]>>>("src.backend.actions.ProjectInitialization.getProjectInitializationData", ...args);
