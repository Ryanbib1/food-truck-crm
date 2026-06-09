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

// src/app/actions/AppStaffRegister.ts
var AppStaffRegister_exports = {};
__export(AppStaffRegister_exports, {
  registerStaffAccount: () => registerStaffAccount
});
module.exports = __toCommonJS(AppStaffRegister_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var registerStaffAccount = (0, import_action_utils.withResult)(
  async (input) => {
    if (!input.account_user_displayName?.trim() || !input.account_user_account?.trim() || !input.account_user_email?.trim() || !input.account_user_password) {
      throw new Error("Please complete all required fields.");
    }
    const normalizedEmail = input.account_user_email.trim().toLowerCase();
    const normalizedAccount = input.account_user_account.trim();
    const displayName = input.account_user_displayName.trim();
    const existingAccount = await import_prisma.default.account_user.findUnique({
      where: { account: normalizedAccount },
      select: { id: true }
    });
    if (existingAccount) {
      throw new Error("This username is already taken. Please choose another.");
    }
    const existingEmail = await import_prisma.default.account_user.findUnique({
      where: { email: normalizedEmail },
      select: { id: true }
    });
    if (existingEmail) {
      throw new Error("This email address is already registered.");
    }
    const hashedPassword = (0, import_action_utils.hashPassword)(input.account_user_password);
    const newUser = await import_prisma.default.account_user.create({
      data: {
        displayName,
        account: normalizedAccount,
        email: normalizedEmail,
        password: hashedPassword,
        role: "STAFF",
        // Domain rule: Only STAFF accounts can be created here
        isActive: true
        // Domain rule: New accounts default to active
      },
      select: {
        id: true,
        account: true,
        email: true
      }
    });
    return {
      user: {
        account_user_id: newUser.id,
        account_user_account: newUser.account,
        account_user_email: newUser.email
      }
    };
  }
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  registerStaffAccount
});
