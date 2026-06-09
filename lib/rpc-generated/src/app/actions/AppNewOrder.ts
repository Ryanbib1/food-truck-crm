/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/app/actions/AppNewOrder');

export const searchCustomers = (...args: Parameters<Actions["searchCustomers"]>) => 
  rpcCall<Awaited<ReturnType<Actions["searchCustomers"]>>>("src.app.actions.AppNewOrder.searchCustomers", ...args);
export const createCustomer = (...args: Parameters<Actions["createCustomer"]>) => 
  rpcCall<Awaited<ReturnType<Actions["createCustomer"]>>>("src.app.actions.AppNewOrder.createCustomer", ...args);
export const getCustomerDetail = (...args: Parameters<Actions["getCustomerDetail"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getCustomerDetail"]>>>("src.app.actions.AppNewOrder.getCustomerDetail", ...args);
export const getMenuData = (...args: Parameters<Actions["getMenuData"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getMenuData"]>>>("src.app.actions.AppNewOrder.getMenuData", ...args);
export const getReorderData = (...args: Parameters<Actions["getReorderData"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getReorderData"]>>>("src.app.actions.AppNewOrder.getReorderData", ...args);
export const placeOrder = (...args: Parameters<Actions["placeOrder"]>) => 
  rpcCall<Awaited<ReturnType<Actions["placeOrder"]>>>("src.app.actions.AppNewOrder.placeOrder", ...args);
