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

// common-redirect:@/backend/action_utils
var require_action_utils = __commonJS({
  "common-redirect:@/backend/action_utils"(exports2, module2) {
    module2.exports = require("./_common").backendAuth;
  }
});

// src/backend/actions/LoyaltyProgrammeManagement.ts
var LoyaltyProgrammeManagement_exports = {};
__export(LoyaltyProgrammeManagement_exports, {
  adjustCustomerLoyaltyPoints: () => adjustCustomerLoyaltyPoints,
  getCustomerLoyaltyById: () => getCustomerLoyaltyById,
  getCustomerLoyaltyList: () => getCustomerLoyaltyList,
  getLoyaltyProgramme: () => getLoyaltyProgramme,
  updateLoyaltyProgramme: () => updateLoyaltyProgramme
});
module.exports = __toCommonJS(LoyaltyProgrammeManagement_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var getLoyaltyProgramme = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    let programme;
    if (input?.programme_id) {
      programme = await import_prisma.default.loyalty_programme.findUnique({
        where: { id: input.programme_id }
      });
    } else {
      programme = await import_prisma.default.loyalty_programme.findFirst({
        where: { isActive: true }
      });
    }
    if (!programme) {
      throw new Error("Loyalty programme not found");
    }
    return {
      programme_id: programme.id,
      points_per_completed_order: programme.pointsPerCompletedOrder,
      reward_points_cost: programme.rewardPointsCost,
      reward_description: programme.rewardDescription,
      is_active: programme.isActive,
      reward_meta: programme.rewardMeta || null
    };
  })
);
var updateLoyaltyProgramme = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    if (input.reward_points_cost <= 0) {
      throw new Error("Reward points cost must be a positive integer");
    }
    if (input.points_per_completed_order < 0) {
      throw new Error("Points per completed order must be a non-negative integer");
    }
    const updated = await import_prisma.default.loyalty_programme.update({
      where: { id: input.programme_id },
      data: {
        pointsPerCompletedOrder: input.points_per_completed_order,
        rewardPointsCost: input.reward_points_cost,
        rewardDescription: input.reward_description
      }
    });
    return {
      programme_id: updated.id,
      points_per_completed_order: updated.pointsPerCompletedOrder,
      reward_points_cost: updated.rewardPointsCost,
      reward_description: updated.rewardDescription,
      is_active: updated.isActive,
      reward_meta: updated.rewardMeta || null
    };
  })
);
var getCustomerLoyaltyList = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    const activeProgramme = await import_prisma.default.loyalty_programme.findFirst({
      where: { isActive: true }
    });
    if (!activeProgramme) {
      throw new Error("Active loyalty programme not found");
    }
    const rewardCost = activeProgramme.rewardPointsCost;
    const page = input.page && input.page > 0 ? input.page : 1;
    const pageSize = input.page_size && input.page_size > 0 ? input.page_size : 20;
    const skip = (page - 1) * pageSize;
    let whereClause = {};
    if (input.keyword && input.keyword.trim() !== "") {
      const cleanKeyword = input.keyword.replace(/[\s\-\(\)]/g, "");
      const orConditions = [{ name: { contains: input.keyword } }];
      if (cleanKeyword.length > 0) {
        orConditions.push({ phone: { contains: cleanKeyword } });
      }
      whereClause.OR = orConditions;
    }
    if (input.filter_state === "REDEEMABLE") {
      whereClause.loyaltyPoints = { gte: rewardCost };
    }
    const [total, customers] = await Promise.all([
      import_prisma.default.customer.count({ where: whereClause }),
      import_prisma.default.customer.findMany({
        where: whereClause,
        skip,
        take: pageSize,
        orderBy: { updatedAt: "desc" }
      })
    ]);
    const list = customers.map((c) => {
      const progress = Math.min(Math.floor(c.loyaltyPoints / rewardCost * 100), 100);
      const state = c.loyaltyPoints >= rewardCost ? "REDEEMABLE" : "NOT_AVAILABLE";
      return {
        customer_id: c.id,
        customer_name: c.name,
        customer_phone: c.phone,
        loyalty_points: c.loyaltyPoints,
        reward_progress: progress,
        reward_state: state
      };
    });
    return { list, total };
  })
);
var adjustCustomerLoyaltyPoints = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    if (!input.amount || input.amount <= 0) {
      throw new Error("Adjustment amount must be greater than 0");
    }
    const diff = input.adjustment_type === "ADD" ? input.amount : -input.amount;
    await import_prisma.default.$transaction(async (tx) => {
      const customer = await tx.customer.findUnique({
        where: { id: input.customer_id }
      });
      if (!customer) {
        throw new Error("Customer not found");
      }
      const balanceAfter = customer.loyaltyPoints + diff;
      if (balanceAfter < 0) {
        throw new Error("Customer loyalty points cannot be negative");
      }
      await tx.customer.update({
        where: { id: input.customer_id },
        data: { loyaltyPoints: balanceAfter }
      });
      await tx.loyalty_ledger.create({
        data: {
          customerId: input.customer_id,
          changePoints: diff,
          balanceAfter,
          reasonCode: "MANUAL_ADJUST",
          reasonDetail: input.reason_detail,
          orderId: null
        }
      });
    });
    return { success: true };
  })
);
var getCustomerLoyaltyById = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    const activeProgramme = await import_prisma.default.loyalty_programme.findFirst({
      where: { isActive: true }
    });
    if (!activeProgramme) {
      throw new Error("Active loyalty programme not found");
    }
    const rewardCost = activeProgramme.rewardPointsCost;
    const customer = await import_prisma.default.customer.findUnique({
      where: { id: input.customer_id }
    });
    if (!customer) {
      throw new Error("Customer not found");
    }
    const progress = Math.min(Math.floor(customer.loyaltyPoints / rewardCost * 100), 100);
    const state = customer.loyaltyPoints >= rewardCost ? "REDEEMABLE" : "NOT_AVAILABLE";
    return {
      customer_id: customer.id,
      customer_name: customer.name,
      customer_phone: customer.phone,
      loyalty_points: customer.loyaltyPoints,
      reward_progress: progress,
      reward_state: state
    };
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  adjustCustomerLoyaltyPoints,
  getCustomerLoyaltyById,
  getCustomerLoyaltyList,
  getLoyaltyProgramme,
  updateLoyaltyProgramme
});
