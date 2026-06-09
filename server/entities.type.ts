export type user_role = 'STAFF' | 'ADMIN';

export type payment_method = 'CASH' | 'CREDIT_CARD' | 'ZELLE';

export type order_status = 'TODO' | 'IN_PROGRESS' | 'DONE' | 'CANCELLED';

export type menu_item_category = 'BASE' | 'TOPPING';

export type stock_state = 'IN_STOCK' | 'OUT_OF_STOCK';

export type account_user_uniqueKey = {
  id: string; // Unique Key
};

export type account_user_without_PKs = {
  account: string;
  password: string;
  email: string;
  role: user_role;
  displayName: string;
  phone?: string | null;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
};

export type account_user = account_user_uniqueKey & account_user_without_PKs;



export type customer_uniqueKey = {
  id: string; // Unique Key
};

export type customer_without_PKs = {
  name: string;
  phone: string;
  email?: string | null;
  dietaryNotesText?: string | null;
  dietaryTags?: any | null; // 饮食标签数组，格式: ["DAIRY_FREE","CLEAN_INGREDIENTS_ONLY","EXTRA_BUTTER"]
  paymentPreference?: payment_method | null;
  loyaltyPoints: number; // 忠诚度积分（X点）
  visitCount: number; // 到店次数（X次）
  lastVisitAt?: Date | null;
  createdAt: Date;
  updatedAt: Date;
};

export type customer = customer_uniqueKey & customer_without_PKs;



export type sale_order_uniqueKey = {
  id: string; // Unique Key
};

export type sale_order_without_PKs = {
  orderNumber: string;
  customerId?: string | null; // Foreign Key to customer.id
  createdById: string; // Foreign Key to account_user.id
  status: order_status;
  paymentMethod: payment_method;
  subtotalPrice: number; // 订单小计（X元）
  rewardDiscountPrice: number; // 奖励抵扣金额（X元）
  totalPrice: number; // 订单总价（X元）
  rewardApplied: boolean;
  loyaltyPointsEarned: number; // 本单获得积分（X点）
  loyaltyPointsRedeemed: number; // 本单消耗积分（X点）
  buildTitle: string;
  customerSnapshot?: any | null; // 下单时客户快照，格式: {"name":"客户名","phone":"","dietaryNotesText":"","dietaryTags":["DAIRY_FREE"],"paymentPreference":"CASH","loyaltyPointsBefore":12}
  pricingSnapshot: any; // 价格快照，格式: {"base":{"id":"","name":"","unitPrice":6.50},"toppings":[{"id":"","name":"","unitPrice":1.20}],"subtotalPrice":8.90,"rewardDiscountPrice":1.20,"totalPrice":7.70}
  createdAt: Date;
  updatedAt: Date;
  completedAt?: Date | null;
  cancelledAt?: Date | null;
};

export type sale_order = sale_order_uniqueKey & sale_order_without_PKs;



export type sale_order_item_uniqueKey = {
  id: string; // Unique Key
};

export type sale_order_item_without_PKs = {
  orderId: string; // Foreign Key to sale_order.id
  menuItemId?: string | null; // Foreign Key to menu_item.id
  category: menu_item_category;
  itemName: string;
  unitPrice: number; // 下单时单价（X元）
  quantity: number; // 数量（X个）
  lineTotalPrice: number; // 行总价（X元）
  isRewardFree: boolean;
  sortOrder: number; // 排序序号
  snapshot?: any | null; // 菜品快照，格式: {"originalMenuItemId":"","stockState":"IN_STOCK","category":"TOPPING"}
};

export type sale_order_item = sale_order_item_uniqueKey & sale_order_item_without_PKs;



export type menu_item_uniqueKey = {
  id: string; // Unique Key
};

export type menu_item_without_PKs = {
  name: string;
  category: menu_item_category;
  price: number; // 售价（X元）
  stockState: stock_state;
  isPremiumReward: boolean;
  createdAt: Date;
  updatedAt: Date;
};

export type menu_item = menu_item_uniqueKey & menu_item_without_PKs;



export type loyalty_programme_uniqueKey = {
  id: string; // Unique Key
};

export type loyalty_programme_without_PKs = {
  name: string;
  isActive: boolean;
  pointsPerCompletedOrder: number; // 每笔完成订单获得积分（X点）
  rewardPointsCost: number; // 兑换奖励消耗积分（X点）
  rewardDescription: string;
  rewardMeta?: any | null; // 奖励规则，格式: {"type":"FREE_PREMIUM_TOPPING","applicableCategory":"TOPPING","maxFreeItems":1}
  createdAt: Date;
  updatedAt: Date;
};

export type loyalty_programme = loyalty_programme_uniqueKey & loyalty_programme_without_PKs;



export type loyalty_ledger_uniqueKey = {
  id: string; // Unique Key
};

export type loyalty_ledger_without_PKs = {
  customerId: string; // Foreign Key to customer.id
  orderId?: string | null; // Foreign Key to sale_order.id
  changePoints: number; // 积分变动（X点，正负皆可）
  balanceAfter: number; // 变动后余额（X点）
  reasonCode: string;
  reasonDetail?: string | null;
  createdAt: Date;
};

export type loyalty_ledger = loyalty_ledger_uniqueKey & loyalty_ledger_without_PKs;




export type StringFilter = {
  contains?: string;
  startsWith?: string;
  endsWith?: string;
  equals?: string;
  in?: string[];
  notIn?: string[];
  not?: string | StringFilter;
};

export type NumberFilter = {
  equals?: number;
  in?: number[];
  notIn?: number[];
  not?: number | NumberFilter;
  lt?: number;
  lte?: number;
  gt?: number;
  gte?: number;
};

export type DateFilter = {
  equals?: Date;
  in?: Date[];
  notIn?: Date[];
  not?: Date | DateFilter;
  lt?: Date;
  lte?: Date;
  gt?: Date;
  gte?: Date;
};

export type userRoleFilter = {
  equals?: user_role;
  in?: user_role[];
  notIn?: user_role[];
  not?: user_role | userRoleFilter;
};

export type paymentMethodFilter = {
  equals?: payment_method;
  in?: payment_method[];
  notIn?: payment_method[];
  not?: payment_method | paymentMethodFilter;
};

export type orderStatusFilter = {
  equals?: order_status;
  in?: order_status[];
  notIn?: order_status[];
  not?: order_status | orderStatusFilter;
};

export type menuItemCategoryFilter = {
  equals?: menu_item_category;
  in?: menu_item_category[];
  notIn?: menu_item_category[];
  not?: menu_item_category | menuItemCategoryFilter;
};

export type stockStateFilter = {
  equals?: stock_state;
  in?: stock_state[];
  notIn?: stock_state[];
  not?: stock_state | stockStateFilter;
};

export type filtered_account_user = {
  id?: string | StringFilter | null;
  account?: string | StringFilter | null;
  password?: string | StringFilter | null;
  email?: string | StringFilter | null;
  role?: user_role | userRoleFilter | null;
  displayName?: string | StringFilter | null;
  phone?: string | StringFilter | null;
  isActive?: boolean | null;
  createdAt?: Date | DateFilter | null;
  updatedAt?: Date | DateFilter | null;
};

export type filtered_customer = {
  id?: string | StringFilter | null;
  name?: string | StringFilter | null;
  phone?: string | StringFilter | null;
  email?: string | StringFilter | null;
  dietaryNotesText?: string | StringFilter | null;
  dietaryTags?: any | null; // 饮食标签数组，格式: ["DAIRY_FREE","CLEAN_INGREDIENTS_ONLY","EXTRA_BUTTER"]
  paymentPreference?: payment_method | paymentMethodFilter | null;
  loyaltyPoints?: number | NumberFilter | null; // 忠诚度积分（X点）
  visitCount?: number | NumberFilter | null; // 到店次数（X次）
  lastVisitAt?: Date | DateFilter | null;
  createdAt?: Date | DateFilter | null;
  updatedAt?: Date | DateFilter | null;
};

export type filtered_sale_order = {
  id?: string | StringFilter | null;
  orderNumber?: string | StringFilter | null;
  customerId?: string | StringFilter | null; // Foreign Key to customer.id
  createdById?: string | StringFilter | null; // Foreign Key to account_user.id
  status?: order_status | orderStatusFilter | null;
  paymentMethod?: payment_method | paymentMethodFilter | null;
  subtotalPrice?: number | NumberFilter | null; // 订单小计（X元）
  rewardDiscountPrice?: number | NumberFilter | null; // 奖励抵扣金额（X元）
  totalPrice?: number | NumberFilter | null; // 订单总价（X元）
  rewardApplied?: boolean | null;
  loyaltyPointsEarned?: number | NumberFilter | null; // 本单获得积分（X点）
  loyaltyPointsRedeemed?: number | NumberFilter | null; // 本单消耗积分（X点）
  buildTitle?: string | StringFilter | null;
  customerSnapshot?: any | null; // 下单时客户快照，格式: {"name":"客户名","phone":"","dietaryNotesText":"","dietaryTags":["DAIRY_FREE"],"paymentPreference":"CASH","loyaltyPointsBefore":12}
  pricingSnapshot?: any | null; // 价格快照，格式: {"base":{"id":"","name":"","unitPrice":6.50},"toppings":[{"id":"","name":"","unitPrice":1.20}],"subtotalPrice":8.90,"rewardDiscountPrice":1.20,"totalPrice":7.70}
  createdAt?: Date | DateFilter | null;
  updatedAt?: Date | DateFilter | null;
  completedAt?: Date | DateFilter | null;
  cancelledAt?: Date | DateFilter | null;
};

export type filtered_sale_order_item = {
  id?: string | StringFilter | null;
  orderId?: string | StringFilter | null; // Foreign Key to sale_order.id
  menuItemId?: string | StringFilter | null; // Foreign Key to menu_item.id
  category?: menu_item_category | menuItemCategoryFilter | null;
  itemName?: string | StringFilter | null;
  unitPrice?: number | NumberFilter | null; // 下单时单价（X元）
  quantity?: number | NumberFilter | null; // 数量（X个）
  lineTotalPrice?: number | NumberFilter | null; // 行总价（X元）
  isRewardFree?: boolean | null;
  sortOrder?: number | NumberFilter | null; // 排序序号
  snapshot?: any | null; // 菜品快照，格式: {"originalMenuItemId":"","stockState":"IN_STOCK","category":"TOPPING"}
};

export type filtered_menu_item = {
  id?: string | StringFilter | null;
  name?: string | StringFilter | null;
  category?: menu_item_category | menuItemCategoryFilter | null;
  price?: number | NumberFilter | null; // 售价（X元）
  stockState?: stock_state | stockStateFilter | null;
  isPremiumReward?: boolean | null;
  createdAt?: Date | DateFilter | null;
  updatedAt?: Date | DateFilter | null;
};

export type filtered_loyalty_programme = {
  id?: string | StringFilter | null;
  name?: string | StringFilter | null;
  isActive?: boolean | null;
  pointsPerCompletedOrder?: number | NumberFilter | null; // 每笔完成订单获得积分（X点）
  rewardPointsCost?: number | NumberFilter | null; // 兑换奖励消耗积分（X点）
  rewardDescription?: string | StringFilter | null;
  rewardMeta?: any | null; // 奖励规则，格式: {"type":"FREE_PREMIUM_TOPPING","applicableCategory":"TOPPING","maxFreeItems":1}
  createdAt?: Date | DateFilter | null;
  updatedAt?: Date | DateFilter | null;
};

export type filtered_loyalty_ledger = {
  id?: string | StringFilter | null;
  customerId?: string | StringFilter | null; // Foreign Key to customer.id
  orderId?: string | StringFilter | null; // Foreign Key to sale_order.id
  changePoints?: number | NumberFilter | null; // 积分变动（X点，正负皆可）
  balanceAfter?: number | NumberFilter | null; // 变动后余额（X点）
  reasonCode?: string | StringFilter | null;
  reasonDetail?: string | StringFilter | null;
  createdAt?: Date | DateFilter | null;
};

export type Entities = {
  account_user: {
    Create(data: account_user): Promise<account_user | null>;
    Get(args: account_user_uniqueKey): Promise<account_user | null>;
    GetAll(args?: filtered_account_user): Promise<account_user[]>;
    GetPage(pageNumber?: number, pageSize?: number, args?: filtered_account_user): Promise<account_user[]>;
    Count(args?: filtered_account_user): Promise<number>;
    Update(args: { where: account_user_uniqueKey; data: account_user_without_PKs }): Promise<account_user | null>;
    Delete(args: account_user_uniqueKey): Promise<account_user | null>;
  };
  customer: {
    Create(data: customer): Promise<customer | null>;
    Get(args: customer_uniqueKey): Promise<customer | null>;
    GetAll(args?: filtered_customer): Promise<customer[]>;
    GetPage(pageNumber?: number, pageSize?: number, args?: filtered_customer): Promise<customer[]>;
    Count(args?: filtered_customer): Promise<number>;
    Update(args: { where: customer_uniqueKey; data: customer_without_PKs }): Promise<customer | null>;
    Delete(args: customer_uniqueKey): Promise<customer | null>;
  };
  sale_order: {
    Create(data: sale_order): Promise<sale_order | null>;
    Get(args: sale_order_uniqueKey): Promise<sale_order | null>;
    GetAll(args?: filtered_sale_order): Promise<sale_order[]>;
    GetPage(pageNumber?: number, pageSize?: number, args?: filtered_sale_order): Promise<sale_order[]>;
    Count(args?: filtered_sale_order): Promise<number>;
    Update(args: { where: sale_order_uniqueKey; data: sale_order_without_PKs }): Promise<sale_order | null>;
    Delete(args: sale_order_uniqueKey): Promise<sale_order | null>;
  };
  sale_order_item: {
    Create(data: sale_order_item): Promise<sale_order_item | null>;
    Get(args: sale_order_item_uniqueKey): Promise<sale_order_item | null>;
    GetAll(args?: filtered_sale_order_item): Promise<sale_order_item[]>;
    GetPage(pageNumber?: number, pageSize?: number, args?: filtered_sale_order_item): Promise<sale_order_item[]>;
    Count(args?: filtered_sale_order_item): Promise<number>;
    Update(args: { where: sale_order_item_uniqueKey; data: sale_order_item_without_PKs }): Promise<sale_order_item | null>;
    Delete(args: sale_order_item_uniqueKey): Promise<sale_order_item | null>;
  };
  menu_item: {
    Create(data: menu_item): Promise<menu_item | null>;
    Get(args: menu_item_uniqueKey): Promise<menu_item | null>;
    GetAll(args?: filtered_menu_item): Promise<menu_item[]>;
    GetPage(pageNumber?: number, pageSize?: number, args?: filtered_menu_item): Promise<menu_item[]>;
    Count(args?: filtered_menu_item): Promise<number>;
    Update(args: { where: menu_item_uniqueKey; data: menu_item_without_PKs }): Promise<menu_item | null>;
    Delete(args: menu_item_uniqueKey): Promise<menu_item | null>;
  };
  loyalty_programme: {
    Create(data: loyalty_programme): Promise<loyalty_programme | null>;
    Get(args: loyalty_programme_uniqueKey): Promise<loyalty_programme | null>;
    GetAll(args?: filtered_loyalty_programme): Promise<loyalty_programme[]>;
    GetPage(pageNumber?: number, pageSize?: number, args?: filtered_loyalty_programme): Promise<loyalty_programme[]>;
    Count(args?: filtered_loyalty_programme): Promise<number>;
    Update(args: { where: loyalty_programme_uniqueKey; data: loyalty_programme_without_PKs }): Promise<loyalty_programme | null>;
    Delete(args: loyalty_programme_uniqueKey): Promise<loyalty_programme | null>;
  };
  loyalty_ledger: {
    Create(data: loyalty_ledger): Promise<loyalty_ledger | null>;
    Get(args: loyalty_ledger_uniqueKey): Promise<loyalty_ledger | null>;
    GetAll(args?: filtered_loyalty_ledger): Promise<loyalty_ledger[]>;
    GetPage(pageNumber?: number, pageSize?: number, args?: filtered_loyalty_ledger): Promise<loyalty_ledger[]>;
    Count(args?: filtered_loyalty_ledger): Promise<number>;
    Update(args: { where: loyalty_ledger_uniqueKey; data: loyalty_ledger_without_PKs }): Promise<loyalty_ledger | null>;
    Delete(args: loyalty_ledger_uniqueKey): Promise<loyalty_ledger | null>;
  };
};

