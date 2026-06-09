/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/app/actions/AppFeedbackInbox');

export const getFeedbackStats = (...args: Parameters<Actions["getFeedbackStats"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getFeedbackStats"]>>>("src.app.actions.AppFeedbackInbox.getFeedbackStats", ...args);
