'use client'

import React, { Suspense, useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'
// Navigation 和 Footer 的 import 路径是规定好的路径，禁止修改
import Navigation from "@/components/layout/app/Navigation"
import Footer from "@/components/layout/app/Footer"
import AppSidebar from "@/components/layout/app/AppSidebar"

import { PageErrorBoundary } from '@/default/NextPageErrorBoundary'
import { RouteHistoryProvider } from '@/hooks/use-route-history'

import "@/index.css"
import "./theme-style.css"
import { AuthExpiredDialog } from '@/app/auth/rpc-auth'

interface RootLayoutProps {
  children: React.ReactNode
}

const PRIMARY_PATHS = [
  '/apptruckdashboard',
  '/appcustomerlist'
]

const SIDEBAR_PATHS = [
  '/apptruckdashboard',
  '/appactivequeue',
  '/appcustomerlist',
  '/appfeedbackinbox',
  '/appmenumanager',
  '/appinventoryprep',
  '/applocationshifts',
  '/apprevenueetl'
]

const SECONDARY_PATHS = [
  '/appstafflogin',
  '/appstaffregister',
  '/appneworder',
  '/appcustomerdetail',
  '/apporderdetail'
]

export default function AppLayout({ children }: RootLayoutProps) {
  const pathname = usePathname()
  const mainRef = useRef<HTMLElement>(null)

  // Footer 切换页面时，将主内容区滚动到顶部
  useEffect(() => {
    mainRef.current?.scrollTo(0, 0)
  }, [pathname])

  const isPrimary = PRIMARY_PATHS.some(path => pathname === path || pathname.startsWith(path + '/'))
  const isSidebarPage = SIDEBAR_PATHS.some(path => pathname === path || pathname.startsWith(path + '/'))
  const isSecondary = !isPrimary && SECONDARY_PATHS.some(path => pathname === path || pathname.startsWith(path + '/'))

  // NavigationHeight = 56px (h-14), FooterHeight = 64px (h-16)
  const marginTop = isSecondary ? '56px' : '0px'
  const marginBottom = isPrimary ? '64px' : '0px'

  return (
    <div className={`font-sans h-screen bg-background xl:flex xl:flex-row`}>
      <AppSidebar />
      <div className={`flex min-h-screen flex-1 flex-col ${isSidebarPage ? 'xl:min-w-0' : ''}`}>
        <Navigation />
        <div 
          className={`relative flex-1 overflow-hidden ${isSidebarPage ? 'xl:min-w-0' : ''}`}
          style={{
            marginTop: marginTop,
            marginBottom: marginBottom
          }}
        >
          <main ref={mainRef} className="h-full overflow-y-auto">
            <Suspense fallback={null}>
              <RouteHistoryProvider>
                <PageErrorBoundary>{children}</PageErrorBoundary>
              </RouteHistoryProvider>
            </Suspense>
          </main>
          <AuthExpiredDialog />
        </div>
        <Footer />
      </div>
    </div>
  )
}
