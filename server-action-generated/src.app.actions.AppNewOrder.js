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

// src/app/actions/AppNewOrder.ts
var AppNewOrder_exports = {};
__export(AppNewOrder_exports, {
  createCustomer: () => createCustomer,
  getCustomerDetail: () => getCustomerDetail,
  getMenuData: () => getMenuData,
  getReorderData: () => getReorderData,
  placeOrder: () => placeOrder,
  searchCustomers: () => searchCustomers
});
module.exports = __toCommonJS(AppNewOrder_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var searchCustomers = (0, import_action_utils.requireRole)([import_action_utils.UserRole.STAFF])(
  (0, import_action_utils.withResult)(async (keyword) => {
    const cleanKeyword = keyword.trim();
    if (!cleanKeyword) return [];
    const phoneKeyword = cleanKeyword.replace(/[\s\-\(\)]/g, "");
    const OR_conditions = [
      { name: { contains: cleanKeyword } }
    ];
    if (phoneKeyword) {
      OR_conditions.push({ phone: { contains: phoneKeyword } });
    }
    const customers = await import_prisma.default.customer.findMany({
      where: { OR: OR_conditions },
      take: 20,
      orderBy: { lastVisitAt: "desc" }
    });
    return customers.map((c) => ({
      id: c.id,
      name: c.name,
      phone: c.phone,
      loyaltyPoints: c.loyaltyPoints
    }));
  })
);
var createCustomer = (0, import_action_utils.requireRole)([import_action_utils.UserRole.STAFF])(
  (0, import_action_utils.withResult)(async (input) => {
    const normalizedPhone = input.phone.replace(/[\s\-\(\)]/g, "");
    if (!normalizedPhone) throw new Error("Phone number is required");
    const existing = await import_prisma.default.customer.findUnique({
      where: { phone: normalizedPhone }
    });
    if (existing) throw new Error("A customer with this phone number already exists");
    const customer = await import_prisma.default.customer.create({
      data: {
        name: input.name,
        phone: normalizedPhone,
        email: input.email || void 0,
        dietaryNotesText: input.dietaryNotesText || void 0,
        dietaryTags: input.dietaryTags ? input.dietaryTags : void 0
      }
    });
    return { id: customer.id };
  })
);
var getCustomerDetail = (0, import_action_utils.requireRole)([import_action_utils.UserRole.STAFF])(
  (0, import_action_utils.withResult)(async (customerId) => {
    const customer = await import_prisma.default.customer.findUnique({
      where: { id: customerId }
    });
    if (!customer) throw new Error("Customer not found");
    const program = await import_prisma.default.loyalty_programme.findFirst({
      where: { isActive: true }
    });
    let isRewardAvailable = false;
    if (program && customer.loyaltyPoints >= program.rewardPointsCost) {
      isRewardAvailable = true;
    }
    return {
      id: customer.id,
      name: customer.name,
      phone: customer.phone,
      loyaltyPoints: customer.loyaltyPoints,
      dietaryNotesText: customer.dietaryNotesText,
      dietaryTags: customer.dietaryTags || null,
      paymentPreference: customer.paymentPreference,
      visitCount: customer.visitCount,
      isRewardAvailable
    };
  })
);
var getMenuData = (0, import_action_utils.requireRole)([import_action_utils.UserRole.STAFF])(
  (0, import_action_utils.withResult)(async () => {
    const program = await import_prisma.default.loyalty_programme.findFirst({
      where: { isActive: true }
    });
    const items = await import_prisma.default.menu_item.findMany({
      orderBy: [
        { category: "asc" },
        { name: "asc" }
      ]
    });
    return {
      loyaltyProgramme: program ? {
        id: program.id,
        rewardPointsCost: program.rewardPointsCost,
        rewardDescription: program.rewardDescription
      } : null,
      menuItems: items.map((m) => ({
        id: m.id,
        name: m.name,
        category: m.category,
        price: m.price.toNumber(),
        stockState: m.stockState,
        isPremiumReward: m.isPremiumReward
      }))
    };
  })
);
var getReorderData = (0, import_action_utils.requireRole)([import_action_utils.UserRole.STAFF])(
  (0, import_action_utils.withResult)(async (orderId) => {
    const order = await import_prisma.default.sale_order.findUnique({
      where: { id: orderId },
      include: { items: true }
    });
    if (!order) throw new Error("Historical order not found");
    return {
      customerId: order.customerId,
      items: order.items.map((i) => {
        const snapshot = i.snapshot;
        const originalId = snapshot?.originalMenuItemId || i.menuItemId;
        return {
          menuItemId: originalId,
          quantity: i.quantity
        };
      }).filter((i) => Boolean(i.menuItemId))
    };
  })
);
var placeOrder = (0, import_action_utils.requireRole)([import_action_utils.UserRole.STAFF])(
  (0, import_action_utils.withResult)(async (input) => {
    const { userId } = (0, import_action_utils.getAuthContext)();
    const loyaltyProgram = await import_prisma.default.loyalty_programme.findFirst({
      where: { isActive: true }
    });
    let customer = null;
    if (input.customerId) {
      customer = await import_prisma.default.customer.findUnique({
        where: { id: input.customerId }
      });
      if (!customer) throw new Error("Customer not found");
    }
    if (input.rewardApplied) {
      if (!customer) throw new Error("Walk-in orders cannot use rewards.");
      if (!loyaltyProgram) throw new Error("No active loyalty programme found.");
      if (customer.loyaltyPoints < loyaltyProgram.rewardPointsCost) {
        throw new Error("Insufficient loyalty points.");
      }
    }
    const itemIds = input.items.map((i) => i.menuItemId);
    const menuItems = await import_prisma.default.menu_item.findMany({
      where: { id: { in: itemIds } }
    });
    const menuMap = new Map(menuItems.map((m) => [m.id, m]));
    let baseCount = 0;
    let freeRewardCount = 0;
    let subtotalPrice = 0;
    let rewardDiscountPrice = 0;
    let totalPrice = 0;
    const orderItemsData = [];
    let basePricingSnapshot = null;
    const toppingsPricingSnapshot = [];
    let toppingSortIndex = 1;
    for (let i = 0; i < input.items.length; i++) {
      const reqItem = input.items[i];
      const menuItem = menuMap.get(reqItem.menuItemId);
      if (!menuItem) throw new Error(`Menu item not found: ${reqItem.menuItemId}`);
      if (menuItem.stockState === "OUT_OF_STOCK") {
        throw new Error(`${menuItem.name} is out of stock.`);
      }
      const unitPrice = menuItem.price.toNumber();
      const lineTotalPrice = Math.round(unitPrice * reqItem.quantity * 100) / 100;
      let sortOrder = 0;
      if (menuItem.category === "BASE") {
        baseCount += reqItem.quantity;
        sortOrder = 0;
        basePricingSnapshot = {
          id: menuItem.id,
          name: menuItem.name,
          unitPrice
        };
      } else {
        sortOrder = toppingSortIndex;
        toppingSortIndex++;
        toppingsPricingSnapshot.push({
          id: menuItem.id,
          name: menuItem.name,
          unitPrice
        });
      }
      let isRewardFree = false;
      if (reqItem.isRewardFree) {
        if (!input.rewardApplied) {
          throw new Error("Item marked as reward free but reward is not applied to this order.");
        }
        if (menuItem.category !== "TOPPING" || !menuItem.isPremiumReward) {
          throw new Error(`Item ${menuItem.name} cannot be used as a free reward.`);
        }
        isRewardFree = true;
        freeRewardCount += 1;
        rewardDiscountPrice = Math.round((rewardDiscountPrice + unitPrice) * 100) / 100;
      }
      subtotalPrice = Math.round((subtotalPrice + lineTotalPrice) * 100) / 100;
      orderItemsData.push({
        menuItemId: menuItem.id,
        category: menuItem.category,
        itemName: menuItem.name,
        unitPrice,
        quantity: reqItem.quantity,
        lineTotalPrice,
        isRewardFree,
        sortOrder,
        snapshot: {
          originalMenuItemId: menuItem.id,
          stockState: menuItem.stockState,
          category: menuItem.category
        }
      });
    }
    if (baseCount !== 1) {
      throw new Error("Exactly one BASE item must be selected.");
    }
    if (input.rewardApplied && freeRewardCount !== 1) {
      throw new Error("Exactly one premium topping must be selected for the reward.");
    }
    totalPrice = Math.round((subtotalPrice - rewardDiscountPrice) * 100) / 100;
    const pricingSnapshot = {
      base: basePricingSnapshot,
      toppings: toppingsPricingSnapshot,
      subtotalPrice,
      rewardDiscountPrice,
      totalPrice
    };
    const customerSnapshot = customer ? {
      name: customer.name,
      phone: customer.phone,
      dietaryNotesText: customer.dietaryNotesText || "",
      dietaryTags: customer.dietaryTags || [],
      paymentPreference: customer.paymentPreference || "CASH",
      loyaltyPointsBefore: customer.loyaltyPoints
    } : null;
    const orderNumber = `ORD-${Date.now().toString().slice(-6)}-${Math.floor(Math.random() * 1e3)}`;
    const buildTitle = `${basePricingSnapshot.name} with ${toppingsPricingSnapshot.length} toppings`;
    const order = await import_prisma.default.sale_order.create({
      data: {
        orderNumber,
        customerId: customer ? customer.id : void 0,
        createdById: userId,
        status: "TODO",
        paymentMethod: input.paymentMethod,
        subtotalPrice,
        rewardDiscountPrice,
        totalPrice,
        rewardApplied: input.rewardApplied,
        loyaltyPointsEarned: 0,
        loyaltyPointsRedeemed: input.rewardApplied && loyaltyProgram ? loyaltyProgram.rewardPointsCost : 0,
        buildTitle,
        customerSnapshot,
        pricingSnapshot,
        items: {
          create: orderItemsData.map((item) => ({
            menuItem: item.menuItemId ? { connect: { id: item.menuItemId } } : void 0,
            category: item.category,
            itemName: item.itemName,
            unitPrice: item.unitPrice,
            quantity: item.quantity,
            lineTotalPrice: item.lineTotalPrice,
            isRewardFree: item.isRewardFree,
            sortOrder: item.sortOrder,
            snapshot: item.snapshot
          }))
        }
      }
    });
    return { orderId: order.id };
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  createCustomer,
  getCustomerDetail,
  getMenuData,
  getReorderData,
  placeOrder,
  searchCustomers
});
