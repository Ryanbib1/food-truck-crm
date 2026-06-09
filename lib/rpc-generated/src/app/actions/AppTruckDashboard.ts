/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/app/actions/AppTruckDashboard');

export const getDashboardStats = (...args: Parameters<Actions["getDashboardStats"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getDashboardStats"]>>>("src.app.actions.AppTruckDashboard.getDashboardStats", ...args);
export const getLiveOrders = (...args: Parameters<Actions["getLiveOrders"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getLiveOrders"]>>>("src.app.actions.AppTruckDashboard.getLiveOrders", ...args);
