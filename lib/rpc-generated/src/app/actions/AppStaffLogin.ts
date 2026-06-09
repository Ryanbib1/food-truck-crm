/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/app/actions/AppStaffLogin');

export const submitStaffLogin = (...args: Parameters<Actions["submitStaffLogin"]>) => 
  rpcCall<Awaited<ReturnType<Actions["submitStaffLogin"]>>>("src.app.actions.AppStaffLogin.submitStaffLogin", ...args);
