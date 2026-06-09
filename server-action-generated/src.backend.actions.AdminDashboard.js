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

// src/backend/actions/AdminDashboard.ts
var AdminDashboard_exports = {};
__export(AdminDashboard_exports, {
  getAdminDashboardData: () => getAdminDashboardData
});
module.exports = __toCommonJS(AdminDashboard_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
async function getRevenueSum(start, end) {
  const result = await import_prisma.default.sale_order.aggregate({
    _sum: { totalPrice: true },
    where: { status: "DONE", createdAt: { gte: start, lt: end } }
  });
  return result._sum.totalPrice ? result._sum.totalPrice.toNumber() : 0;
}
var roundTo2 = (num) => Math.round(num * 100) / 100;
var getAdminDashboardData = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input = {}) => {
    const range = input.reportRange || "WEEK";
    const now = /* @__PURE__ */ new Date();
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const tomorrowStart = new Date(todayStart.getTime() + 24 * 60 * 60 * 1e3);
    const yesterdayStart = new Date(todayStart.getTime() - 24 * 60 * 60 * 1e3);
    const dayOfWeek = now.getDay();
    const weekStart = new Date(todayStart.getTime() - dayOfWeek * 24 * 60 * 60 * 1e3);
    const nextWeekStart = new Date(weekStart.getTime() + 7 * 24 * 60 * 60 * 1e3);
    const lastWeekStart = new Date(weekStart.getTime() - 7 * 24 * 60 * 60 * 1e3);
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
    const nextMonthStart = new Date(now.getFullYear(), now.getMonth() + 1, 1);
    const lastMonthStart = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const [todayRev, yesterdayRev, weekRev, lastWeekRev, monthRev, lastMonthRev] = await Promise.all([
      getRevenueSum(todayStart, tomorrowStart),
      getRevenueSum(yesterdayStart, todayStart),
      getRevenueSum(weekStart, nextWeekStart),
      getRevenueSum(lastWeekStart, weekStart),
      getRevenueSum(monthStart, nextMonthStart),
      getRevenueSum(lastMonthStart, monthStart)
    ]);
    const todayTrend = yesterdayRev === 0 ? todayRev > 0 ? 100 : 0 : (todayRev - yesterdayRev) / yesterdayRev * 100;
    const weekTrend = lastWeekRev === 0 ? weekRev > 0 ? 100 : 0 : (weekRev - lastWeekRev) / lastWeekRev * 100;
    const monthTrend = lastMonthRev === 0 ? monthRev > 0 ? 100 : 0 : (monthRev - lastMonthRev) / lastMonthRev * 100;
    const revenue = {
      today: roundTo2(todayRev),
      todayTrend: roundTo2(todayTrend),
      week: roundTo2(weekRev),
      weekTrend: roundTo2(weekTrend),
      month: roundTo2(monthRev),
      monthTrend: roundTo2(monthTrend)
    };
    let rangeStart = weekStart;
    let rangeEnd = nextWeekStart;
    if (range === "TODAY") {
      rangeStart = todayStart;
      rangeEnd = tomorrowStart;
    } else if (range === "MONTH") {
      rangeStart = monthStart;
      rangeEnd = nextMonthStart;
    }
    const rangeOrders = await import_prisma.default.sale_order.findMany({
      where: { createdAt: { gte: rangeStart, lt: rangeEnd } },
      select: { status: true, createdAt: true }
    });
    const statusDistribution = {
      todo: 0,
      inProgress: 0,
      done: 0,
      cancelled: 0
    };
    rangeOrders.forEach((o) => {
      if (o.status === "TODO") statusDistribution.todo++;
      else if (o.status === "IN_PROGRESS") statusDistribution.inProgress++;
      else if (o.status === "DONE") statusDistribution.done++;
      else if (o.status === "CANCELLED") statusDistribution.cancelled++;
    });
    const orderVolume = [];
    if (range === "TODAY") {
      const hourlyData = Array.from({ length: 24 }, (_, i) => ({
        label: `${i.toString().padStart(2, "0")}:00`,
        value: 0
      }));
      rangeOrders.forEach((o) => {
        const hour = o.createdAt.getHours();
        hourlyData[hour].value++;
      });
      orderVolume.push(...hourlyData);
    } else if (range === "WEEK") {
      const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
      const dailyData = [];
      for (let i = 0; i < 7; i++) {
        const d = new Date(weekStart.getTime() + i * 24 * 60 * 60 * 1e3);
        dailyData.push({ label: days[d.getDay()], value: 0, dateStr: d.toDateString() });
      }
      rangeOrders.forEach((o) => {
        const orderDateStr = new Date(o.createdAt.getFullYear(), o.createdAt.getMonth(), o.createdAt.getDate()).toDateString();
        const p = dailyData.find((c) => c.dateStr === orderDateStr);
        if (p) p.value++;
      });
      orderVolume.push(...dailyData.map((d) => ({ label: d.label, value: d.value })));
    } else {
      const daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
      const monthlyData = [];
      for (let i = 1; i <= daysInMonth; i++) {
        monthlyData.push({ label: `${now.getMonth() + 1}/${i}`, value: 0, dateNum: i });
      }
      rangeOrders.forEach((o) => {
        const dayOfMonth = o.createdAt.getDate();
        const p = monthlyData.find((c) => c.dateNum === dayOfMonth);
        if (p) p.value++;
      });
      orderVolume.push(...monthlyData.map((d) => ({ label: d.label, value: d.value })));
    }
    const toppingItems = await import_prisma.default.sale_order_item.findMany({
      where: {
        category: "TOPPING",
        order: { status: "DONE", createdAt: { gte: rangeStart, lt: rangeEnd } }
      },
      select: {
        menuItemId: true,
        itemName: true,
        quantity: true
      }
    });
    const toppingMap = {};
    toppingItems.forEach((item) => {
      const id = item.menuItemId || "unknown";
      if (!toppingMap[id]) {
        toppingMap[id] = { name: item.itemName, quantitySold: 0 };
      }
      toppingMap[id].quantitySold += item.quantity;
    });
    const topToppings = Object.entries(toppingMap).map(([id, data]) => ({
      id,
      name: data.name,
      quantitySold: data.quantitySold
    })).sort((a, b) => b.quantitySold - a.quantitySold).slice(0, 5).map((item, index) => ({
      ...item,
      rank: index + 1
    }));
    const lowStockAlertsData = await import_prisma.default.menu_item.findMany({
      where: { stockState: "OUT_OF_STOCK" },
      select: { id: true, name: true, category: true },
      take: 50
    });
    const lowStockAlerts = lowStockAlertsData.map((item) => ({
      id: item.id,
      name: item.name,
      category: item.category
    }));
    return {
      revenue,
      orderVolume,
      statusDistribution,
      topToppings,
      lowStockAlerts
    };
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  getAdminDashboardData
});
