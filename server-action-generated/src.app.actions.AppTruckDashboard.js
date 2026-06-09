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

// src/app/actions/AppTruckDashboard.ts
var AppTruckDashboard_exports = {};
__export(AppTruckDashboard_exports, {
  getDashboardStats: () => getDashboardStats,
  getLiveOrders: () => getLiveOrders
});
module.exports = __toCommonJS(AppTruckDashboard_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
function getLosAngelesTodayRange() {
  const now = /* @__PURE__ */ new Date();
  const laTimeStr = now.toLocaleString("en-US", { timeZone: "America/Los_Angeles" });
  const laDate = new Date(laTimeStr);
  const diff = now.getTime() - laDate.getTime();
  const startLocal = new Date(laDate.getFullYear(), laDate.getMonth(), laDate.getDate(), 0, 0, 0, 0);
  const endLocal = new Date(laDate.getFullYear(), laDate.getMonth(), laDate.getDate(), 23, 59, 59, 999);
  return {
    start: new Date(startLocal.getTime() + diff),
    end: new Date(endLocal.getTime() + diff)
  };
}
var getDashboardStats = (0, import_action_utils.requireRole)([import_action_utils.UserRole.STAFF])(
  (0, import_action_utils.withResult)(async (_input) => {
    const laToday = getLosAngelesTodayRange();
    const outOfStockRecords = await import_prisma.default.menu_item.findMany({
      where: { stockState: "OUT_OF_STOCK" },
      select: { id: true, name: true },
      orderBy: { name: "asc" }
    });
    const outOfStockItems = outOfStockRecords.map((item) => ({
      item_id: item.id,
      item_name: item.name
    }));
    const doneOrders = await import_prisma.default.sale_order.findMany({
      where: {
        status: "DONE",
        completedAt: {
          gte: laToday.start,
          lte: laToday.end
        }
      },
      select: {
        totalPrice: true
      }
    });
    const ordersCount = doneOrders.length;
    const totalRevenue = doneOrders.reduce((sum, order) => sum + order.totalPrice.toNumber(), 0);
    const averageTicket = ordersCount > 0 ? totalRevenue / ordersCount : 0;
    const topToppingRecords = await import_prisma.default.sale_order_item.groupBy({
      by: ["itemName"],
      _sum: {
        quantity: true
      },
      where: {
        category: "TOPPING",
        order: {
          status: "DONE",
          completedAt: {
            gte: laToday.start,
            lte: laToday.end
          }
        }
      },
      orderBy: {
        _sum: {
          quantity: "desc"
        }
      },
      take: 1
    });
    const topTopping = topToppingRecords.length > 0 ? topToppingRecords[0].itemName : null;
    return {
      stats: {
        total_revenue: Number(totalRevenue.toFixed(2)),
        orders_count: ordersCount,
        average_ticket: Number(averageTicket.toFixed(2)),
        top_topping: topTopping,
        out_of_stock_items: outOfStockItems
      }
    };
  })
);
var getLiveOrders = (0, import_action_utils.requireRole)([import_action_utils.UserRole.STAFF])(
  (0, import_action_utils.withResult)(async (_input) => {
    const laToday = getLosAngelesTodayRange();
    const orders = await import_prisma.default.sale_order.findMany({
      where: {
        status: { in: ["TODO", "IN_PROGRESS", "DONE"] },
        createdAt: {
          gte: laToday.start,
          lte: laToday.end
        }
      },
      select: {
        id: true,
        orderNumber: true,
        status: true,
        paymentMethod: true,
        totalPrice: true,
        createdAt: true,
        customerId: true,
        customer: {
          select: {
            name: true
          }
        },
        customerSnapshot: true
      },
      orderBy: {
        createdAt: "asc"
      }
    });
    const list = orders.map((order) => {
      let customerName = null;
      if (order.customer?.name) {
        customerName = order.customer.name;
      } else if (order.customerSnapshot) {
        const snapshot = order.customerSnapshot;
        if (snapshot?.name) {
          customerName = snapshot.name;
        }
      }
      return {
        order_id: order.id,
        order_number: order.orderNumber,
        customer_id: order.customerId,
        customer_name: customerName,
        status: order.status,
        payment_method: order.paymentMethod,
        total_price: order.totalPrice.toNumber(),
        created_at: order.createdAt.toISOString()
      };
    });
    return { list };
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  getDashboardStats,
  getLiveOrders
});
