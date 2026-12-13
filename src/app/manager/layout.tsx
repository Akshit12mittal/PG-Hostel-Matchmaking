'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  BedDouble,
  Wallet,
  MessageSquareWarning,
  Users2,
  Menu,
  X,
  KeyRound,
} from 'lucide-react';
import RoleGuard from '@/components/common/RoleGuard';
import LogoutButton from '@/components/common/LogoutButton';
import { useManagerProperty } from '@/components/ops/useManagerProperty';
import { useApp } from '@/context/AppContext';

const LINKS = [
  { href: '/manager/dashboard', label: 'Overview', icon: LayoutDashboard },
  { href: '/manager/rooms', label: 'Room Availability', icon: BedDouble },
  { href: '/manager/residents', label: 'Residents & Rent', icon: Wallet },
  { href: '/manager/complaints', label: 'Complaints', icon: MessageSquareWarning },
  { href: '/manager/allocation', label: 'Roommate Allocation', icon: Users2 },
];

function Shell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const { property, manager, assignedProperties, activePropertyId, setActivePropertyId } =
    useManagerProperty();
  const { complaints } = useApp();
  const openCount = complaints.filter(
    (c) => c.propertyId === property?.id && ['open', 'escalated'].includes(c.status)
  ).length;

  const nav = (
    <nav className="space-y-1" aria-label="Manager portal">
      {LINKS.map((l) => {
        const Icon = l.icon;
        const active = path === l.href;
        return (
          <Link
            key={l.href}
            href={l.href}
            onClick={() => setOpen(false)}
            className={`flex items-center justify-between px-3 py-2.5 rounded-[10px] text-xs font-medium transition-colors ${
              active
                ? 'bg-[#F5F1E8] text-[#292C29]'
                : 'text-[#E5DFD2] hover:bg-[#192F28] hover:text-[#F5F1E8]'
            }`}
          >
            <span className="flex items-center gap-2.5">
              <Icon className={`w-4 h-4 ${active ? 'text-[#253D35]' : 'text-[#E5DFD2]/80'}`} />
              <span>{l.label}</span>
            </span>
            {l.label === 'Complaints' && openCount > 0 && (
              <span
                className={`text-[11px] font-semibold px-1.5 py-0.5 rounded-[6px] ${
                  active ? 'bg-[#E5DFD2] text-[#292C29]' : 'bg-[#C98260] text-[#F5F1E8]'
                }`}
              >
                {openCount}
              </span>
            )}
          </Link>
        );
      })}
    </nav>
  );

  return (
    <div className="min-h-screen bg-[#F5F1E8] text-[#292C29] flex">
      <aside className="hidden md:flex w-64 bg-[#253D35] text-[#F5F1E8] border-r border-[#192F28] flex-col p-4 sticky top-0 h-screen">
        <Link href="/" className="px-2 mb-6 flex items-center gap-2.5">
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
            <span className="block text-[11px] text-[#E5DFD2]/75 mt-1">Manager portal</span>
          </div>
        </Link>
        {nav}
        <div className="mt-auto text-xs text-[#E5DFD2]/80 bg-[#192F28] border border-[#526B5C]/40 rounded-[10px] p-3 flex gap-2">
          <KeyRound className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#C98260]" />
          <span>Access scoped to your assigned properties.</span>
        </div>
      </aside>

      {open && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          <div className="fixed inset-0 bg-[#192F28]/50" onClick={() => setOpen(false)} />
          <div className="relative w-64 bg-[#253D35] p-4 z-10 flex flex-col">
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="self-end p-1.5 rounded-[8px] text-[#F5F1E8] hover:bg-[#192F28] mb-2"
              aria-label="Close menu"
            >
              <X className="w-5 h-5" />
            </button>
            <p className="font-serif text-xl text-[#F5F1E8] mb-4 px-2">RoomSync Manager</p>
            {nav}
          </div>
        </div>
      )}

      <div className="flex-1 min-w-0 flex flex-col">
        <header className="bg-[#FAF7F0] border-b border-[#E5DFD2] px-4 sm:px-8 py-3 flex items-center justify-between gap-3 sticky top-0 z-30">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              className="md:hidden p-2 rounded-[10px] text-[#253D35] hover:bg-[#E5DFD2]"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="min-w-0">
              <p className="font-serif text-xl text-[#292C29] truncate">
                Welcome, {manager?.name}
              </p>
              <div className="flex flex-wrap items-center gap-2 mt-0.5">
                <p className="text-xs text-[#77766E]">
                  {property ? `Managing ${property.name}` : 'No property assigned yet.'}
                </p>
                {assignedProperties.length > 1 && (
                  <select
                    aria-label="Switch property"
                    value={activePropertyId}
                    onChange={(e) => setActivePropertyId(e.target.value)}
                    className="rounded-[8px] border border-[#D4CCB9] bg-[#F5F1E8] px-2 py-1 text-xs text-[#292C29]"
                  >
                    {assignedProperties.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name}
                      </option>
                    ))}
                  </select>
                )}
              </div>
            </div>
          </div>
          <LogoutButton />
        </header>

        <main className="p-4 sm:p-8 max-w-6xl mx-auto w-full">
          {property ? (
            children
          ) : (
            <div className="bg-[#FAF7F0] border border-[#E5DFD2] rounded-[12px] p-8 text-center text-sm text-[#77766E]">
              No property is currently assigned to your account. Ask your PG owner to assign one.
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default function ManagerLayout({ children }: { children: React.ReactNode }) {
  return (
    <RoleGuard allow="manager">
      <Shell>{children}</Shell>
    </RoleGuard>
  );
}
