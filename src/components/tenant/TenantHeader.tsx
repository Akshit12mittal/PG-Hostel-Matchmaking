'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import ModeSwitch from '@/components/ops/ModeSwitch';
import LogoutButton from '@/components/common/LogoutButton';
import { useApp } from '@/context/AppContext';
import { Menu, Bell, SlidersHorizontal } from 'lucide-react';

interface TenantHeaderProps {
  onOpenMobileMenu: () => void;
  title?: string;
  subtitle?: string;
}

export default function TenantHeader({
  onOpenMobileMenu,
  title,
  subtitle,
}: TenantHeaderProps) {
  const { tenantProfile, enquiries, currentAccount } = useApp();
  const activeId = currentAccount?.id || tenantProfile.id;
  const hasUpdates = enquiries.some(
    (e) => (e.tenantId === activeId || e.tenantEmail === tenantProfile.email) && e.status !== 'rejected'
  );

  return (
    <header className="bg-[#FAF7F0] border-b border-[#E5DFD2] px-4 sm:px-8 py-3 sticky top-0 z-30 text-[#292C29]">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            className="md:hidden p-2 rounded-[10px] text-[#253D35] hover:bg-[#E5DFD2]"
            aria-label="Open sidebar navigation"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div className="min-w-0">
            <h1 className="font-serif text-xl sm:text-2xl text-[#292C29] truncate">
              {title || `Hello, ${tenantProfile.name.split(' ')[0]}`}
            </h1>
            {subtitle && (
              <p className="text-xs text-[#77766E] hidden sm:block truncate">{subtitle}</p>
            )}
          </div>
        </div>

        <div className="hidden lg:flex items-center">
          <ModeSwitch />
        </div>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <Link
            href="/tenant/preferences"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[10px] border border-[#D4CCB9] text-xs font-medium text-[#292C29] bg-[#F5F1E8] hover:bg-[#E5DFD2]"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#526B5C]" />
            <span>Preferences</span>
          </Link>

          <div className="lg:hidden">
            <ModeSwitch />
          </div>

          <Link
            href="/tenant/requests"
            className="p-2 rounded-[10px] text-[#292C29] hover:bg-[#E5DFD2] relative"
            title="My enquiries"
            aria-label="My enquiries"
          >
            <Bell className="w-4 h-4 text-[#526B5C]" />
            {hasUpdates && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#C98260]" />
            )}
          </Link>

          <Link
            href="/tenant/profile"
            className="flex items-center gap-2 p-1 rounded-[10px] hover:bg-[#E5DFD2]"
          >
            <div className="relative w-8 h-8 rounded-[10px] overflow-hidden bg-[#E5DFD2] border border-[#D4CCB9]">
              <Image
                src={tenantProfile.photoUrl}
                alt={tenantProfile.name}
                fill
                sizes="32px"
                className="object-cover"
              />
            </div>
            <div className="hidden xl:block text-left text-xs leading-tight pr-1">
              <span className="font-semibold text-[#292C29] block">{tenantProfile.name}</span>
              <span className="text-[11px] text-[#77766E] capitalize">
                {tenantProfile.occupation.replace('-', ' ')}
              </span>
            </div>
          </Link>

          <LogoutButton />
        </div>
      </div>
    </header>
  );
}
