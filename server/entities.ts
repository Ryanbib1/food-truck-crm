import { PrismaClient, Prisma } from '../prisma-generated/client';
import {
  account_user, 
  account_user_uniqueKey, 
  account_user_without_PKs, 
  customer, 
  customer_uniqueKey, 
  customer_without_PKs, 
  filtered_account_user, 
  filtered_customer, 
  filtered_loyalty_ledger, 
  filtered_loyalty_programme, 
  filtered_menu_item, 
  filtered_sale_order, 
  filtered_sale_order_item, 
  loyalty_ledger, 
  loyalty_ledger_uniqueKey, 
  loyalty_ledger_without_PKs, 
  loyalty_programme, 
  loyalty_programme_uniqueKey, 
  loyalty_programme_without_PKs, 
  menu_item, 
  menu_item_uniqueKey, 
  menu_item_without_PKs, 
  sale_order, 
  sale_order_item, 
  sale_order_item_uniqueKey, 
  sale_order_item_without_PKs, 
  sale_order_uniqueKey, 
  sale_order_without_PKs,
  Entities
} from './entities.type';

export const prisma = new PrismaClient();

export const default_entities: Entities = {
  account_user: {
    /**
        * 创建account_user记录
        * @param data 包含所有字段的数据 (包括手动设置的主键)
        * @returns 创建的记录或null
        */
        Create: async (data: account_user): Promise<account_user | null> => {
            try {
                return await prisma.account_user.create({
                    data: data 
                });
            } catch (error) {
                console.error(`Error creating account_user:`, error);
                return null;
            }
        },

    /**
        * 根据主键获取记录
        * @param args 主键参数
        * @returns 记录或null
        */
        Get: async (args: account_user_uniqueKey): Promise<account_user | null> => {
            try {
                return await prisma.account_user.findUnique({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error getting account_user:`, error);
                return null;
            }
        },

    /**
        * 获取所有记录
        * @param args 可选筛选条件 (类型: filtered_account_user)
        * @returns 记录数组
        */
        GetAll: async (args?: filtered_account_user): Promise<account_user[]> => {
            try {
                return await prisma.account_user.findMany({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error getting all account_user:`, error);
                return [];
            }
        },

    /**
        * 分页获取记录
        * @param pageNumber 页码 (默认 1)
        * @param pageSize 每页大小 (默认 10)
        * @param args 可选筛选条件 (类型: filtered_account_user)
        * @returns 分页记录数组
        */
        GetPage: async (
            pageNumber: number = 1,
            pageSize: number = 10,
            args?: filtered_account_user
        ): Promise<account_user[]> => {
            try {
                const skip = (pageNumber - 1) * pageSize;
                return await prisma.account_user.findMany({
                    where: args as any, 
                    skip,
                    take: pageSize,
                });
            } catch (error) {
                console.error(`Error getting paged account_user:`, error);
                return [];
            }
        },

    /**
        * 统计记录数
        * @param args 可选筛选条件 (类型: filtered_account_user)
        * @returns 记录数量
        */
        Count: async (args?: filtered_account_user): Promise<number> => {
            try {
                return await prisma.account_user.count({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error counting account_user:`, error);
                return 0;
            }
        },

    /**
        * 更新记录
        * @param args 包含主键 (where) 和更新数据 (data)
        * @returns 更新后的记录或null
        */
        Update: async (args: { where: account_user_uniqueKey; data: account_user_without_PKs }): Promise<account_user | null> => {
            try {
                return await prisma.account_user.update({
                    where: { id: args.where.id },
                    data: args.data 
                });
            } catch (error) {
                console.error(`Error updating account_user:`, error);
                return null;
            }
        },

    /**
        * 删除记录
        * @param args 主键参数
        * @returns 删除的记录或null
        */
        Delete: async (args: account_user_uniqueKey): Promise<account_user | null> => {
            try {
                return await prisma.account_user.delete({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error deleting account_user:`, error);
                return null;
            }
        },  },
  customer: {
    /**
        * 创建customer记录
        * @param data 包含所有字段的数据 (包括手动设置的主键)
        * @returns 创建的记录或null
        */
        Create: async (data: customer): Promise<customer | null> => {
            try {
                return await prisma.customer.create({
                    data: data 
                });
            } catch (error) {
                console.error(`Error creating customer:`, error);
                return null;
            }
        },

    /**
        * 根据主键获取记录
        * @param args 主键参数
        * @returns 记录或null
        */
        Get: async (args: customer_uniqueKey): Promise<customer | null> => {
            try {
                return await prisma.customer.findUnique({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error getting customer:`, error);
                return null;
            }
        },

    /**
        * 获取所有记录
        * @param args 可选筛选条件 (类型: filtered_customer)
        * @returns 记录数组
        */
        GetAll: async (args?: filtered_customer): Promise<customer[]> => {
            try {
                return await prisma.customer.findMany({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error getting all customer:`, error);
                return [];
            }
        },

    /**
        * 分页获取记录
        * @param pageNumber 页码 (默认 1)
        * @param pageSize 每页大小 (默认 10)
        * @param args 可选筛选条件 (类型: filtered_customer)
        * @returns 分页记录数组
        */
        GetPage: async (
            pageNumber: number = 1,
            pageSize: number = 10,
            args?: filtered_customer
        ): Promise<customer[]> => {
            try {
                const skip = (pageNumber - 1) * pageSize;
                return await prisma.customer.findMany({
                    where: args as any, 
                    skip,
                    take: pageSize,
                });
            } catch (error) {
                console.error(`Error getting paged customer:`, error);
                return [];
            }
        },

    /**
        * 统计记录数
        * @param args 可选筛选条件 (类型: filtered_customer)
        * @returns 记录数量
        */
        Count: async (args?: filtered_customer): Promise<number> => {
            try {
                return await prisma.customer.count({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error counting customer:`, error);
                return 0;
            }
        },

    /**
        * 更新记录
        * @param args 包含主键 (where) 和更新数据 (data)
        * @returns 更新后的记录或null
        */
        Update: async (args: { where: customer_uniqueKey; data: customer_without_PKs }): Promise<customer | null> => {
            try {
                return await prisma.customer.update({
                    where: { id: args.where.id },
                    data: args.data 
                });
            } catch (error) {
                console.error(`Error updating customer:`, error);
                return null;
            }
        },

    /**
        * 删除记录
        * @param args 主键参数
        * @returns 删除的记录或null
        */
        Delete: async (args: customer_uniqueKey): Promise<customer | null> => {
            try {
                return await prisma.customer.delete({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error deleting customer:`, error);
                return null;
            }
        },  },
  sale_order: {
    /**
        * 创建sale_order记录
        * @param data 包含所有字段的数据 (包括手动设置的主键)
        * @returns 创建的记录或null
        */
        Create: async (data: sale_order): Promise<sale_order | null> => {
            try {
                return await prisma.sale_order.create({
                    data: data 
                });
            } catch (error) {
                console.error(`Error creating sale_order:`, error);
                return null;
            }
        },

    /**
        * 根据主键获取记录
        * @param args 主键参数
        * @returns 记录或null
        */
        Get: async (args: sale_order_uniqueKey): Promise<sale_order | null> => {
            try {
                return await prisma.sale_order.findUnique({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error getting sale_order:`, error);
                return null;
            }
        },

    /**
        * 获取所有记录
        * @param args 可选筛选条件 (类型: filtered_sale_order)
        * @returns 记录数组
        */
        GetAll: async (args?: filtered_sale_order): Promise<sale_order[]> => {
            try {
                return await prisma.sale_order.findMany({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error getting all sale_order:`, error);
                return [];
            }
        },

    /**
        * 分页获取记录
        * @param pageNumber 页码 (默认 1)
        * @param pageSize 每页大小 (默认 10)
        * @param args 可选筛选条件 (类型: filtered_sale_order)
        * @returns 分页记录数组
        */
        GetPage: async (
            pageNumber: number = 1,
            pageSize: number = 10,
            args?: filtered_sale_order
        ): Promise<sale_order[]> => {
            try {
                const skip = (pageNumber - 1) * pageSize;
                return await prisma.sale_order.findMany({
                    where: args as any, 
                    skip,
                    take: pageSize,
                });
            } catch (error) {
                console.error(`Error getting paged sale_order:`, error);
                return [];
            }
        },

    /**
        * 统计记录数
        * @param args 可选筛选条件 (类型: filtered_sale_order)
        * @returns 记录数量
        */
        Count: async (args?: filtered_sale_order): Promise<number> => {
            try {
                return await prisma.sale_order.count({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error counting sale_order:`, error);
                return 0;
            }
        },

    /**
        * 更新记录
        * @param args 包含主键 (where) 和更新数据 (data)
        * @returns 更新后的记录或null
        */
        Update: async (args: { where: sale_order_uniqueKey; data: sale_order_without_PKs }): Promise<sale_order | null> => {
            try {
                return await prisma.sale_order.update({
                    where: { id: args.where.id },
                    data: args.data 
                });
            } catch (error) {
                console.error(`Error updating sale_order:`, error);
                return null;
            }
        },

    /**
        * 删除记录
        * @param args 主键参数
        * @returns 删除的记录或null
        */
        Delete: async (args: sale_order_uniqueKey): Promise<sale_order | null> => {
            try {
                return await prisma.sale_order.delete({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error deleting sale_order:`, error);
                return null;
            }
        },  },
  sale_order_item: {
    /**
        * 创建sale_order_item记录
        * @param data 包含所有字段的数据 (包括手动设置的主键)
        * @returns 创建的记录或null
        */
        Create: async (data: sale_order_item): Promise<sale_order_item | null> => {
            try {
                return await prisma.sale_order_item.create({
                    data: data 
                });
            } catch (error) {
                console.error(`Error creating sale_order_item:`, error);
                return null;
            }
        },

    /**
        * 根据主键获取记录
        * @param args 主键参数
        * @returns 记录或null
        */
        Get: async (args: sale_order_item_uniqueKey): Promise<sale_order_item | null> => {
            try {
                return await prisma.sale_order_item.findUnique({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error getting sale_order_item:`, error);
                return null;
            }
        },

    /**
        * 获取所有记录
        * @param args 可选筛选条件 (类型: filtered_sale_order_item)
        * @returns 记录数组
        */
        GetAll: async (args?: filtered_sale_order_item): Promise<sale_order_item[]> => {
            try {
                return await prisma.sale_order_item.findMany({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error getting all sale_order_item:`, error);
                return [];
            }
        },

    /**
        * 分页获取记录
        * @param pageNumber 页码 (默认 1)
        * @param pageSize 每页大小 (默认 10)
        * @param args 可选筛选条件 (类型: filtered_sale_order_item)
        * @returns 分页记录数组
        */
        GetPage: async (
            pageNumber: number = 1,
            pageSize: number = 10,
            args?: filtered_sale_order_item
        ): Promise<sale_order_item[]> => {
            try {
                const skip = (pageNumber - 1) * pageSize;
                return await prisma.sale_order_item.findMany({
                    where: args as any, 
                    skip,
                    take: pageSize,
                });
            } catch (error) {
                console.error(`Error getting paged sale_order_item:`, error);
                return [];
            }
        },

    /**
        * 统计记录数
        * @param args 可选筛选条件 (类型: filtered_sale_order_item)
        * @returns 记录数量
        */
        Count: async (args?: filtered_sale_order_item): Promise<number> => {
            try {
                return await prisma.sale_order_item.count({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error counting sale_order_item:`, error);
                return 0;
            }
        },

    /**
        * 更新记录
        * @param args 包含主键 (where) 和更新数据 (data)
        * @returns 更新后的记录或null
        */
        Update: async (args: { where: sale_order_item_uniqueKey; data: sale_order_item_without_PKs }): Promise<sale_order_item | null> => {
            try {
                return await prisma.sale_order_item.update({
                    where: { id: args.where.id },
                    data: args.data 
                });
            } catch (error) {
                console.error(`Error updating sale_order_item:`, error);
                return null;
            }
        },

    /**
        * 删除记录
        * @param args 主键参数
        * @returns 删除的记录或null
        */
        Delete: async (args: sale_order_item_uniqueKey): Promise<sale_order_item | null> => {
            try {
                return await prisma.sale_order_item.delete({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error deleting sale_order_item:`, error);
                return null;
            }
        },  },
  menu_item: {
    /**
        * 创建menu_item记录
        * @param data 包含所有字段的数据 (包括手动设置的主键)
        * @returns 创建的记录或null
        */
        Create: async (data: menu_item): Promise<menu_item | null> => {
            try {
                return await prisma.menu_item.create({
                    data: data 
                });
            } catch (error) {
                console.error(`Error creating menu_item:`, error);
                return null;
            }
        },

    /**
        * 根据主键获取记录
        * @param args 主键参数
        * @returns 记录或null
        */
        Get: async (args: menu_item_uniqueKey): Promise<menu_item | null> => {
            try {
                return await prisma.menu_item.findUnique({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error getting menu_item:`, error);
                return null;
            }
        },

    /**
        * 获取所有记录
        * @param args 可选筛选条件 (类型: filtered_menu_item)
        * @returns 记录数组
        */
        GetAll: async (args?: filtered_menu_item): Promise<menu_item[]> => {
            try {
                return await prisma.menu_item.findMany({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error getting all menu_item:`, error);
                return [];
            }
        },

    /**
        * 分页获取记录
        * @param pageNumber 页码 (默认 1)
        * @param pageSize 每页大小 (默认 10)
        * @param args 可选筛选条件 (类型: filtered_menu_item)
        * @returns 分页记录数组
        */
        GetPage: async (
            pageNumber: number = 1,
            pageSize: number = 10,
            args?: filtered_menu_item
        ): Promise<menu_item[]> => {
            try {
                const skip = (pageNumber - 1) * pageSize;
                return await prisma.menu_item.findMany({
                    where: args as any, 
                    skip,
                    take: pageSize,
                });
            } catch (error) {
                console.error(`Error getting paged menu_item:`, error);
                return [];
            }
        },

    /**
        * 统计记录数
        * @param args 可选筛选条件 (类型: filtered_menu_item)
        * @returns 记录数量
        */
        Count: async (args?: filtered_menu_item): Promise<number> => {
            try {
                return await prisma.menu_item.count({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error counting menu_item:`, error);
                return 0;
            }
        },

    /**
        * 更新记录
        * @param args 包含主键 (where) 和更新数据 (data)
        * @returns 更新后的记录或null
        */
        Update: async (args: { where: menu_item_uniqueKey; data: menu_item_without_PKs }): Promise<menu_item | null> => {
            try {
                return await prisma.menu_item.update({
                    where: { id: args.where.id },
                    data: args.data 
                });
            } catch (error) {
                console.error(`Error updating menu_item:`, error);
                return null;
            }
        },

    /**
        * 删除记录
        * @param args 主键参数
        * @returns 删除的记录或null
        */
        Delete: async (args: menu_item_uniqueKey): Promise<menu_item | null> => {
            try {
                return await prisma.menu_item.delete({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error deleting menu_item:`, error);
                return null;
            }
        },  },
  loyalty_programme: {
    /**
        * 创建loyalty_programme记录
        * @param data 包含所有字段的数据 (包括手动设置的主键)
        * @returns 创建的记录或null
        */
        Create: async (data: loyalty_programme): Promise<loyalty_programme | null> => {
            try {
                return await prisma.loyalty_programme.create({
                    data: data 
                });
            } catch (error) {
                console.error(`Error creating loyalty_programme:`, error);
                return null;
            }
        },

    /**
        * 根据主键获取记录
        * @param args 主键参数
        * @returns 记录或null
        */
        Get: async (args: loyalty_programme_uniqueKey): Promise<loyalty_programme | null> => {
            try {
                return await prisma.loyalty_programme.findUnique({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error getting loyalty_programme:`, error);
                return null;
            }
        },

    /**
        * 获取所有记录
        * @param args 可选筛选条件 (类型: filtered_loyalty_programme)
        * @returns 记录数组
        */
        GetAll: async (args?: filtered_loyalty_programme): Promise<loyalty_programme[]> => {
            try {
                return await prisma.loyalty_programme.findMany({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error getting all loyalty_programme:`, error);
                return [];
            }
        },

    /**
        * 分页获取记录
        * @param pageNumber 页码 (默认 1)
        * @param pageSize 每页大小 (默认 10)
        * @param args 可选筛选条件 (类型: filtered_loyalty_programme)
        * @returns 分页记录数组
        */
        GetPage: async (
            pageNumber: number = 1,
            pageSize: number = 10,
            args?: filtered_loyalty_programme
        ): Promise<loyalty_programme[]> => {
            try {
                const skip = (pageNumber - 1) * pageSize;
                return await prisma.loyalty_programme.findMany({
                    where: args as any, 
                    skip,
                    take: pageSize,
                });
            } catch (error) {
                console.error(`Error getting paged loyalty_programme:`, error);
                return [];
            }
        },

    /**
        * 统计记录数
        * @param args 可选筛选条件 (类型: filtered_loyalty_programme)
        * @returns 记录数量
        */
        Count: async (args?: filtered_loyalty_programme): Promise<number> => {
            try {
                return await prisma.loyalty_programme.count({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error counting loyalty_programme:`, error);
                return 0;
            }
        },

    /**
        * 更新记录
        * @param args 包含主键 (where) 和更新数据 (data)
        * @returns 更新后的记录或null
        */
        Update: async (args: { where: loyalty_programme_uniqueKey; data: loyalty_programme_without_PKs }): Promise<loyalty_programme | null> => {
            try {
                return await prisma.loyalty_programme.update({
                    where: { id: args.where.id },
                    data: args.data 
                });
            } catch (error) {
                console.error(`Error updating loyalty_programme:`, error);
                return null;
            }
        },

    /**
        * 删除记录
        * @param args 主键参数
        * @returns 删除的记录或null
        */
        Delete: async (args: loyalty_programme_uniqueKey): Promise<loyalty_programme | null> => {
            try {
                return await prisma.loyalty_programme.delete({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error deleting loyalty_programme:`, error);
                return null;
            }
        },  },
  loyalty_ledger: {
    /**
        * 创建loyalty_ledger记录
        * @param data 包含所有字段的数据 (包括手动设置的主键)
        * @returns 创建的记录或null
        */
        Create: async (data: loyalty_ledger): Promise<loyalty_ledger | null> => {
            try {
                return await prisma.loyalty_ledger.create({
                    data: data 
                });
            } catch (error) {
                console.error(`Error creating loyalty_ledger:`, error);
                return null;
            }
        },

    /**
        * 根据主键获取记录
        * @param args 主键参数
        * @returns 记录或null
        */
        Get: async (args: loyalty_ledger_uniqueKey): Promise<loyalty_ledger | null> => {
            try {
                return await prisma.loyalty_ledger.findUnique({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error getting loyalty_ledger:`, error);
                return null;
            }
        },

    /**
        * 获取所有记录
        * @param args 可选筛选条件 (类型: filtered_loyalty_ledger)
        * @returns 记录数组
        */
        GetAll: async (args?: filtered_loyalty_ledger): Promise<loyalty_ledger[]> => {
            try {
                return await prisma.loyalty_ledger.findMany({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error getting all loyalty_ledger:`, error);
                return [];
            }
        },

    /**
        * 分页获取记录
        * @param pageNumber 页码 (默认 1)
        * @param pageSize 每页大小 (默认 10)
        * @param args 可选筛选条件 (类型: filtered_loyalty_ledger)
        * @returns 分页记录数组
        */
        GetPage: async (
            pageNumber: number = 1,
            pageSize: number = 10,
            args?: filtered_loyalty_ledger
        ): Promise<loyalty_ledger[]> => {
            try {
                const skip = (pageNumber - 1) * pageSize;
                return await prisma.loyalty_ledger.findMany({
                    where: args as any, 
                    skip,
                    take: pageSize,
                });
            } catch (error) {
                console.error(`Error getting paged loyalty_ledger:`, error);
                return [];
            }
        },

    /**
        * 统计记录数
        * @param args 可选筛选条件 (类型: filtered_loyalty_ledger)
        * @returns 记录数量
        */
        Count: async (args?: filtered_loyalty_ledger): Promise<number> => {
            try {
                return await prisma.loyalty_ledger.count({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error counting loyalty_ledger:`, error);
                return 0;
            }
        },

    /**
        * 更新记录
        * @param args 包含主键 (where) 和更新数据 (data)
        * @returns 更新后的记录或null
        */
        Update: async (args: { where: loyalty_ledger_uniqueKey; data: loyalty_ledger_without_PKs }): Promise<loyalty_ledger | null> => {
            try {
                return await prisma.loyalty_ledger.update({
                    where: { id: args.where.id },
                    data: args.data 
                });
            } catch (error) {
                console.error(`Error updating loyalty_ledger:`, error);
                return null;
            }
        },

    /**
        * 删除记录
        * @param args 主键参数
        * @returns 删除的记录或null
        */
        Delete: async (args: loyalty_ledger_uniqueKey): Promise<loyalty_ledger | null> => {
            try {
                return await prisma.loyalty_ledger.delete({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error deleting loyalty_ledger:`, error);
                return null;
            }
        },  },
};
