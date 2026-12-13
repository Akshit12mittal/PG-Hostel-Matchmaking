'use client';

import React from 'react';
import Link from 'next/link';
import { Menu, Plus, Bell } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import LogoutButton from '@/components/common/LogoutButton';
import PropertySwitcher from '@/components/ops/PropertySwitcher';

interface OwnerHeaderProps {
  onOpenMobileMenu: () => void;
  title?: string;
  subtitle?: string;
}

export default function OwnerHeader({
  onOpenMobileMenu,
  title,
  subtitle,
}: OwnerHeaderProps) {
  const { enquiries, properties, currentAccount } = useApp();
  const ownedPropertyIds = new Set(
    properties.filter((p) => p.ownerId === currentAccount?.id).map((p) => p.id)
  );
  const pendingCount = enquiries.filter(
    (e) => ownedPropertyIds.has(e.propertyId) && e.status === 'pending'
  ).length;

  return (
    <header className="bg-[#FAF7F0] border-b border-[#E5DFD2] px-4 sm:px-8 py-3 sticky top-0 z-30 text-[#292C29]">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            className="md:hidden p-2 rounded-[10px] text-[#253D35] hover:bg-[#E5DFD2]"
            aria-label="Open sidebar"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div className="min-w-0">
            <h1 className="font-serif text-xl sm:text-2xl text-[#292C29] truncate">
              {title || `Welcome back, ${currentAccount?.name || 'Owner'}`}
            </h1>
            {subtitle && (
              <p className="text-xs text-[#77766E] hidden sm:block truncate">{subtitle}</p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <Link
            href="/owner/rooms/add"
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[10px] bg-[#253D35] hover:bg-[#192F28] text-[#F5F1E8] font-medium text-xs"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add property</span>
          </Link>

          <Link
            href="/owner/requests"
            className="p-2 rounded-[10px] text-[#292C29] hover:bg-[#E5DFD2] relative"
            title="Pending enquiries"
            aria-label="Pending enquiries"
          >
            <Bell className="w-4 h-4 text-[#526B5C]" />
            {pendingCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#C98260]" />
            )}
          </Link>
          <LogoutButton />
        </div>
      </div>
      <div className="flex items-center gap-3 mt-2.5 flex-wrap">
        <PropertySwitcher />
      </div>
    </header>
  );
}
