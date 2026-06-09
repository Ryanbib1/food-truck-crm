'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { useRouteBack } from '@/hooks/use-route-history';
import { ChevronLeft } from 'lucide-react';
const SECONDARY_PATHS = ['/appstafflogin', '/appstaffregister', '/appneworder', '/appcustomerdetail', '/apporderdetail'];
export default function Navigation() {
  const pathname = usePathname();
  const {
    goBack
  } = useRouteBack();
  const isSecondary = SECONDARY_PATHS.some(path => pathname === path || pathname.startsWith(path + '/'));
  if (!isSecondary) return null;
  return <div className="!fixed top-0 left-0 right-0 z-50 flex items-center h-14 px-2 bg-background border-b border-border/60 shadow-sm">
      <button onClick={goBack} className="flex items-center justify-center w-11 h-11 rounded-full text-foreground active:scale-95 active:bg-secondary/40 transition-all duration-150" aria-label="Go back">
        <ChevronLeft size={24} strokeWidth={2.5} className="transition-transform" />
      </button>
    </div>;
}
