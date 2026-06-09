'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { BarChart3, ChefHat, ClipboardList, LayoutDashboard, LogOut, MapPinned, MessageSquareHeart, Package, Users, UtensilsCrossed } from 'lucide-react';
import { useAppUserSession } from '@/tools/AppSession';
const SIDEBAR_CATEGORIES = [{
  heading: 'LIVE OPERATIONS',
  items: [{
    label: 'Dashboard',
    description: 'Overview, weather context, daily targets',
    href: '/apptruckdashboard',
    icon: LayoutDashboard
  }, {
    label: 'Active Queue',
    description: 'Monitor live ticket flow and order load',
    href: '/appactivequeue',
    icon: ClipboardList
  }]
}, {
  heading: 'GUEST RELATIONS',
  items: [{
    label: 'Customer Directory',
    description: 'Search repeat guests and loyalty profiles',
    href: '/appcustomerlist',
    icon: Users
  }, {
    label: 'Feedback Inbox',
    description: 'Review guest notes, praise, and service issues',
    href: '/appfeedbackinbox',
    icon: MessageSquareHeart
  }]
}, {
  heading: 'MENU & INVENTORY',
  items: [{
    label: 'Menu Manager',
    description: 'Adjust items, modifiers, and selling setup',
    href: '/appmenumanager',
    icon: UtensilsCrossed
  }, {
    label: 'Inventory Prep',
    description: 'Track prep priorities and stock readiness',
    href: '/appinventoryprep',
    icon: Package
  }]
}, {
  heading: 'FLEET & REPORTS',
  items: [{
    label: 'Location Shifts',
    description: 'Coordinate stops, crews, and parking windows',
    href: '/applocationshifts',
    icon: MapPinned
  }, {
    label: 'Revenue ETL',
    description: 'Review revenue feeds and reporting exports',
    href: '/apprevenueetl',
    icon: BarChart3
  }]
}] as const;
const SIDEBAR_PATHS = SIDEBAR_CATEGORIES.flatMap(category => category.items.map((item, index) => item.href));
export default function AppSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const {
    user_id,
    username,
    reset
  } = useAppUserSession();
  const shouldShowSidebar = SIDEBAR_PATHS.some(path => pathname === path || pathname.startsWith(`${path}/`));
  const handleLogout = () => {
    reset();
    router.push('/appstafflogin');
  };
  if (!shouldShowSidebar) {
    return null;
  }
  return <aside className="hidden xl:flex xl:h-screen xl:w-[320px] xl:min-w-[320px] xl:flex-col xl:border-r xl:border-border/70 xl:bg-gradient-to-b xl:from-card xl:via-card xl:to-secondary/20 xl:text-foreground xl:shadow-[8px_0_30px_rgba(120,72,32,0.08)]">
      <div className="flex h-full flex-col">
        <div className="border-b border-border/60 px-6 py-6" data-controller-name="Sidebar Brand">
          <div className="inline-flex items-center gap-3 rounded-2xl bg-primary/10 px-4 py-3 text-primary shadow-sm ring-1 ring-primary/10">
            <ChefHat className="h-5 w-5" strokeWidth={2.4} />
            <div>
              <p className="text-[11px] font-black uppercase tracking-[0.28em] text-primary/70">
                Food Truck CRM
              </p>
              <p className="text-sm font-bold text-foreground">Service Command</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto px-4 py-6" data-controller-name="Sidebar Navigation">
          <div className="flex flex-col gap-6">
            {SIDEBAR_CATEGORIES.map((category, index) => <section key={category.heading} className="space-y-3">
                <h2 className="px-3 text-[11px] font-black uppercase tracking-[0.28em] text-muted-foreground/80">
                  {category.heading}
                </h2>
                <div className="space-y-1.5">
                  {category.items.map((item, index1) => {
                const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
                const Icon = item.icon;
                return <Link key={`${category.heading}-${item.label}`} href={item.href} className={`group flex items-start gap-3 rounded-2xl px-3 py-3 transition-all duration-200 ${isActive ? 'bg-primary text-primary-foreground shadow-[0_10px_24px_rgba(196,127,56,0.28)]' : 'text-muted-foreground hover:bg-secondary/70 hover:text-foreground'}`}>
                        <span className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors ${isActive ? 'bg-primary-foreground/16 text-primary-foreground' : 'bg-background/80 text-primary group-hover:bg-background group-hover:text-primary'}`}>
                          <Icon className="h-5 w-5" strokeWidth={2.2} />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className={`block text-sm font-bold ${isActive ? 'text-primary-foreground' : 'text-foreground'}`}>
                            {item.label}
                          </span>
                          <span className={`mt-1 block text-xs leading-5 ${isActive ? 'text-primary-foreground/80' : 'text-muted-foreground'}`}>
                            {item.description}
                          </span>
                        </span>
                      </Link>;
              })}
                </div>
              </section>)}
          </div>
        </nav>

        <div className="border-t border-border/60 bg-background/80 px-4 py-4 backdrop-blur" data-controller-name="Sidebar User Panel">
          <div className="rounded-2xl border border-border/60 bg-card/90 p-4 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/12 text-primary">
                <ChefHat className="h-5 w-5" strokeWidth={2.4} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-bold text-foreground">{username || 'Manager Name'}</p>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">
                  Shift Manager
                </p>
              </div>
            </div>

            <button type="button" onClick={handleLogout} disabled={!user_id} className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-border/70 bg-secondary/40 px-4 py-3 text-sm font-bold text-foreground transition-all duration-200 hover:border-destructive/30 hover:bg-destructive/10 hover:text-destructive disabled:cursor-not-allowed disabled:opacity-60">
              <LogOut className="h-4 w-4" strokeWidth={2.2} />
              Logout
            </button>
          </div>
        </div>
      </div>
    </aside>;
}
