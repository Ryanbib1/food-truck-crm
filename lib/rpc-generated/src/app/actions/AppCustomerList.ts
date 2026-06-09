/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/app/actions/AppCustomerList');

export const getAppCustomerList = (...args: Parameters<Actions["getAppCustomerList"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getAppCustomerList"]>>>("src.app.actions.AppCustomerList.getAppCustomerList", ...args);
