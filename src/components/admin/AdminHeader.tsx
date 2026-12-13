'use client';

import React from 'react';
import { Menu, RotateCcw } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import LogoutButton from '@/components/common/LogoutButton';

interface AdminHeaderProps {
  onOpenMobileMenu: () => void;
  title?: string;
  subtitle?: string;
}

export default function AdminHeader({
  onOpenMobileMenu,
  title,
  subtitle,
}: AdminHeaderProps) {
  const { resetDemoData } = useApp();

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
              {title || 'Platform administration'}
            </h1>
            {subtitle && (
              <p className="text-xs text-[#77766E] hidden sm:block truncate">{subtitle}</p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              if (window.confirm('Reset all demo state to fresh sample data?')) {
                resetDemoData();
              }
            }}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-[10px] border border-[#D4CCB9] bg-[#F5F1E8] hover:bg-[#E5DFD2] text-[#292C29] text-xs font-medium"
          >
            <RotateCcw className="w-3.5 h-3.5 text-[#526B5C]" />
            <span>Reset data</span>
          </button>
          <LogoutButton />
        </div>
      </div>
    </header>
  );
}
