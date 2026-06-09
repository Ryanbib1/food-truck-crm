'use client';

import { useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useAppUserSession } from '@/tools/AppSession';

export default function AppAuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const session = useAppUserSession();

  useEffect(() => {
    if (!session._hasHydrated) return;
    if (!session?.token) {
      const redirect = encodeURIComponent(pathname || '/');
      if (pathname.includes('/appstafflogin')) {
          router.replace(`/appstafflogin`);
          return;
      }
      router.replace(`/appstafflogin?redirect=${redirect}`);
    }
  }, [pathname, router, session]);

  return children;
}