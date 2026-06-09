"use server";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// common-redirect:@/tools/prisma
var require_prisma = __commonJS({
  "common-redirect:@/tools/prisma"(exports2, module2) {
    module2.exports = require("./_common").prisma;
  }
});

// common-redirect:@/app/action_utils
var require_action_utils = __commonJS({
  "common-redirect:@/app/action_utils"(exports2, module2) {
    module2.exports = require("./_common").appAuth;
  }
});

// src/app/actions/AppOrderDetail.ts
var AppOrderDetail_exports = {};
__export(AppOrderDetail_exports, {
  advanceOrderStatus: () => advanceOrderStatus,
  enqueueLocationContextIngestion: () => enqueueLocationContextIngestion,
  extractSmsFeedbackWithLLM: () => extractSmsFeedbackWithLLM,
  fetchWeatherContextForOrder: () => fetchWeatherContextForOrder,
  getOrderDetail: () => getOrderDetail
});
module.exports = __toCommonJS(AppOrderDetail_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var DEFAULT_WEATHER_CONTEXT = {
  gps_lat: 34.052235,
  gps_long: -118.243683,
  temp_f: 72,
  weather_condition: "Clear"
};
var clampSentimentScore = (value) => {
  if (!Number.isFinite(value)) return 3;
  return Math.max(1, Math.min(5, Math.round(value)));
};
var normalizeActionableNeed = (value) => {
  const text = typeof value === "string" ? value.trim() : "";
  return text.length > 0 ? text.slice(0, 255) : "No actionable need identified";
};
var normalizeWeatherPayload = (payload) => ({
  gps_lat: typeof payload?.gps_lat === "number" ? payload.gps_lat : DEFAULT_WEATHER_CONTEXT.gps_lat,
  gps_long: typeof payload?.gps_long === "number" ? payload.gps_long : DEFAULT_WEATHER_CONTEXT.gps_long,
  temp_f: typeof payload?.temp_f === "number" ? payload.temp_f : DEFAULT_WEATHER_CONTEXT.temp_f,
  weather_condition: payload?.weather_condition?.trim() ? payload.weather_condition.trim().slice(0, 120) : DEFAULT_WEATHER_CONTEXT.weather_condition
});
var inferFeedbackExtraction = (smsBody) => {
  const body = smsBody.trim().toLowerCase();
  const negativeSignals = ["bad", "cold", "slow", "late", "wrong", "missing", "hate", "awful"];
  const positiveSignals = ["love", "great", "amazing", "perfect", "thanks", "good", "tasty"];
  const preferencePatterns = [
    /more ([a-z\s-]+)/i,
    /less ([a-z\s-]+)/i,
    /extra ([a-z\s-]+)/i,
    /want(?:s|ed)? ([a-z\s-]+)/i,
    /please add ([a-z\s-]+)/i,
    /without ([a-z\s-]+)/i
  ];
  let score = 3;
  if (negativeSignals.some((signal) => body.includes(signal))) score = 2;
  if (positiveSignals.some((signal) => body.includes(signal))) score = 4;
  if (positiveSignals.some((signal) => body.includes(signal)) && negativeSignals.some((signal) => body.includes(signal))) score = 3;
  const matchedPreference = preferencePatterns.map((pattern) => body.match(pattern)?.[1]?.trim()).find(Boolean);
  const actionable_need = normalizeActionableNeed(
    matchedPreference ? `${body.includes("without") ? "prefers without" : body.includes("less") ? "wants less" : body.includes("more") || body.includes("extra") ? "wants more" : "wants"} ${matchedPreference}` : body.length > 0 ? body.slice(0, 255) : "No actionable need identified"
  );
  return {
    sentiment_score: clampSentimentScore(score),
    actionable_need
  };
};
var extractSmsFeedbackWithLLM = async (smsBody) => {
  const apiKey = process.env.OPENAI_API_KEY;
  const fallback = inferFeedbackExtraction(smsBody);
  if (!apiKey) {
    return fallback;
  }
  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        response_format: { type: "json_object" },
        messages: [
          {
            role: "system",
            content: "You extract customer SMS feedback. Return strict JSON with keys sentiment_score (integer 1-5) and actionable_need (string). actionable_need must be concise and ETL-friendly."
          },
          {
            role: "user",
            content: smsBody
          }
        ]
      })
    });
    if (!response.ok) {
      return fallback;
    }
    const payload = await response.json();
    const content = payload?.choices?.[0]?.message?.content;
    if (typeof content !== "string") {
      return fallback;
    }
    const parsed = JSON.parse(content);
    return {
      sentiment_score: clampSentimentScore(Number(parsed.sentiment_score)),
      actionable_need: normalizeActionableNeed(parsed.actionable_need)
    };
  } catch {
    return fallback;
  }
};
var fetchWeatherContextForOrder = async () => {
  const apiKey = process.env.OPENWEATHER_API_KEY;
  const lat = Number(process.env.DEFAULT_TRUCK_GPS_LAT ?? DEFAULT_WEATHER_CONTEXT.gps_lat);
  const lon = Number(process.env.DEFAULT_TRUCK_GPS_LONG ?? DEFAULT_WEATHER_CONTEXT.gps_long);
  if (!apiKey) {
    return DEFAULT_WEATHER_CONTEXT;
  }
  try {
    const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=imperial`);
    if (!response.ok) {
      return DEFAULT_WEATHER_CONTEXT;
    }
    const payload = await response.json();
    return normalizeWeatherPayload({
      gps_lat: lat,
      gps_long: lon,
      temp_f: typeof payload?.main?.temp === "number" ? payload.main.temp : DEFAULT_WEATHER_CONTEXT.temp_f,
      weather_condition: typeof payload?.weather?.[0]?.main === "string" ? payload.weather[0].main : DEFAULT_WEATHER_CONTEXT.weather_condition
    });
  } catch {
    return DEFAULT_WEATHER_CONTEXT;
  }
};
var enqueueLocationContextIngestion = async (orderId) => {
  try {
    const weather = await fetchWeatherContextForOrder();
    await import_prisma.default.location_context.create({
      data: {
        orderId,
        gpsLat: weather.gps_lat,
        gpsLong: weather.gps_long,
        tempF: weather.temp_f,
        weatherCondition: weather.weather_condition
      }
    });
  } catch (error) {
    console.error("Location context ingestion failed", error);
  }
};
var mapOrderToDTO = (dbOrder) => {
  const snapshot = dbOrder.customerSnapshot;
  return {
    order_id: dbOrder.id,
    order_number: dbOrder.orderNumber,
    order_status: dbOrder.status,
    order_payment_method: dbOrder.paymentMethod,
    order_subtotal_price: dbOrder.subtotalPrice.toNumber(),
    order_reward_discount: dbOrder.rewardDiscountPrice.toNumber(),
    order_total_price: dbOrder.totalPrice.toNumber(),
    order_reward_applied: dbOrder.rewardApplied,
    order_loyalty_earned: dbOrder.loyaltyPointsEarned,
    order_loyalty_redeemed: dbOrder.loyaltyPointsRedeemed,
    order_created_at: dbOrder.createdAt.toISOString(),
    order_completed_at: dbOrder.completedAt ? dbOrder.completedAt.toISOString() : null,
    customer_snapshot: snapshot ? {
      name: snapshot?.name,
      phone: snapshot?.phone,
      dietaryNotesText: snapshot?.dietaryNotesText ?? null,
      dietaryTags: snapshot?.dietaryTags ?? [],
      paymentPreference: snapshot?.paymentPreference ?? null
    } : null,
    customer_current_points: dbOrder.customer?.loyaltyPoints ?? null,
    items: dbOrder.items.map((item) => ({
      item_id: item.id,
      item_category: item.category,
      item_name: item.itemName,
      item_unit_price: item.unitPrice.toNumber(),
      item_quantity: item.quantity,
      item_line_total: item.lineTotalPrice.toNumber(),
      item_is_reward_free: item.isRewardFree,
      item_sort_order: item.sortOrder
    }))
  };
};
var getOrderDetail = (0, import_action_utils.requireRole)([import_action_utils.UserRole.STAFF])(
  (0, import_action_utils.withResult)(async (input) => {
    const dbOrder = await import_prisma.default.sale_order.findUnique({
      where: { id: input.order_id },
      include: {
        customer: true,
        // Included to get the latest live loyalty points
        items: {
          orderBy: { sortOrder: "asc" }
        }
      }
    });
    if (!dbOrder) {
      throw new Error("Order not found.");
    }
    return {
      order: mapOrderToDTO(dbOrder)
    };
  })
);
var advanceOrderStatus = (0, import_action_utils.requireRole)([import_action_utils.UserRole.STAFF])(
  (0, import_action_utils.withResult)(async (input) => {
    const initialOrder = await import_prisma.default.sale_order.findUnique({
      where: { id: input.order_id }
    });
    if (!initialOrder) {
      throw new Error("Order not found.");
    }
    if (initialOrder.status === "DONE" || initialOrder.status === "CANCELLED") {
      throw new Error("Order has already reached a final state and cannot be advanced.");
    }
    if (initialOrder.status === "TODO") {
      const updatedDbOrder = await import_prisma.default.sale_order.update({
        where: { id: input.order_id },
        data: { status: "IN_PROGRESS" },
        include: {
          customer: true,
          items: { orderBy: { sortOrder: "asc" } }
        }
      });
      return { order: mapOrderToDTO(updatedDbOrder) };
    }
    if (initialOrder.status === "IN_PROGRESS") {
      const updatedDbOrder = await import_prisma.default.$transaction(async (tx) => {
        const txOrder = await tx.sale_order.findUnique({
          where: { id: input.order_id },
          include: {
            customer: true,
            items: { orderBy: { sortOrder: "asc" } }
          }
        });
        if (!txOrder || txOrder.status !== "IN_PROGRESS") {
          throw new Error("Order state changed. Please refresh and try again.");
        }
        const activeProgramme = await tx.loyalty_programme.findFirst({
          where: { isActive: true }
        });
        const pointsEarned = activeProgramme ? activeProgramme.pointsPerCompletedOrder : 0;
        const now = /* @__PURE__ */ new Date();
        const advancedOrder = await tx.sale_order.update({
          where: { id: input.order_id },
          data: {
            status: "DONE",
            completedAt: now,
            loyaltyPointsEarned: pointsEarned
          },
          include: {
            customer: true,
            items: { orderBy: { sortOrder: "asc" } }
          }
        });
        if (txOrder.customerId && txOrder.customer) {
          let currentBalance = txOrder.customer.loyaltyPoints;
          if (txOrder.rewardApplied) {
            if (currentBalance < txOrder.loyaltyPointsRedeemed) {
              throw new Error("Insufficient customer loyalty points for reward redemption.");
            }
            currentBalance -= txOrder.loyaltyPointsRedeemed;
            await tx.loyalty_ledger.create({
              data: {
                customerId: txOrder.customerId,
                orderId: txOrder.id,
                changePoints: -txOrder.loyaltyPointsRedeemed,
                balanceAfter: currentBalance,
                reasonCode: "REWARD_REDEEM",
                reasonDetail: "Points deducted for applied order reward"
              }
            });
          }
          currentBalance += pointsEarned;
          await tx.loyalty_ledger.create({
            data: {
              customerId: txOrder.customerId,
              orderId: txOrder.id,
              changePoints: pointsEarned,
              balanceAfter: currentBalance,
              reasonCode: "ORDER_EARN",
              reasonDetail: "Points earned for completing order"
            }
          });
          const updatedCustomer = await tx.customer.update({
            where: { id: txOrder.customerId },
            data: {
              loyaltyPoints: currentBalance,
              visitCount: { increment: 1 },
              lastVisitAt: now
            }
          });
          advancedOrder.customer = updatedCustomer;
        }
        return advancedOrder;
      });
      void enqueueLocationContextIngestion(updatedDbOrder.id);
      return { order: mapOrderToDTO(updatedDbOrder) };
    }
    throw new Error("Unexpected order status transition.");
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  advanceOrderStatus,
  enqueueLocationContextIngestion,
  extractSmsFeedbackWithLLM,
  fetchWeatherContextForOrder,
  getOrderDetail
});
