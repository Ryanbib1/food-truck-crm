/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/backend/actions/LoyaltyProgrammeManagement');

export const getLoyaltyProgramme = (...args: Parameters<Actions["getLoyaltyProgramme"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getLoyaltyProgramme"]>>>("src.backend.actions.LoyaltyProgrammeManagement.getLoyaltyProgramme", ...args);
export const updateLoyaltyProgramme = (...args: Parameters<Actions["updateLoyaltyProgramme"]>) => 
  rpcCall<Awaited<ReturnType<Actions["updateLoyaltyProgramme"]>>>("src.backend.actions.LoyaltyProgrammeManagement.updateLoyaltyProgramme", ...args);
export const getCustomerLoyaltyList = (...args: Parameters<Actions["getCustomerLoyaltyList"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getCustomerLoyaltyList"]>>>("src.backend.actions.LoyaltyProgrammeManagement.getCustomerLoyaltyList", ...args);
export const adjustCustomerLoyaltyPoints = (...args: Parameters<Actions["adjustCustomerLoyaltyPoints"]>) => 
  rpcCall<Awaited<ReturnType<Actions["adjustCustomerLoyaltyPoints"]>>>("src.backend.actions.LoyaltyProgrammeManagement.adjustCustomerLoyaltyPoints", ...args);
export const getCustomerLoyaltyById = (...args: Parameters<Actions["getCustomerLoyaltyById"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getCustomerLoyaltyById"]>>>("src.backend.actions.LoyaltyProgrammeManagement.getCustomerLoyaltyById", ...args);
