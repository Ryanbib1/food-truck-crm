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

// src/backend/actions/MenuToppingsManagement.ts
var MenuToppingsManagement_exports = {};
__export(MenuToppingsManagement_exports, {
  createMenuItem: () => createMenuItem,
  deleteMenuItem: () => deleteMenuItem,
  getMenuItems: () => getMenuItems,
  updateMenuItem: () => updateMenuItem
});
module.exports = __toCommonJS(MenuToppingsManagement_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var getMenuItems = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    const { category, searchQuery, page = 1, pageSize = 20 } = input;
    const skip = (page - 1) * pageSize;
    const take = pageSize;
    const whereClause = {};
    if (category) {
      whereClause.category = category.toUpperCase();
    }
    if (searchQuery && searchQuery.trim() !== "") {
      whereClause.name = {
        contains: searchQuery.trim()
      };
    }
    const [totalCount, rawItems] = await Promise.all([
      import_prisma.default.menu_item.count({ where: whereClause }),
      import_prisma.default.menu_item.findMany({
        where: whereClause,
        skip,
        take,
        orderBy: { name: "asc" },
        include: {
          _count: {
            select: { orderItems: true }
          }
        }
      })
    ]);
    const items = rawItems.map((item) => ({
      id: item.id,
      name: item.name,
      category: item.category,
      price: item.price.toNumber(),
      stockState: item.stockState,
      isPremiumReward: item.isPremiumReward,
      usageCount: item._count.orderItems
    }));
    return {
      items,
      totalCount
    };
  })
);
var createMenuItem = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    const { name, category, price, stockState, isPremiumReward } = input;
    if (price < 0) {
      throw new Error("Price cannot be negative.");
    }
    const existingItem = await import_prisma.default.menu_item.findUnique({
      where: { name: name.trim() }
    });
    if (existingItem) {
      throw new Error("A menu item with this name already exists.");
    }
    const newItem = await import_prisma.default.menu_item.create({
      data: {
        name: name.trim(),
        category: category.toUpperCase(),
        // Cast to any to bypass Prisma strict enum checking if needed, though safe here
        price,
        stockState: stockState.toUpperCase(),
        isPremiumReward
      }
    });
    return { id: newItem.id };
  })
);
var updateMenuItem = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    const { id, name, category, price, stockState, isPremiumReward } = input;
    if (price < 0) {
      throw new Error("Price cannot be negative.");
    }
    const targetItem = await import_prisma.default.menu_item.findUnique({
      where: { id }
    });
    if (!targetItem) {
      throw new Error("Menu item not found.");
    }
    if (targetItem.name !== name.trim()) {
      const duplicateNameItem = await import_prisma.default.menu_item.findUnique({
        where: { name: name.trim() }
      });
      if (duplicateNameItem) {
        throw new Error("A menu item with this name already exists.");
      }
    }
    await import_prisma.default.menu_item.update({
      where: { id },
      data: {
        name: name.trim(),
        category: category.toUpperCase(),
        price,
        stockState: stockState.toUpperCase(),
        isPremiumReward
      }
    });
    return { success: true };
  })
);
var deleteMenuItem = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    const { id } = input;
    const item = await import_prisma.default.menu_item.findUnique({
      where: { id }
    });
    if (!item) {
      throw new Error("Menu item not found.");
    }
    const usageCount = await import_prisma.default.sale_order_item.count({
      where: { menuItemId: id }
    });
    if (usageCount > 0) {
      throw new Error("Cannot delete item with historical orders. Please set to Out of Stock instead.");
    }
    await import_prisma.default.menu_item.delete({
      where: { id }
    });
    return { success: true };
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  createMenuItem,
  deleteMenuItem,
  getMenuItems,
  updateMenuItem
});
