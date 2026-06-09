/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/app/actions/AppRevenueEtl');

export const getEtlStatus = (...args: Parameters<Actions["getEtlStatus"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getEtlStatus"]>>>("src.app.actions.AppRevenueEtl.getEtlStatus", ...args);
