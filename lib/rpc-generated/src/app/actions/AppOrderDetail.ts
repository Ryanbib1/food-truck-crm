/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/app/actions/AppOrderDetail');

export const extractSmsFeedbackWithLLM = (...args: Parameters<Actions["extractSmsFeedbackWithLLM"]>) => 
  rpcCall<Awaited<ReturnType<Actions["extractSmsFeedbackWithLLM"]>>>("src.app.actions.AppOrderDetail.extractSmsFeedbackWithLLM", ...args);
export const fetchWeatherContextForOrder = (...args: Parameters<Actions["fetchWeatherContextForOrder"]>) => 
  rpcCall<Awaited<ReturnType<Actions["fetchWeatherContextForOrder"]>>>("src.app.actions.AppOrderDetail.fetchWeatherContextForOrder", ...args);
export const enqueueLocationContextIngestion = (...args: Parameters<Actions["enqueueLocationContextIngestion"]>) => 
  rpcCall<Awaited<ReturnType<Actions["enqueueLocationContextIngestion"]>>>("src.app.actions.AppOrderDetail.enqueueLocationContextIngestion", ...args);
export const getOrderDetail = (...args: Parameters<Actions["getOrderDetail"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getOrderDetail"]>>>("src.app.actions.AppOrderDetail.getOrderDetail", ...args);
export const advanceOrderStatus = (...args: Parameters<Actions["advanceOrderStatus"]>) => 
  rpcCall<Awaited<ReturnType<Actions["advanceOrderStatus"]>>>("src.app.actions.AppOrderDetail.advanceOrderStatus", ...args);
