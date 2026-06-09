/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/app/actions/AppInventoryPrep');

export const getInventoryPrepPlaceholderData = (...args: Parameters<Actions["getInventoryPrepPlaceholderData"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getInventoryPrepPlaceholderData"]>>>("src.app.actions.AppInventoryPrep.getInventoryPrepPlaceholderData", ...args);
