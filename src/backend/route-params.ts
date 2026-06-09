/**
 * route-params.ts
 *
 * 核心目标：统一前端路由参数的解析与跳转，标注参数的数据库来源，防止跨页面传递错误的 ID。
 * 使用指南：
 * 1. 所有页面跳转禁止手动拼接 URL，必须使用对应的 `navigateToXXX` 方法。
 * 2. 页面中获取 URL 参数，请使用 `getParams(searchParams)`，已内置缓存防抖。
 * 3. 依赖 Prisma Schema 推导的参数来源已在 paramsMeta 中明确标注。
 */

import type { AppRouterInstance } from 'next/dist/shared/lib/app-router-context.shared-runtime';

export interface ParamMeta {
  source_table: string;
  source_column: string;
  description: string;
}

function buildUrl(path: string, params: Record<string, string>): string {
  const sp = new URLSearchParams();
  Object.entries(params).forEach(([k, v]) => {
    if (v) sp.set(k, v);
  });
  const query = sp.toString();
  return query ? `${path}?${query}` : path;
}

// ================================================================
// B01 Admin Login — 入参: status
// ================================================================
export const AdminLogin = {
  id: 'B01',
  path: '/adminlogin',
  paramsMeta: {
    status: {
      source_table: 'N/A',
      source_column: 'N/A',
      description: 'Login status or redirection reason (e.g. EXPIRED/UNAUTHORISED)',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { status: string }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        status: sp.get('status') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateToStandard: (router: AppRouterInstance) =>
    router.push(AdminLogin.path),
  navigateToWithStatus: (router: AppRouterInstance, params: { status: string }) =>
    router.push(buildUrl(AdminLogin.path, params)),
};

// ================================================================
// B02 Admin Register — 无入参
// ================================================================
export const AdminRegister = {
  id: 'B02',
  path: '/adminregister',
  paramsMeta: {} as Record<string, ParamMeta>,
  getParams: (_sp: URLSearchParams) => ({}),
  navigateToMain: (router: AppRouterInstance) => router.push(AdminRegister.path)
};

// ================================================================
// B03 Admin Dashboard — 入参: reportRange
// ================================================================
export const AdminDashboard = {
  id: 'B03',
  path: '/admindashboard',
  paramsMeta: {
    reportRange: {
      source_table: 'N/A',
      source_column: 'N/A',
      description: 'Time range for revenue and order data aggregation (TODAY/WEEK/MONTH)',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { reportRange: string }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        reportRange: sp.get('reportRange') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateToDefault: (router: AppRouterInstance) =>
    router.push(AdminDashboard.path),
  navigateToWithReportRange: (router: AppRouterInstance, params: { reportRange: string }) =>
    router.push(buildUrl(AdminDashboard.path, params)),
};

// ================================================================
// B04 Menu & Toppings Management — 入参: category
// ================================================================
export const MenuToppingsManagement = {
  id: 'B04',
  path: '/menutoppingsmanagement',
  paramsMeta: {
    category: {
      source_table: 'menu_item',
      source_column: 'category',
      description: 'Filter items by menu_item_category: BASE/TOPPING',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { category: string }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        category: sp.get('category') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateToDefault: (router: AppRouterInstance) =>
    router.push(MenuToppingsManagement.path),
  navigateToWithCategory: (router: AppRouterInstance, params: { category: string }) =>
    router.push(buildUrl(MenuToppingsManagement.path, params)),
};

// ================================================================
// B05 Customer Management — 入参: customerName, customerPhone, paymentPreference
// ================================================================
export const CustomerManagement = {
  id: 'B05',
  path: '/customermanagement',
  paramsMeta: {
    customerName: {
      source_table: 'customer',
      source_column: 'name',
      description: 'Filter by customer name',
    },
    customerPhone: {
      source_table: 'customer',
      source_column: 'phone',
      description: 'Filter by customer phone number',
    },
    paymentPreference: {
      source_table: 'customer',
      source_column: 'paymentPreference',
      description: 'Filter by preferred payment method (CASH/CREDIT_CARD/ZELLE)',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { customerName: string; customerPhone: string; paymentPreference: string }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        customerName: sp.get('customerName') || '',
        customerPhone: sp.get('customerPhone') || '',
        paymentPreference: sp.get('paymentPreference') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateToDefault: (router: AppRouterInstance) =>
    router.push(CustomerManagement.path),
  navigateToWithName: (router: AppRouterInstance, params: { customerName: string }) =>
    router.push(buildUrl(CustomerManagement.path, params)),
  navigateToWithPhone: (router: AppRouterInstance, params: { customerPhone: string }) =>
    router.push(buildUrl(CustomerManagement.path, params)),
  navigateToWithPaymentPreference: (router: AppRouterInstance, params: { paymentPreference: string }) =>
    router.push(buildUrl(CustomerManagement.path, params)),
};

// ================================================================
// B06 Order Management — 入参: status, customerId, paymentMethod, startDate, endDate
// ================================================================
export const OrderManagement = {
  id: 'B06',
  path: '/ordermanagement',
  paramsMeta: {
    status: {
      source_table: 'sale_order',
      source_column: 'status',
      description: 'order_status: TODO/IN_PROGRESS/DONE/CANCELLED',
    },
    customerId: {
      source_table: 'customer',
      source_column: 'id',
      description: '来自主键 customer.id，用于过滤特定客户的订单',
    },
    paymentMethod: {
      source_table: 'sale_order',
      source_column: 'paymentMethod',
      description: 'payment_method: CASH/CREDIT_CARD/ZELLE',
    },
    startDate: {
      source_table: 'sale_order',
      source_column: 'createdAt',
      description: 'Start date for filtering orders by creation time',
    },
    endDate: {
      source_table: 'sale_order',
      source_column: 'createdAt',
      description: 'End date for filtering orders by creation time',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { status: string; customerId: string; paymentMethod: string; startDate: string; endDate: string }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        status: sp.get('status') || '',
        customerId: sp.get('customerId') || '',
        paymentMethod: sp.get('paymentMethod') || '',
        startDate: sp.get('startDate') || '',
        endDate: sp.get('endDate') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateToDefault: (router: AppRouterInstance) =>
    router.push(OrderManagement.path),
  navigateToWithStatus: (router: AppRouterInstance, params: { status: string }) =>
    router.push(buildUrl(OrderManagement.path, params)),
  navigateToWithCustomer: (router: AppRouterInstance, params: { customerId: string }) =>
    router.push(buildUrl(OrderManagement.path, params)),
  navigateToWithDateRange: (router: AppRouterInstance, params: { startDate: string; endDate: string }) =>
    router.push(buildUrl(OrderManagement.path, params)),
};

// ================================================================
// B07 Loyalty Programme Management — 入参: programmeId, customerId
// ================================================================
export const LoyaltyProgrammeManagement = {
  id: 'B07',
  path: '/loyaltyprogrammemanagement',
  paramsMeta: {
    programmeId: {
      source_table: 'loyalty_programme',
      source_column: 'id',
      description: '来自主键 loyalty_programme.id，特定忠诚度配置规则',
    },
    customerId: {
      source_table: 'customer',
      source_column: 'id',
      description: '来自主键 customer.id，用于特定客户积分详情与调整',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { programmeId: string; customerId: string }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        programmeId: sp.get('programmeId') || '',
        customerId: sp.get('customerId') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateToDefault: (router: AppRouterInstance) =>
    router.push(LoyaltyProgrammeManagement.path),
  navigateToWithProgrammeId: (router: AppRouterInstance, params: { programmeId: string }) =>
    router.push(buildUrl(LoyaltyProgrammeManagement.path, params)),
  navigateToWithCustomerId: (router: AppRouterInstance, params: { customerId: string }) =>
    router.push(buildUrl(LoyaltyProgrammeManagement.path, params)),
};

// ================================================================
// B08 Project Initialization — 无入参
// ================================================================
export const ProjectInitialization = {
  id: 'B08',
  path: '/projectinitialization',
  paramsMeta: {} as Record<string, ParamMeta>,
  getParams: (_sp: URLSearchParams) => ({}),
  navigateToReference: (router: AppRouterInstance) => router.push(ProjectInitialization.path)
};

// ================================================================
// end
// ================================================================

export const BackendRoutes = {
  AdminLogin,
  AdminRegister,
  AdminDashboard,
  MenuToppingsManagement,
  CustomerManagement,
  OrderManagement,
  LoyaltyProgrammeManagement,
  ProjectInitialization,
};

export const NAVIGATION_MAP: Record<string, string[]> = {
  B01: ['B03'],
  B02: ['B01'],
  B03: ['B04', 'B05', 'B06', 'B07', 'B08'],
  B04: ['B03'],
  B05: ['B03'],
  B06: ['B03'],
  B07: ['B03'],
  B08: ['B03']
};

export const PAGE_ID_MAP: Record<string, string> = {
  B01: 'AdminLogin',
  B02: 'AdminRegister',
  B03: 'AdminDashboard',
  B04: 'MenuToppingsManagement',
  B05: 'CustomerManagement',
  B06: 'OrderManagement',
  B07: 'LoyaltyProgrammeManagement',
  B08: 'ProjectInitialization'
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
  let pageId = pageIdOrName
  let currentName = PAGE_ID_MAP[pageId]

  if (!currentName) {
    // 按名称查找（大小写不敏感）
    const lowerInput = pageIdOrName.toLowerCase()
    const entry = Object.entries(PAGE_ID_MAP).find(
      ([, name]) => name.toLowerCase() === lowerInput
    )
    if (entry) {
      pageId = entry[0]
      currentName = entry[1]
    }
  }

  if (!currentName) return `// 错误：未找到页面 ${pageIdOrName}`

  const targetIds = NAVIGATION_MAP[pageId] || []
  const targetNames = targetIds.map((id) => PAGE_ID_MAP[id]).filter(Boolean)

  // 按 "// ====" 分隔符切分文件为代码块
  const lines = fileContent.split('\n')
  const blocks: Record<string, string> = {}
  let currentBlock: string[] = []
  let currentBlockName = ''

  for (const line of lines) {
    if (line.startsWith('// ====')) {
      if (currentBlockName && currentBlock.length > 0) {
        blocks[currentBlockName] = currentBlock.join('\n').trim()
      }
      currentBlock = [line]
      currentBlockName = ''
      continue
    }
    const exportMatch = line.match(/^export const (\w+)\s*=/)
    if (exportMatch && !currentBlockName) {
      currentBlockName = exportMatch[1]
    }
    currentBlock.push(line)
  }
  if (currentBlockName && currentBlock.length > 0) {
    blocks[currentBlockName] = currentBlock.join('\n').trim()
  }

  function getBlock(name: string): string {
    return blocks[name] || `// 未找到 ${name} 的定义`
  }

  const parts: string[] = []
  parts.push('// ★★★ 当前页面 ★★★')
  parts.push(getBlock(currentName))
  if (targetNames.length > 0) {
    parts.push('// ★★★ 跳转目标页面（当前页面会 navigateTo 以下页面）★★★')
    for (const name of targetNames) {
      parts.push(getBlock(name))
    }
  }
  return parts.join('\n\n')
}
