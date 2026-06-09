'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { LogIn, UserPlus, LayoutDashboard, Utensils, Users, ShoppingCart, Award, Settings, ChevronLeft, Menu, LogOut, Store } from 'lucide-react';
import { useAdminSession } from '@/tools/BackendSession';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// 简易合并类名工具
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// 一维扁平结构的导航配置
const NAV_ITEMS = [
// GUEST 可见
{
  id: 'B01',
  label: 'Admin Login',
  href: '/adminlogin',
  icon: LogIn,
  role: 'GUEST'
}, {
  id: 'B02',
  label: 'Admin Register',
  href: '/adminregister',
  icon: UserPlus,
  role: 'GUEST'
},
// ADMIN 可见
{
  id: 'B03',
  label: 'Dashboard',
  href: '/admindashboard',
  icon: LayoutDashboard,
  role: 'ADMIN'
}, {
  id: 'B04',
  label: 'Menu & Toppings',
  href: '/menutoppingsmanagement',
  icon: Utensils,
  role: 'ADMIN'
}, {
  id: 'B05',
  label: 'Customers',
  href: '/customermanagement',
  icon: Users,
  role: 'ADMIN'
}, {
  id: 'B06',
  label: 'Orders',
  href: '/ordermanagement',
  icon: ShoppingCart,
  role: 'ADMIN'
}, {
  id: 'B07',
  label: 'Loyalty Programme',
  href: '/loyaltyprogrammemanagement',
  icon: Award,
  role: 'ADMIN'
}, {
  id: 'B08',
  label: 'Initialization',
  href: '/projectinitialization',
  icon: Settings,
  role: 'ADMIN'
}];
export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const {
    user_id,
    username,
    reset
  } = useAdminSession();

  // 布局状态：侧边栏折叠
  const [isCollapsed, setIsCollapsed] = useState(false);

  // 权限判断：如果存在 user_id 则视为 ADMIN 角色，否则为 GUEST
  const currentRole = user_id ? 'ADMIN' : 'GUEST';

  // 过滤当前角色可见的导航项
  const visibleNavItems = NAV_ITEMS.filter(item => item.role === currentRole);

  // 登出处理逻辑
  const handleLogout = () => {
    reset();
    router.push('/adminlogin');
  };
  return <aside className={cn("h-screen flex flex-col transition-all duration-300 relative border-r border-border bg-card shadow-sm font-body", isCollapsed ? "w-20" : "w-64")}>
      {/* 顶部 Brand / Logo 区域 */}
      <div className="flex flex-row items-center justify-between p-4 h-16 shrink-0">
        <div className={cn("flex flex-row items-center gap-3 overflow-hidden", isCollapsed && "justify-center w-full")}>
          <Store className="shrink-0 text-primary w-6 h-6" />
          {!isCollapsed && <span className="font-display font-bold text-xl tracking-tight text-foreground truncate">
              Jacket Potato
            </span>}
        </div>
      </div>

      {/* 折叠/展开控制按钮 */}
      <div className="px-4 py-2 flex justify-end shrink-0">
        <button onClick={() => setIsCollapsed(!isCollapsed)} className="p-2 rounded-md flex items-center justify-center transition-colors bg-muted/50 text-muted-foreground hover:bg-muted hover:text-foreground active:scale-95 shadow-xs" aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}>
          {isCollapsed ? <Menu className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
        </button>
      </div>

      {/* 中间 Navigation Menu 区域 */}
      <nav className="flex-1 overflow-y-auto overflow-x-hidden flex flex-col gap-1.5 p-3 scrollbar-none">
        {visibleNavItems.map((item, index) => {
        const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
        return <Link key={item.id} href={item.href} className={cn("flex flex-row items-center rounded-md p-3 gap-3 transition-all group relative", isCollapsed ? "justify-center" : "justify-start", isActive ? "bg-primary text-primary-foreground font-semibold shadow-sm" : "text-muted-foreground hover:bg-muted hover:text-foreground")} title={isCollapsed ? item.label : undefined}>
              <item.icon className={cn("shrink-0 w-5 h-5 transition-transform group-hover:scale-110", isActive ? "text-primary-foreground" : "text-secondary")} />
              {!isCollapsed && <span className="truncate text-sm leading-none">{item.label}</span>}
              {/* 激活状态的小指示条（仅在展开时显示，增加精致感） */}
              {isActive && !isCollapsed && <div className="absolute left-0 w-1 h-4 bg-primary-foreground/30 rounded-r-full" />}
            </Link>;
      })}
      </nav>

      {/* 底部 User Access 区域 */}
      <div className="p-4 shrink-0 mt-auto flex flex-col gap-2 border-t border-border bg-card">
        {user_id && <div className={cn("flex flex-row items-center p-2 rounded-lg bg-muted/30 border border-border/50", isCollapsed ? "justify-center" : "gap-3")}>
            <div className="shrink-0 rounded-full flex items-center justify-center w-8 h-8 overflow-hidden bg-primary/20 text-primary ring-2 ring-background">
               <Users className="w-4 h-4" />
            </div>
            {!isCollapsed && <div className="flex flex-col flex-1 overflow-hidden">
                <span className="truncate font-bold text-xs text-foreground leading-tight">
                  {username || 'Admin User'}
                </span>
                <span className="text-[10px] text-muted-foreground uppercase tracking-wider font-semibold">
                  Administrator
                </span>
              </div>}
          </div>}
        
        {/* 退出按钮 */}
        {user_id && <button onClick={handleLogout} className={cn("flex flex-row items-center rounded-md p-3 gap-3 transition-all w-full group", isCollapsed ? "justify-center" : "justify-start text-muted-foreground hover:bg-destructive/10 hover:text-destructive")} title={isCollapsed ? "Logout" : undefined}>
            <LogOut className={cn("shrink-0 w-5 h-5 transition-colors", isCollapsed ? "text-muted-foreground group-hover:text-destructive" : "")} />
            {!isCollapsed && <span className="truncate text-sm font-medium">Logout</span>}
          </button>}
      </div>
    </aside>;
}
