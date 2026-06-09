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

// src/backend/actions/OrderManagement.ts
var OrderManagement_exports = {};
__export(OrderManagement_exports, {
  advanceOrderStatus: () => advanceOrderStatus,
  cancelOrder: () => cancelOrder,
  getOrderList: () => getOrderList,
  searchCustomers: () => searchCustomers
});
module.exports = __toCommonJS(OrderManagement_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var getOrderList = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    const { status, customerId, paymentMethod, startDate, endDate, page = 1, pageSize = 20 } = input;
    const skip = (Math.max(1, page) - 1) * pageSize;
    const take = pageSize;
    const where = {};
    if (status) {
      where.status = status;
    }
    if (customerId) {
      where.customerId = customerId;
    }
    if (paymentMethod) {
      where.paymentMethod = paymentMethod;
    }
    if (startDate || endDate) {
      where.createdAt = {};
      if (startDate) {
        where.createdAt.gte = new Date(startDate);
      }
      if (endDate) {
        const end = new Date(endDate);
        end.setHours(23, 59, 59, 999);
        where.createdAt.lte = end;
      }
    }
    const [total, orders] = await import_prisma.default.$transaction([
      import_prisma.default.sale_order.count({ where }),
      import_prisma.default.sale_order.findMany({
        where,
        skip,
        take,
        orderBy: { createdAt: "desc" },
        include: {
          items: {
            orderBy: { sortOrder: "asc" }
          },
          customer: {
            select: { name: true, loyaltyPoints: true }
          }
        }
      })
    ]);
    const list = orders.map((order) => ({
      id: order.id,
      orderNumber: order.orderNumber,
      customerId: order.customerId,
      status: order.status,
      paymentMethod: order.paymentMethod,
      subtotalPrice: order.subtotalPrice.toNumber(),
      rewardDiscountPrice: order.rewardDiscountPrice.toNumber(),
      totalPrice: order.totalPrice.toNumber(),
      rewardApplied: order.rewardApplied,
      loyaltyPointsEarned: order.loyaltyPointsEarned,
      loyaltyPointsRedeemed: order.loyaltyPointsRedeemed,
      buildTitle: order.buildTitle,
      customerSnapshot: order.customerSnapshot ? order.customerSnapshot : null,
      pricingSnapshot: order.pricingSnapshot ? order.pricingSnapshot : null,
      createdAt: order.createdAt.toISOString(),
      completedAt: order.completedAt ? order.completedAt.toISOString() : null,
      cancelledAt: order.cancelledAt ? order.cancelledAt.toISOString() : null,
      items: order.items.map((item) => ({
        id: item.id,
        category: item.category,
        itemName: item.itemName,
        unitPrice: item.unitPrice.toNumber(),
        quantity: item.quantity,
        lineTotalPrice: item.lineTotalPrice.toNumber(),
        isRewardFree: item.isRewardFree,
        sortOrder: item.sortOrder,
        snapshot: item.snapshot ? item.snapshot : null
      })),
      customerName: order.customer?.name ?? null,
      customerLoyaltyPoints: order.customer?.loyaltyPoints ?? null
    }));
    return { list, total };
  })
);
var searchCustomers = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    const { keyword } = input;
    const where = {};
    if (keyword) {
      where.OR = [
        { name: { contains: keyword } },
        { phone: { contains: keyword.replace(/[\s\-\(\)]/g, "") } }
      ];
    }
    const customers = await import_prisma.default.customer.findMany({
      where,
      take: 20,
      orderBy: { name: "asc" },
      select: { id: true, name: true, phone: true }
    });
    return { customers };
  })
);
var advanceOrderStatus = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    const order = await import_prisma.default.sale_order.findUnique({
      where: { id: input.orderId },
      include: { customer: true }
    });
    if (!order) {
      throw new Error("Order not found.");
    }
    if (order.status === "TODO") {
      await import_prisma.default.sale_order.update({
        where: { id: order.id },
        data: { status: "IN_PROGRESS" }
      });
      return;
    }
    if (order.status === "IN_PROGRESS") {
      const activeProgramme = await import_prisma.default.loyalty_programme.findFirst({
        where: { isActive: true }
      });
      if (!activeProgramme) {
        throw new Error("System configuration error: No active loyalty programme found.");
      }
      if (order.customerId && order.rewardApplied) {
        if (!order.customer) {
          throw new Error("Customer information missing.");
        }
        if (order.customer.loyaltyPoints < order.loyaltyPointsRedeemed) {
          throw new Error("Insufficient customer loyalty points to complete this rewarded order.");
        }
      }
      await import_prisma.default.$transaction(async (tx) => {
        const now = /* @__PURE__ */ new Date();
        await tx.sale_order.update({
          where: { id: order.id },
          data: {
            status: "DONE",
            completedAt: now,
            loyaltyPointsEarned: activeProgramme.pointsPerCompletedOrder
          }
        });
        if (order.customerId) {
          let currentPoints = order.customer.loyaltyPoints;
          if (order.rewardApplied && order.loyaltyPointsRedeemed > 0) {
            currentPoints -= order.loyaltyPointsRedeemed;
            await tx.loyalty_ledger.create({
              data: {
                customerId: order.customerId,
                orderId: order.id,
                changePoints: -order.loyaltyPointsRedeemed,
                balanceAfter: currentPoints,
                reasonCode: "REWARD_REDEEM",
                createdAt: now
              }
            });
          }
          if (activeProgramme.pointsPerCompletedOrder > 0) {
            currentPoints += activeProgramme.pointsPerCompletedOrder;
            await tx.loyalty_ledger.create({
              data: {
                customerId: order.customerId,
                orderId: order.id,
                changePoints: activeProgramme.pointsPerCompletedOrder,
                balanceAfter: currentPoints,
                reasonCode: "ORDER_EARN",
                createdAt: new Date(now.getTime() + 1)
                // Ensure sequence
              }
            });
          }
          await tx.customer.update({
            where: { id: order.customerId },
            data: {
              loyaltyPoints: currentPoints,
              visitCount: { increment: 1 },
              lastVisitAt: now
            }
          });
        }
      });
      return;
    }
    throw new Error(`Cannot advance order from current status: ${order.status}`);
  })
);
var cancelOrder = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    const order = await import_prisma.default.sale_order.findUnique({
      where: { id: input.orderId }
    });
    if (!order) {
      throw new Error("Order not found.");
    }
    if (order.status !== "TODO" && order.status !== "IN_PROGRESS") {
      throw new Error("Only TODO or IN_PROGRESS orders can be cancelled.");
    }
    await import_prisma.default.sale_order.update({
      where: { id: order.id },
      data: {
        status: "CANCELLED",
        cancelledAt: /* @__PURE__ */ new Date()
      }
    });
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  advanceOrderStatus,
  cancelOrder,
  getOrderList,
  searchCustomers
});
