/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/backend/actions/OrderManagement');

export const getOrderList = (...args: Parameters<Actions["getOrderList"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getOrderList"]>>>("src.backend.actions.OrderManagement.getOrderList", ...args);
export const searchCustomers = (...args: Parameters<Actions["searchCustomers"]>) => 
  rpcCall<Awaited<ReturnType<Actions["searchCustomers"]>>>("src.backend.actions.OrderManagement.searchCustomers", ...args);
export const advanceOrderStatus = (...args: Parameters<Actions["advanceOrderStatus"]>) => 
  rpcCall<Awaited<ReturnType<Actions["advanceOrderStatus"]>>>("src.backend.actions.OrderManagement.advanceOrderStatus", ...args);
export const cancelOrder = (...args: Parameters<Actions["cancelOrder"]>) => 
  rpcCall<Awaited<ReturnType<Actions["cancelOrder"]>>>("src.backend.actions.OrderManagement.cancelOrder", ...args);
