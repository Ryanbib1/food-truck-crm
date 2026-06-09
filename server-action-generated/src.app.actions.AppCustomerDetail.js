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

// src/app/actions/AppCustomerDetail.ts
var AppCustomerDetail_exports = {};
__export(AppCustomerDetail_exports, {
  getCustomerOrderHistory: () => getCustomerOrderHistory,
  getCustomerProfile: () => getCustomerProfile,
  getTheUsualBuilds: () => getTheUsualBuilds
});
module.exports = __toCommonJS(AppCustomerDetail_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var getCustomerProfile = (0, import_action_utils.requireRole)([import_action_utils.UserRole.STAFF])(
  (0, import_action_utils.withResult)(async (input) => {
    const { customerId } = input;
    const customer = await import_prisma.default.customer.findUnique({
      where: { id: customerId }
    });
    if (!customer) {
      throw new Error("Customer not found");
    }
    const [activeProgramme, latestFeedback] = await Promise.all([
      import_prisma.default.loyalty_programme.findFirst({
        where: { isActive: true }
      }),
      import_prisma.default.sms_feedback.findFirst({
        where: { customerId },
        orderBy: { receivedAt: "desc" },
        select: { actionableNeed: true }
      })
    ]);
    let loyaltyInfo = null;
    if (activeProgramme) {
      const { rewardPointsCost, rewardDescription } = activeProgramme;
      const isRedeemable = customer.loyaltyPoints >= rewardPointsCost;
      const pointsToNextReward = isRedeemable ? 0 : rewardPointsCost - customer.loyaltyPoints;
      loyaltyInfo = {
        isRedeemable,
        rewardPointsCost,
        pointsToNextReward,
        rewardDescription
      };
    }
    const rawTags = customer.dietaryTags;
    const dietaryTags = Array.isArray(rawTags) ? rawTags.map(String) : [];
    const profile = {
      id: customer.id,
      name: customer.name,
      phone: customer.phone,
      email: customer.email,
      visitCount: customer.visitCount,
      lastVisitAt: customer.lastVisitAt ? customer.lastVisitAt.toISOString() : null,
      paymentPreference: customer.paymentPreference,
      dietaryNotesText: customer.dietaryNotesText,
      dietaryTags,
      latestActionableNeed: latestFeedback?.actionableNeed ?? null,
      loyaltyPoints: customer.loyaltyPoints,
      loyaltyInfo
    };
    return { profile };
  })
);
var getTheUsualBuilds = (0, import_action_utils.requireRole)([import_action_utils.UserRole.STAFF])(
  (0, import_action_utils.withResult)(async (input) => {
    const { customerId } = input;
    const recentOrders = await import_prisma.default.sale_order.findMany({
      where: {
        customerId,
        status: "DONE"
      },
      orderBy: {
        createdAt: "desc"
      },
      take: 50,
      select: {
        id: true,
        buildTitle: true,
        pricingSnapshot: true
      }
    });
    if (recentOrders.length === 0) {
      return { list: [] };
    }
    const buildCounts = /* @__PURE__ */ new Map();
    for (const order of recentOrders) {
      const existing = buildCounts.get(order.buildTitle);
      if (existing) {
        existing.count += 1;
      } else {
        buildCounts.set(order.buildTitle, { count: 1, latestOrder: order });
      }
    }
    const sortedBuilds = Array.from(buildCounts.values()).sort((a, b) => b.count - a.count).slice(0, 3);
    const list = sortedBuilds.map((item) => {
      const snap = item.latestOrder.pricingSnapshot;
      const ingredients = [];
      if (snap?.base?.name) {
        ingredients.push(snap.base.name);
      }
      if (Array.isArray(snap?.toppings)) {
        snap.toppings.forEach((t) => {
          if (t?.name) ingredients.push(t.name);
        });
      }
      return {
        orderId: item.latestOrder.id,
        buildTitle: item.latestOrder.buildTitle,
        ingredientsDesc: ingredients.join(", "),
        orderCount: item.count
      };
    });
    return { list };
  })
);
var getCustomerOrderHistory = (0, import_action_utils.requireRole)([import_action_utils.UserRole.STAFF])(
  (0, import_action_utils.withResult)(async (input) => {
    const { customerId, page = 1, pageSize = 20 } = input;
    const skip = (page - 1) * pageSize;
    const [total, orders] = await Promise.all([
      import_prisma.default.sale_order.count({
        where: { customerId }
      }),
      import_prisma.default.sale_order.findMany({
        where: { customerId },
        orderBy: { createdAt: "desc" },
        skip,
        take: pageSize,
        select: {
          id: true,
          orderNumber: true,
          status: true,
          createdAt: true,
          totalPrice: true,
          buildTitle: true,
          loyaltyPointsEarned: true,
          loyaltyPointsRedeemed: true
        }
      })
    ]);
    const list = orders.map((order) => ({
      id: order.id,
      orderNumber: order.orderNumber,
      status: order.status,
      createdAt: order.createdAt.toISOString(),
      totalPrice: order.totalPrice.toNumber(),
      buildTitle: order.buildTitle,
      loyaltyPointsEarned: order.loyaltyPointsEarned,
      loyaltyPointsRedeemed: order.loyaltyPointsRedeemed
    }));
    return { list, total };
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  getCustomerOrderHistory,
  getCustomerProfile,
  getTheUsualBuilds
});
