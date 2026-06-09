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

// src/app/actions/AppActiveQueue.ts
var AppActiveQueue_exports = {};
__export(AppActiveQueue_exports, {
  getQueueContext: () => getQueueContext
});
module.exports = __toCommonJS(AppActiveQueue_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var getQueueContext = (0, import_action_utils.requireRole)([import_action_utils.UserRole.STAFF])(
  (0, import_action_utils.withResult)(async () => {
    const activeStaffCount = await import_prisma.default.account_user.count({
      where: {
        role: "STAFF",
        isActive: true
      }
    });
    const hour = (/* @__PURE__ */ new Date()).getHours();
    let shiftName = "Day Shift";
    if (hour < 11) {
      shiftName = "Morning Prep";
    } else if (hour >= 11 && hour < 15) {
      shiftName = "Lunch Rush";
    } else if (hour >= 15 && hour < 18) {
      shiftName = "Afternoon Lull";
    } else {
      shiftName = "Dinner Rush";
    }
    return {
      context: {
        active_staff_count: activeStaffCount > 0 ? activeStaffCount : 1,
        // Fallback to 1 to avoid "0 Staff" logically for an active user
        shift_name: shiftName,
        queue_status: "Warming Up"
        // Explicitly requested by page design: "Status Pill: Warming Up"
      }
    };
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  getQueueContext
});
