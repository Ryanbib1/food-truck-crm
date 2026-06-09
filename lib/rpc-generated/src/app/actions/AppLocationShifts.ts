/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/app/actions/AppLocationShifts');

export const getLocationShiftsInitData = (...args: Parameters<Actions["getLocationShiftsInitData"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getLocationShiftsInitData"]>>>("src.app.actions.AppLocationShifts.getLocationShiftsInitData", ...args);
