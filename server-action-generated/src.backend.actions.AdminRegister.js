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

// src/backend/actions/AdminRegister.ts
var AdminRegister_exports = {};
__export(AdminRegister_exports, {
  registerAdmin: () => registerAdmin
});
module.exports = __toCommonJS(AdminRegister_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var registerAdmin = (0, import_action_utils.withResult)(
  async (input) => {
    const normalizedEmail = input.email.toLowerCase();
    const normalizedPhone = input.phone ? input.phone.replace(/\D/g, "") : null;
    const existingUser = await import_prisma.default.account_user.findFirst({
      where: {
        OR: [
          { account: input.account },
          { email: normalizedEmail }
        ]
      }
    });
    if (existingUser) {
      if (existingUser.account === input.account) {
        throw new Error("This account username is already in use. Please choose another.");
      }
      if (existingUser.email === normalizedEmail) {
        throw new Error("This email address is already registered. Please use a different one or log in.");
      }
      throw new Error("Account or email is already in use.");
    }
    const newUser = await import_prisma.default.account_user.create({
      data: {
        account: input.account,
        displayName: input.displayName,
        email: normalizedEmail,
        phone: normalizedPhone,
        password: (0, import_action_utils.hashPassword)(input.password),
        role: "ADMIN",
        // Strictly enforced as ADMIN for this registration point
        isActive: true
        // New accounts are active by default
      }
    });
    return {
      success: true,
      accountId: newUser.id
    };
  }
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  registerAdmin
});
