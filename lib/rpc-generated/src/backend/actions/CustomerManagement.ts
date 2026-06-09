/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/backend/actions/CustomerManagement');

export const getCustomerList = (...args: Parameters<Actions["getCustomerList"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getCustomerList"]>>>("src.backend.actions.CustomerManagement.getCustomerList", ...args);
export const createCustomer = (...args: Parameters<Actions["createCustomer"]>) => 
  rpcCall<Awaited<ReturnType<Actions["createCustomer"]>>>("src.backend.actions.CustomerManagement.createCustomer", ...args);
export const updateCustomer = (...args: Parameters<Actions["updateCustomer"]>) => 
  rpcCall<Awaited<ReturnType<Actions["updateCustomer"]>>>("src.backend.actions.CustomerManagement.updateCustomer", ...args);
export const deleteCustomer = (...args: Parameters<Actions["deleteCustomer"]>) => 
  rpcCall<Awaited<ReturnType<Actions["deleteCustomer"]>>>("src.backend.actions.CustomerManagement.deleteCustomer", ...args);
