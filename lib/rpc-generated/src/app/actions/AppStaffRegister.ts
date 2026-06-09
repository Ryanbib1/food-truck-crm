/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/app/actions/AppStaffRegister');

export const registerStaffAccount = (...args: Parameters<Actions["registerStaffAccount"]>) => 
  rpcCall<Awaited<ReturnType<Actions["registerStaffAccount"]>>>("src.app.actions.AppStaffRegister.registerStaffAccount", ...args);
