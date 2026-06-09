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

// src/app/actions/AppStaffLogin.ts
var AppStaffLogin_exports = {};
__export(AppStaffLogin_exports, {
  submitStaffLogin: () => submitStaffLogin
});
module.exports = __toCommonJS(AppStaffLogin_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var submitStaffLogin = (0, import_action_utils.withResult)(
  async (input) => {
    if (input.login_role !== "STAFF") {
      throw new Error("Unauthorised role selection. Only STAFF access is permitted on the POS terminal.");
    }
    if (!input.login_account || !input.login_password) {
      throw new Error("Please enter both account and password.");
    }
    const hashedPassword = (0, import_action_utils.hashPassword)(input.login_password);
    const normalizedAccountInput = input.login_account.trim();
    const lowercaseAccountInput = normalizedAccountInput.toLowerCase();
    const user = await import_prisma.default.account_user.findFirst({
      where: {
        OR: [
          { account: normalizedAccountInput },
          { email: lowercaseAccountInput }
        ]
      }
    });
    if (!user || user.password !== hashedPassword) {
      throw new Error("Invalid account or password. Please try again.");
    }
    if (user.role !== "STAFF") {
      throw new Error("Unauthorised access. This portal is strictly for staff members.");
    }
    if (!user.isActive) {
      throw new Error("This account has been deactivated. Please contact an administrator.");
    }
    const token = await (0, import_action_utils.signToken)(user.id, user.role);
    return {
      session: {
        token,
        user_id: user.id,
        user_name: user.displayName,
        user_role: user.role
      }
    };
  }
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  submitStaffLogin
});
