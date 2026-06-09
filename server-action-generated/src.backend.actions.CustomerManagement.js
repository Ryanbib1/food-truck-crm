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

// src/backend/actions/CustomerManagement.ts
var CustomerManagement_exports = {};
__export(CustomerManagement_exports, {
  createCustomer: () => createCustomer,
  deleteCustomer: () => deleteCustomer,
  getCustomerList: () => getCustomerList,
  updateCustomer: () => updateCustomer
});
module.exports = __toCommonJS(CustomerManagement_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var normalizePhone = (phone) => phone.replace(/\D/g, "");
var getCustomerList = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    const {
      search_keyword,
      payment_preference,
      loyalty_points_min,
      loyalty_points_max,
      visit_count_min,
      visit_count_max,
      page = 1,
      page_size = 20
    } = input;
    const whereCondition = {};
    if (search_keyword && search_keyword.trim() !== "") {
      const keyword = search_keyword.trim();
      const strippedPhone = normalizePhone(keyword);
      const orConditions = [{ name: { contains: keyword } }];
      if (strippedPhone) {
        orConditions.push({ phone: { contains: strippedPhone } });
      }
      whereCondition.OR = orConditions;
    }
    if (payment_preference) {
      whereCondition.paymentPreference = payment_preference;
    }
    if (loyalty_points_min !== void 0 || loyalty_points_max !== void 0) {
      whereCondition.loyaltyPoints = {};
      if (loyalty_points_min !== void 0) whereCondition.loyaltyPoints.gte = loyalty_points_min;
      if (loyalty_points_max !== void 0) whereCondition.loyaltyPoints.lte = loyalty_points_max;
    }
    if (visit_count_min !== void 0 || visit_count_max !== void 0) {
      whereCondition.visitCount = {};
      if (visit_count_min !== void 0) whereCondition.visitCount.gte = visit_count_min;
      if (visit_count_max !== void 0) whereCondition.visitCount.lte = visit_count_max;
    }
    const skip = (page - 1) * page_size;
    const [customers, total] = await Promise.all([
      import_prisma.default.customer.findMany({
        where: whereCondition,
        skip,
        take: page_size,
        orderBy: { createdAt: "desc" }
      }),
      import_prisma.default.customer.count({ where: whereCondition })
    ]);
    const list = customers.map((c) => ({
      customer_id: c.id,
      customer_name: c.name,
      customer_phone: c.phone,
      customer_email: c.email,
      dietary_notes_text: c.dietaryNotesText,
      dietary_tags: Array.isArray(c.dietaryTags) ? c.dietaryTags : [],
      payment_preference: c.paymentPreference,
      loyalty_points: c.loyaltyPoints,
      visit_count: c.visitCount,
      last_visit_at: c.lastVisitAt?.toISOString() || null,
      created_at: c.createdAt.toISOString(),
      updated_at: c.updatedAt.toISOString()
    }));
    return { list, total };
  })
);
var createCustomer = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    const cleanPhone = normalizePhone(input.customer_phone);
    if (!cleanPhone) {
      throw new Error("Please provide a valid phone number.");
    }
    const existingPhone = await import_prisma.default.customer.findUnique({
      where: { phone: cleanPhone }
    });
    if (existingPhone) {
      throw new Error("This phone number is already registered to a customer.");
    }
    const newCustomer = await import_prisma.default.customer.create({
      data: {
        name: input.customer_name.trim(),
        phone: cleanPhone,
        email: input.customer_email?.trim()?.toLowerCase() || null,
        dietaryNotesText: input.dietary_notes_text?.trim() || null,
        dietaryTags: input.dietary_tags ?? [],
        paymentPreference: input.payment_preference || null,
        loyaltyPoints: 0,
        visitCount: 0
      }
    });
    return { customer_id: newCustomer.id };
  })
);
var updateCustomer = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    const cleanPhone = normalizePhone(input.customer_phone);
    if (!cleanPhone) {
      throw new Error("Please provide a valid phone number.");
    }
    const existingPhone = await import_prisma.default.customer.findUnique({
      where: { phone: cleanPhone }
    });
    if (existingPhone && existingPhone.id !== input.customer_id) {
      throw new Error("This phone number is already registered to another customer.");
    }
    await import_prisma.default.$transaction(async (tx) => {
      let newLoyaltyPoints = void 0;
      if (input.point_adjustment && input.point_adjustment !== 0) {
        const currentCustomer = await tx.customer.findUnique({
          where: { id: input.customer_id }
        });
        if (!currentCustomer) {
          throw new Error("Customer not found.");
        }
        const calculatedBalance = currentCustomer.loyaltyPoints + input.point_adjustment;
        if (calculatedBalance < 0) {
          throw new Error("Loyalty points balance cannot drop below zero.");
        }
        newLoyaltyPoints = calculatedBalance;
        await tx.loyalty_ledger.create({
          data: {
            customerId: input.customer_id,
            changePoints: input.point_adjustment,
            balanceAfter: newLoyaltyPoints,
            reasonCode: "MANUAL_ADJUST",
            reasonDetail: input.adjustment_reason?.trim() || "Manual adjustment via Admin Dashboard"
          }
        });
      }
      await tx.customer.update({
        where: { id: input.customer_id },
        data: {
          name: input.customer_name.trim(),
          phone: cleanPhone,
          email: input.customer_email?.trim()?.toLowerCase() || null,
          dietaryNotesText: input.dietary_notes_text?.trim() || null,
          dietaryTags: input.dietary_tags ?? [],
          paymentPreference: input.payment_preference || null,
          // Only update points if there was an adjustment
          ...newLoyaltyPoints !== void 0 && { loyaltyPoints: newLoyaltyPoints }
        }
      });
    });
    return { customer_id: input.customer_id };
  })
);
var deleteCustomer = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    const orderCount = await import_prisma.default.sale_order.count({
      where: { customerId: input.customer_id }
    });
    if (orderCount > 0) {
      throw new Error("Cannot delete this customer because they have an existing order history. The record must be retained for data integrity.");
    }
    await import_prisma.default.$transaction(async (tx) => {
      await tx.loyalty_ledger.deleteMany({
        where: { customerId: input.customer_id }
      });
      await tx.customer.delete({
        where: { id: input.customer_id }
      });
    });
    return { success: true };
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  createCustomer,
  deleteCustomer,
  getCustomerList,
  updateCustomer
});
