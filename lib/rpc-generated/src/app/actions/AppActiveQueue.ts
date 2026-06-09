/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/app/actions/AppActiveQueue');

export const getQueueContext = (...args: Parameters<Actions["getQueueContext"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getQueueContext"]>>>("src.app.actions.AppActiveQueue.getQueueContext", ...args);
