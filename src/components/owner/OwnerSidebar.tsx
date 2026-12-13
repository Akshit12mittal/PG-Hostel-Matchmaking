'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import {
  LayoutDashboard,
  Bed,
  PlusCircle,
  Inbox,
  Users2,
  Shield,
  MessageSquareWarning,
} from 'lucide-react';

interface OwnerSidebarProps {
  onCloseMobile?: () => void;
}

export default function OwnerSidebar({ onCloseMobile }: OwnerSidebarProps) {
  const pathname = usePathname();
  const { enquiries, properties, currentAccount } = useApp();

  const ownedPropertyIds = new Set(
    properties.filter((p) => p.ownerId === currentAccount?.id).map((p) => p.id)
  );
  const pendingOwnerEnquiries = enquiries.filter(
    (e) => ownedPropertyIds.has(e.propertyId) && e.status === 'pending'
  ).length;

  const links = [
    { label: 'Overview', href: '/owner/dashboard', icon: LayoutDashboard, count: null },
    { label: 'My Properties', href: '/owner/rooms', icon: Bed, count: null },
    { label: 'Add Property', href: '/owner/rooms/add', icon: PlusCircle, count: null },
    {
      label: 'Enquiries',
      href: '/owner/requests',
      icon: Inbox,
      count: pendingOwnerEnquiries > 0 ? `${pendingOwnerEnquiries}` : null,
    },
    { label: 'Prospective Tenants', href: '/owner/tenants', icon: Users2, count: null },
    { label: 'Roommate Allocation', href: '/owner/allocation', icon: Users2, count: null },
    { label: 'Complaints & Reviews', href: '/owner/complaints', icon: MessageSquareWarning, count: null },
    { label: 'PG Managers', href: '/owner/managers', icon: Shield, count: null },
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
              <span className="block text-[11px] text-[#E5DFD2]/75 mt-1">Owner workspace</span>
            </div>
          </Link>
        </div>

        <nav className="space-y-1" aria-label="Owner portal">
          <p className="px-2.5 pb-1.5 text-[11px] font-medium uppercase tracking-wider text-[#E5DFD2]/60">
            Management
          </p>
          {links.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.label}
                href={item.href}
                onClick={onCloseMobile}
                className={`flex items-center justify-between px-3 py-2.5 rounded-[10px] text-xs font-medium transition-colors ${
                  isActive
                    ? 'bg-[#F5F1E8] text-[#292C29]'
                    : 'text-[#E5DFD2] hover:bg-[#192F28] hover:text-[#F5F1E8]'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-[#253D35]' : 'text-[#E5DFD2]/80'}`} />
                  <span>{item.label}</span>
                </span>
                {item.count && (
                  <span
                    className={`text-[11px] font-semibold px-1.5 py-0.5 rounded-[6px] ${
                      isActive ? 'bg-[#E5DFD2] text-[#292C29]' : 'bg-[#C98260] text-[#F5F1E8]'
                    }`}
                  >
                    {item.count}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
