'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import { LayoutDashboard, Users, Building, RotateCcw, Shield, MessageSquareWarning } from 'lucide-react';

interface AdminSidebarProps {
  onCloseMobile?: () => void;
}

export default function AdminSidebar({ onCloseMobile }: AdminSidebarProps) {
  const pathname = usePathname();
  const { resetDemoData } = useApp();

  const links = [
    { label: 'Overview', href: '/admin/dashboard', icon: LayoutDashboard },
    { label: 'Accounts & Roles', href: '/admin/users', icon: Users },
    { label: 'Property Listings', href: '/admin/listings', icon: Building },
    { label: 'Complaint Monitor', href: '/admin/complaints', icon: MessageSquareWarning },
  ];

  return (
    <div className="w-64 bg-[#253D35] text-[#F5F1E8] h-full flex flex-col justify-between py-5 px-4 border-r border-[#192F28] overflow-y-auto">
      <div>
        <div className="px-2 mb-6">
          <Link href="/" onClick={onCloseMobile} className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-[10px] overflow-hidden bg-[#F5F1E8] p-0.5 shrink-0">
              <Image
                src="/roomsync-logo.webp"
                alt="RoomSync"
                width={72}
                height={72}
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <span className="font-serif text-xl text-[#F5F1E8] block leading-none">
                RoomSync
              </span>
              <span className="block text-[11px] text-[#E5DFD2]/75 mt-1">Administration</span>
            </div>
          </Link>
        </div>

        <nav className="space-y-1" aria-label="Admin portal">
          <p className="px-2.5 pb-1.5 text-[11px] font-medium uppercase tracking-wider text-[#E5DFD2]/60">
            Platform
          </p>
          {links.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.label}
                href={item.href}
                onClick={onCloseMobile}
                className={`flex items-center gap-2.5 px-3 py-2.5 rounded-[10px] text-xs font-medium transition-colors ${
                  isActive
                    ? 'bg-[#F5F1E8] text-[#292C29]'
                    : 'text-[#E5DFD2] hover:bg-[#192F28] hover:text-[#F5F1E8]'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-[#253D35]' : 'text-[#E5DFD2]/80'}`} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="mt-6 pt-4 border-t border-[#526B5C]/40 px-1 space-y-3">
        <div className="p-3 rounded-[10px] bg-[#192F28] border border-[#526B5C]/40 text-xs space-y-1">
          <div className="flex items-center gap-1.5 text-[#F5F1E8] font-medium">
            <Shield className="w-3.5 h-3.5 text-[#C98260]" />
            <span>Privacy by design</span>
          </div>
          <p className="text-[11px] text-[#E5DFD2]/75 leading-relaxed">
            Admins review platform totals and property verification without exposing personal tenant details.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            if (window.confirm('Reset all demo state to fresh sample data?')) {
              resetDemoData();
            }
          }}
          className="w-full flex items-center justify-center gap-2 p-2.5 rounded-[10px] bg-[#F5F1E8] hover:bg-[#E5DFD2] text-[#292C29] text-xs font-medium"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset sample data</span>
        </button>
      </div>
    </div>
  );
}
