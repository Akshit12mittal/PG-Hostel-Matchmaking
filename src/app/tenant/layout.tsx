'use client';

import React, { useState, Suspense } from 'react';
import TenantSidebar from '@/components/tenant/TenantSidebar';
import TenantHeader from '@/components/tenant/TenantHeader';
import { X } from 'lucide-react';
import RoleGuard from '@/components/common/RoleGuard';

export default function TenantLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <RoleGuard allow="tenant">
      <div className="min-h-screen bg-[#F5F1E8] text-[#292C29] flex flex-col">
        <div className="flex-1 flex overflow-hidden">
          <aside
            aria-label="Tenant navigation sidebar"
            className="hidden md:block flex-shrink-0 sticky top-0 h-screen"
          >
            <Suspense fallback={<div className="w-64 bg-[#253D35] h-full" />}>
              <TenantSidebar />
            </Suspense>
          </aside>

          {mobileMenuOpen && (
            <div className="fixed inset-0 z-50 flex md:hidden">
              <div
                className="fixed inset-0 bg-[#192F28]/50"
                onClick={() => setMobileMenuOpen(false)}
              />
              <div className="relative flex-1 flex flex-col max-w-xs w-full bg-[#253D35] z-10">
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="absolute top-3.5 right-3.5 p-1.5 rounded-[10px] text-[#F5F1E8] hover:bg-[#192F28]"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
                <Suspense fallback={null}>
                  <TenantSidebar onCloseMobile={() => setMobileMenuOpen(false)} />
                </Suspense>
              </div>
            </div>
          )}

          <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
            <TenantHeader onOpenMobileMenu={() => setMobileMenuOpen(true)} />
            <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full">
              {children}
            </main>
          </div>
        </div>
      </div>
    </RoleGuard>
  );
}
