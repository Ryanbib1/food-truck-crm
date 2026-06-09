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

// src/app/actions/AppCustomerList.ts
var AppCustomerList_exports = {};
__export(AppCustomerList_exports, {
  getAppCustomerList: () => getAppCustomerList
});
module.exports = __toCommonJS(AppCustomerList_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var getAppCustomerList = (0, import_action_utils.requireRole)([import_action_utils.UserRole.STAFF])(
  (0, import_action_utils.withResult)(async (input) => {
    const page = input.page && input.page > 0 ? input.page : 1;
    const pageSize = input.pageSize && input.pageSize > 0 ? input.pageSize : 20;
    const skip = (page - 1) * pageSize;
    const take = pageSize;
    const REWARD_THRESHOLD = 100;
    const AND = [];
    if (input.searchQuery) {
      const cleanPhone = input.searchQuery.replace(/\D/g, "");
      const searchOr = [
        { name: { contains: input.searchQuery } }
      ];
      if (cleanPhone) {
        searchOr.push({ phone: { contains: cleanPhone } });
      }
      AND.push({ OR: searchOr });
    }
    if (input.paymentPreference) {
      AND.push({ paymentPreference: input.paymentPreference });
    }
    let orderBy = { updatedAt: "desc" };
    if (input.quickFilter === "REWARD_READY") {
      AND.push({ loyaltyPoints: { gte: REWARD_THRESHOLD } });
    } else if (input.quickFilter === "RECENT_VISITORS") {
      AND.push({ lastVisitAt: { not: null } });
      orderBy = { lastVisitAt: "desc" };
    } else if (input.quickFilter === "DIETARY_NOTES") {
      AND.push({
        OR: [
          { dietaryNotesText: { not: null } },
          { dietaryTags: { not: null } }
        ]
      });
    }
    const where = AND.length > 0 ? { AND } : {};
    const [total, customers] = await Promise.all([
      import_prisma.default.customer.count({ where }),
      import_prisma.default.customer.findMany({
        where,
        orderBy,
        skip,
        take,
        select: {
          id: true,
          name: true,
          phone: true,
          loyaltyPoints: true,
          visitCount: true,
          lastVisitAt: true,
          paymentPreference: true,
          dietaryTags: true,
          dietaryNotesText: true
        }
      })
    ]);
    const list = customers.map((c) => ({
      customer_id: c.id,
      customer_name: c.name,
      customer_phone: c.phone,
      customer_loyaltyPoints: c.loyaltyPoints,
      customer_visitCount: c.visitCount,
      customer_lastVisitAt: c.lastVisitAt ? c.lastVisitAt.toISOString() : null,
      customer_paymentPreference: c.paymentPreference,
      customer_dietaryTags: c.dietaryTags || null,
      customer_dietaryNotesText: c.dietaryNotesText
    }));
    return {
      list,
      total,
      rewardThreshold: REWARD_THRESHOLD
    };
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  getAppCustomerList
});
