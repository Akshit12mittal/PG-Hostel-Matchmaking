'use client';

import React, { Suspense, useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import { ROLE_HOME } from '@/lib/auth';
import { UserRole } from '@/types';

function GuardLoading() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#F5F1E8] text-[#77766E] text-sm gap-2">
      <div className="w-5 h-5 rounded-full border-2 border-[#E5DFD2] border-t-[#253D35] animate-spin" />
      <span>Verifying your session…</span>
    </div>
  );
}

function RoleGuardInner({ allow, children }: { allow: UserRole; children: React.ReactNode }) {
  const { isHydrated, currentAccount, logout } = useApp();
  const router = useRouter();
  const pathname = usePathname();

  const isSuspended = !!currentAccount && currentAccount.status === 'suspended';
  const isAuthenticated = !!currentAccount && !isSuspended;
  const hasAccess = isAuthenticated && currentAccount.role === allow;

  useEffect(() => {
    if (!isHydrated) return;
    if (isSuspended) {
      logout();
      router.replace('/login');
      return;
    }
    if (!currentAccount) {
      const next = pathname && pathname !== '/login' ? `?redirect=${encodeURIComponent(pathname)}` : '';
      router.replace(`/login${next}`);
      return;
    }
    if (currentAccount.role !== allow) {
      router.replace(ROLE_HOME[currentAccount.role]);
    }
  }, [isHydrated, currentAccount, isSuspended, allow, pathname, router, logout]);

  if (!isHydrated || !hasAccess) {
    return <GuardLoading />;
  }
  return <>{children}</>;
}

export default function RoleGuard({ allow, children }: { allow: UserRole; children: React.ReactNode }) {
  return (
    <Suspense fallback={<GuardLoading />}>
      <RoleGuardInner allow={allow}>{children}</RoleGuardInner>
    </Suspense>
  );
}
