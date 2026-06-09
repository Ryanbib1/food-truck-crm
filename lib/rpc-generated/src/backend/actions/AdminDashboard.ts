/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/backend/actions/AdminDashboard');

export const getAdminDashboardData = (...args: Parameters<Actions["getAdminDashboardData"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getAdminDashboardData"]>>>("src.backend.actions.AdminDashboard.getAdminDashboardData", ...args);
