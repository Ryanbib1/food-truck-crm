/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/app/actions/AppMenuManager');

export const getMenuManagerInitData = (...args: Parameters<Actions["getMenuManagerInitData"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getMenuManagerInitData"]>>>("src.app.actions.AppMenuManager.getMenuManagerInitData", ...args);
