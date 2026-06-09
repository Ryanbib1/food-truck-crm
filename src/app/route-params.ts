/**
 * 路由参数与跳转中心化管理工具 (route-params.ts)
 * 
 * 核心目标：
 * 1. 统一管理所有页面的 URL 参数解析、构造与跳转
 * 2. 映射 URL 参数到对应 Prisma 模型和主键字段，防止跨页面 ID 传递错误
 * 3. 维护页面间的跳转关系与类型安全
 */

import type { AppRouterInstance } from 'next/dist/shared/lib/app-router-context.shared-runtime';

export interface ParamMeta {
  source_table: string;
  source_column: string;
  description: string;
}

export function buildUrl(path: string, params: Record<string, string>): string {
  const sp = new URLSearchParams();
  Object.entries(params).forEach(([k, v]) => {
    if (v) sp.set(k, v);
  });
  const query = sp.toString();
  return query ? `${path}?${query}` : path;
}

// ================================================================
// A01 AppStaffLogin — 入参: account
// ================================================================
export const AppStaffLogin = {
  id: 'A01',
  path: '/appstafflogin',
  paramsMeta: {
    account: {
      source_table: 'account_user',
      source_column: 'account',
      description: '员工账号唯一标识符，预填登录表单时使用',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { account: string }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        account: sp.get('account') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateToDefault: (router: AppRouterInstance) =>
    router.push(AppStaffLogin.path),
  navigateWithAccount: (router: AppRouterInstance, params: { account: string }) =>
    router.push(buildUrl(AppStaffLogin.path, params)),
};

// ================================================================
// A02 AppStaffRegister — 无入参
// ================================================================
export const AppStaffRegister = {
  id: 'A02',
  path: '/appstaffregister',
  paramsMeta: {} as Record<string, ParamMeta>,
  getParams: (_sp: URLSearchParams) => ({}),
  navigateTo: (router: AppRouterInstance) => router.push(AppStaffRegister.path),
};

// ================================================================
// A03 AppTruckDashboard — 无入参
// ================================================================
export const AppTruckDashboard = {
  id: 'A03',
  path: '/apptruckdashboard',
  paramsMeta: {} as Record<string, ParamMeta>,
  getParams: (_sp: URLSearchParams) => ({}),
  navigateTo: (router: AppRouterInstance) => router.push(AppTruckDashboard.path),
};

// ================================================================
// A04 AppNewOrder — 入参: customerId, reorderFromOrderId
// ================================================================
export const AppNewOrder = {
  id: 'A04',
  path: '/appneworder',
  paramsMeta: {
    customerId: {
      source_table: 'customer',
      source_column: 'id',
      description: '客户表主键 ID，用于在新建订单时预选特定客户',
    },
    reorderFromOrderId: {
      source_table: 'sale_order',
      source_column: 'id',
      description: '历史销售订单主键 ID，用于一键克隆过往订单菜品组合与客户信息',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { customerId: string; reorderFromOrderId: string }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        customerId: sp.get('customerId') || '',
        reorderFromOrderId: sp.get('reorderFromOrderId') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateToBlankOrder: (router: AppRouterInstance) =>
    router.push(AppNewOrder.path),
  navigateWithCustomer: (router: AppRouterInstance, params: { customerId: string }) =>
    router.push(buildUrl(AppNewOrder.path, params)),
  navigateForReorder: (router: AppRouterInstance, params: { reorderFromOrderId: string }) =>
    router.push(buildUrl(AppNewOrder.path, params)),
};

// ================================================================
// A05 AppCustomerList — 入参: searchQuery, paymentPreference, loyaltyStatus
// ================================================================
export const AppCustomerList = {
  id: 'A05',
  path: '/appcustomerlist',
  paramsMeta: {
    searchQuery: {
      source_table: '-',
      source_column: '-',
      description: 'UI状态参数：按客户姓名或手机号进行模糊搜索',
    },
    paymentPreference: {
      source_table: 'customer',
      source_column: 'paymentPreference',
      description: '按客户偏好的支付方式进行筛选 (CASH/CREDIT_CARD/ZELLE)',
    },
    loyaltyStatus: {
      source_table: '-',
      source_column: '-',
      description: 'UI状态参数：按忠诚度积分规则计算的是否可兑换奖励 (REDEEMABLE/NOT_REDEEMABLE) 进行筛选',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { searchQuery: string; paymentPreference: string; loyaltyStatus: string }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        searchQuery: sp.get('searchQuery') || '',
        paymentPreference: sp.get('paymentPreference') || '',
        loyaltyStatus: sp.get('loyaltyStatus') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateToDefaultList: (router: AppRouterInstance) =>
    router.push(AppCustomerList.path),
  navigateWithSearch: (router: AppRouterInstance, params: { searchQuery: string }) =>
    router.push(buildUrl(AppCustomerList.path, params)),
  navigateWithPaymentPreference: (router: AppRouterInstance, params: { paymentPreference: string }) =>
    router.push(buildUrl(AppCustomerList.path, params)),
};

// ================================================================
// A06 AppCustomerDetail — 入参: customerId
// ================================================================
export const AppCustomerDetail = {
  id: 'A06',
  path: '/appcustomerdetail',
  paramsMeta: {
    customerId: {
      source_table: 'customer',
      source_column: 'id',
      description: '客户表主键 ID，用于查询客户完整档案、忠诚度进度及历史订单',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { customerId: string }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        customerId: sp.get('customerId') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateToDetail: (router: AppRouterInstance, params: { customerId: string }) =>
    router.push(buildUrl(AppCustomerDetail.path, params)),
  navigateToFallback: (router: AppRouterInstance) =>
    router.push(AppCustomerDetail.path),
};

// ================================================================
// A07 AppOrderDetail — 入参: orderId
// ================================================================
export const AppOrderDetail = {
  id: 'A07',
  path: '/apporderdetail',
  paramsMeta: {
    orderId: {
      source_table: 'sale_order',
      source_column: 'id',
      description: '销售订单表主键 ID，用于展示订单完整明细和进行状态管理',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { orderId: string }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        orderId: sp.get('orderId') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateToDetail: (router: AppRouterInstance, params: { orderId: string }) =>
    router.push(buildUrl(AppOrderDetail.path, params)),
  navigateToFallback: (router: AppRouterInstance) =>
    router.push(AppOrderDetail.path),
};


// ================================================================
// A08 Active Queue Page — 无入参
// ================================================================
export const AppActiveQueue = {
  id: 'A08',
  path: '/appactivequeue',
  paramsMeta: {} as Record<string, ParamMeta>,
  getParams: (_sp: URLSearchParams) => ({}),
  navigateTo: (router: AppRouterInstance) => router.push(AppActiveQueue.path),
};

// ================================================================


// ================================================================
// A09 Feedback Inbox Page — 无入参
// ================================================================
export const AppFeedbackInbox = {
  id: 'A09',
  path: '/appfeedbackinbox',
  paramsMeta: {} as Record<string, ParamMeta>,
  getParams: (_sp: URLSearchParams) => ({}),
  navigateTo: (router: AppRouterInstance) => router.push(AppFeedbackInbox.path),
};

// ================================================================


// ================================================================
// A10 Menu Manager Page — 无入参
// ================================================================
export const AppMenuManager = {
  id: 'A10',
  path: '/appmenumanager',
  paramsMeta: {} as Record<string, ParamMeta>,
  getParams: (_sp: URLSearchParams) => ({}),
  navigateTo: (router: AppRouterInstance) => router.push(AppMenuManager.path),
};

// ================================================================


// ================================================================
// A11 Inventory Prep Page — 无入参
// ================================================================
export const AppInventoryPrep = {
  id: 'A11',
  path: '/appinventoryprep',
  paramsMeta: {} as Record<string, ParamMeta>,
  getParams: (_sp: URLSearchParams) => ({}),
  navigateTo: (router: AppRouterInstance) => router.push(AppInventoryPrep.path),
};

// ================================================================


// ================================================================
// A12 Location Shifts Page — 无入参
// ================================================================
export const AppLocationShifts = {
  id: 'A12',
  path: '/applocationshifts',
  paramsMeta: {} as Record<string, ParamMeta>,
  getParams: (_sp: URLSearchParams) => ({}),
  navigateTo: (router: AppRouterInstance) => router.push(AppLocationShifts.path),
};

// ================================================================


// ================================================================
// A13 Revenue ETL Page — 无入参
// ================================================================
export const AppRevenueEtl = {
  id: 'A13',
  path: '/apprevenueetl',
  paramsMeta: {} as Record<string, ParamMeta>,
  getParams: (_sp: URLSearchParams) => ({}),
  navigateTo: (router: AppRouterInstance) => router.push(AppRevenueEtl.path),
};

// ================================================================

// ================================================================
// end
// ================================================================

export const AppRoutes = [
  AppStaffLogin,
  AppStaffRegister,
  AppTruckDashboard,
  AppNewOrder,
  AppCustomerList,
  AppCustomerDetail,
  AppOrderDetail,
  AppActiveQueue,
  AppFeedbackInbox,
  AppMenuManager,
  AppInventoryPrep,
  AppLocationShifts,
  AppRevenueEtl,
];

// 提供统一命名的导出别名
export const FrontendRoutes = AppRoutes;
export const BackendRoutes = AppRoutes;

export const NAVIGATION_MAP: Record<string, string[]> = {
  A01: ['A03', 'A02'],
  A02: ['A01'],
  A03: ['A04', 'A07', 'A05', 'A08', 'A10', 'A11', 'A12', 'A13'],
  A04: ['A07'],
  A05: ['A06', 'A09'],
  A06: ['A04', 'A07', 'A05'], // A05 为参数不符等无有效状态时的Fallback回退
  A07: ['A03'],
  'A08': ['A03'], // AppActiveQueue,
  'A09': ['A05'], // AppFeedbackInbox,
  'A10': ['A03'], // AppMenuManager,
  'A11': ['A03'], // AppInventoryPrep,
  'A12': ['A03'], // AppLocationShifts,
  'A13': ['A03'], // AppRevenueEtl
};

export const PAGE_ID_MAP: Record<string, string> = {
  A01: 'AppStaffLogin',
  A02: 'AppStaffRegister',
  A03: 'AppTruckDashboard',
  A04: 'AppNewOrder',
  A05: 'AppCustomerList',
  A06: 'AppCustomerDetail',
  A07: 'AppOrderDetail',
  'A08': 'AppActiveQueue',
  'A09': 'AppFeedbackInbox',
  'A10': 'AppMenuManager',
  'A11': 'AppInventoryPrep',
  'A12': 'AppLocationShifts',
  'A13': 'AppRevenueEtl',
};

/**
 * 传入页面 ID 或名称，从 route-params.ts 源文件中提取：
 *   1. 当前页面的 export const 代码块
 *   2. 当前页面所有跳转目标的 export const 代码块
 *
 * 返回的字符串可直接作为下游 AI prompt 的入参。
 * 支持 ID（F10）或名称（PaperCompose / papercompose），大小写不敏感。
 *
 * @example
 *   const text = getRouteContextText('F10', fileContent)
 *   const text = getRouteContextText('papercompose', fileContent)
 *   // 返回：PaperCompose + PaperList
 */
export function getRouteContextText(
  pageIdOrName: string,
  fileContent: string
): string {
  // 支持 ID（F10）或名称（PaperCompose），大小写不敏感
  let pageId = pageIdOrName;
  let currentName = PAGE_ID_MAP[pageId];

  if (!currentName) {
    // 按名称查找（大小写不敏感）
    const lowerInput = pageIdOrName.toLowerCase();
    const entry = Object.entries(PAGE_ID_MAP).find(
      ([, name]) => name.toLowerCase() === lowerInput
    );
    if (entry) {
      pageId = entry[0];
      currentName = entry[1];
    }
  }

  if (!currentName) return `// 错误：未找到页面 ${pageIdOrName}`;

  const targetIds = NAVIGATION_MAP[pageId] || [];
  const targetNames = targetIds.map((id) => PAGE_ID_MAP[id]).filter(Boolean);

  // 按 "// ====" 分隔符切分文件为代码块
  const lines = fileContent.split('\n');
  const blocks: Record<string, string> = {};
  let currentBlock: string[] = [];
  let currentBlockName = '';

  for (const line of lines) {
    if (line.startsWith('// ====')) {
      if (currentBlockName && currentBlock.length > 0) {
        blocks[currentBlockName] = currentBlock.join('\n').trim();
      }
      currentBlock = [line];
      currentBlockName = '';
      continue;
    }
    const exportMatch = line.match(/^export const (\w+)\s*=/);
    if (exportMatch && !currentBlockName) {
      currentBlockName = exportMatch[1];
    }
    currentBlock.push(line);
  }
  if (currentBlockName && currentBlock.length > 0) {
    blocks[currentBlockName] = currentBlock.join('\n').trim();
  }

  function getBlock(name: string): string {
    return blocks[name] || `// 未找到 ${name} 的定义`;
  }

  const parts: string[] = [];
  parts.push('// ★★★ 当前页面 ★★★');
  parts.push(getBlock(currentName));
  if (targetNames.length > 0) {
    parts.push('// ★★★ 跳转目标页面（当前页面会 navigateTo 以下页面）★★★');
    for (const name of targetNames) {
      parts.push(getBlock(name));
    }
  }
  return parts.join('\n\n');
}
