'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
// 使用 react-icons 库，区分 Filled 和 Line 状态
import { RiDashboard3Fill, RiDashboard3Line, RiGroupFill, RiGroupLine } from 'react-icons/ri';
import { useAppUserSession } from '@/tools/AppSession';
const PRIMARY_PATHS = ['/apptruckdashboard', '/appcustomerlist'];
export default function Footer() {
  const pathname = usePathname();
  // Role & auth token state reserved for future capability
  const {
    role
  } = useAppUserSession();
  const isPrimary = PRIMARY_PATHS.some(path => pathname === path || pathname.startsWith(path + '/'));
  if (!isPrimary) return null;

  // 定义导航配置，包含选中与未选中的图标
  const tabs = [{
    name: 'Dashboard',
    path: '/apptruckdashboard',
    iconActive: RiDashboard3Fill,
    iconInactive: RiDashboard3Line
  }, {
    name: 'Customers',
    path: '/appcustomerlist',
    iconActive: RiGroupFill,
    iconInactive: RiGroupLine
  }];
  return <div className="!fixed bottom-0 left-0 right-0 z-50 h-16 flex items-center justify-around bg-tab-bar border-t border-border shadow-sm">
      {tabs.map((tab, index) => {
      const isActive = pathname === tab.path || pathname.startsWith(tab.path + '/');
      const Icon = isActive ? tab.iconActive : tab.iconInactive;
      return <Link href={tab.path} key={tab.path} data-active={isActive} className={`flex flex-col items-center justify-center flex-1 h-full gap-1 transition-all duration-200 active:scale-95 ${isActive ? 'text-tab-bar-active' : 'text-tab-bar-inactive'}`}>
            <div className={`flex items-center justify-center w-12 h-8 rounded-full transition-colors duration-300 ${isActive ? 'bg-tab-bar-active-background' : 'bg-transparent'}`}>
              <Icon size={24} />
            </div>
            <span className={`text-[10px] font-bold font-body tracking-wide leading-none ${isActive ? 'text-tab-bar-active' : 'text-tab-bar-inactive opacity-80'}`}>
              {tab.name}
            </span>
          </Link>;
    })}
    </div>;
}
