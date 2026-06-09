/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/backend/actions/MenuToppingsManagement');

export const getMenuItems = (...args: Parameters<Actions["getMenuItems"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getMenuItems"]>>>("src.backend.actions.MenuToppingsManagement.getMenuItems", ...args);
export const createMenuItem = (...args: Parameters<Actions["createMenuItem"]>) => 
  rpcCall<Awaited<ReturnType<Actions["createMenuItem"]>>>("src.backend.actions.MenuToppingsManagement.createMenuItem", ...args);
export const updateMenuItem = (...args: Parameters<Actions["updateMenuItem"]>) => 
  rpcCall<Awaited<ReturnType<Actions["updateMenuItem"]>>>("src.backend.actions.MenuToppingsManagement.updateMenuItem", ...args);
export const deleteMenuItem = (...args: Parameters<Actions["deleteMenuItem"]>) => 
  rpcCall<Awaited<ReturnType<Actions["deleteMenuItem"]>>>("src.backend.actions.MenuToppingsManagement.deleteMenuItem", ...args);
