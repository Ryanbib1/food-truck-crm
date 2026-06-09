/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/app/actions/AppCustomerDetail');

export const getCustomerProfile = (...args: Parameters<Actions["getCustomerProfile"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getCustomerProfile"]>>>("src.app.actions.AppCustomerDetail.getCustomerProfile", ...args);
export const getTheUsualBuilds = (...args: Parameters<Actions["getTheUsualBuilds"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getTheUsualBuilds"]>>>("src.app.actions.AppCustomerDetail.getTheUsualBuilds", ...args);
export const getCustomerOrderHistory = (...args: Parameters<Actions["getCustomerOrderHistory"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getCustomerOrderHistory"]>>>("src.app.actions.AppCustomerDetail.getCustomerOrderHistory", ...args);
