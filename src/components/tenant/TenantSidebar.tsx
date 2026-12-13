'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useSearchParams } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import {
  LayoutDashboard,
  Search,
  Users,
  Scale,
  Send,
  Sliders,
  User,
  Home,
  Heart,
  ChevronRight,
  Shield,
  Compass,
} from 'lucide-react';

interface TenantSidebarProps {
  onCloseMobile?: () => void;
}

export default function TenantSidebar({ onCloseMobile }: TenantSidebarProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const filterParam = searchParams.get('filter');
  const { savedPropertyIds, comparePropertyIds, enquiries, currentAccount, tenantProfile } = useApp();

  const activeTenantId = currentAccount?.id || tenantProfile.id;
  const activeEnquiriesCount = enquiries.filter(
    (e) =>
      (e.tenantId === activeTenantId || e.tenantEmail === tenantProfile.email) &&
      e.status !== 'rejected' &&
      e.status !== 'completed'
  ).length;

  const links = [
    { label: 'Overview', href: '/tenant/dashboard', icon: LayoutDashboard, count: null },
    { label: 'Recommended PGs', href: '/tenant/matches', icon: Compass, count: null },
    { label: 'Explore Rooms', href: '/tenant/rooms', icon: Search, count: null },
    { label: 'Roommate Match', href: '/tenant/roommates', icon: Users, count: null },
    {
      label: 'Compare Rooms',
      href: '/tenant/compare',
      icon: Scale,
      count: comparePropertyIds.length > 0 ? `${comparePropertyIds.length}/3` : null,
    },
    {
      label: 'My Enquiries',
      href: '/tenant/requests',
      icon: Send,
      count: activeEnquiriesCount > 0 ? `${activeEnquiriesCount}` : null,
    },
    {
      label: 'Saved Rooms',
      href: '/tenant/rooms?filter=saved',
      icon: Heart,
      count: savedPropertyIds.length > 0 ? `${savedPropertyIds.length}` : null,
    },
    { label: 'Living Preferences', href: '/tenant/preferences', icon: Sliders, count: null },
    { label: 'My Profile', href: '/tenant/profile', icon: User, count: null },
  ];

  const residentLinks = [
    { label: 'My Stay', href: '/tenant/resident', icon: Home, count: null },
    { label: 'Complaints', href: '/tenant/resident/complaints', icon: Shield, count: null },
    { label: 'Review & Photos', href: '/tenant/resident/review', icon: Heart, count: null },
  ];

  const inResident = pathname.startsWith('/tenant/resident');
  const shown = inResident ? residentLinks : links;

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
              <span className="block text-[11px] text-[#E5DFD2]/75 mt-1">
                {inResident ? 'Resident space' : 'Student search'}
              </span>
            </div>
          </Link>
        </div>

        <nav className="space-y-1" aria-label="Tenant portal">
          <p className="px-2.5 pb-1.5 text-[11px] font-medium uppercase tracking-wider text-[#E5DFD2]/60">
            {inResident ? 'Current stay' : 'Navigation'}
          </p>
          {shown.map((item) => {
            const Icon = item.icon;
            const isSavedLink = item.href === '/tenant/rooms?filter=saved';
            const isRoomsLink = item.href === '/tenant/rooms';
            const isActive = isSavedLink
              ? pathname === '/tenant/rooms' && filterParam === 'saved'
              : isRoomsLink
              ? pathname === '/tenant/rooms' && filterParam !== 'saved'
              : pathname === item.href;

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
                      isActive ? 'bg-[#E5DFD2] text-[#292C29]' : 'bg-[#192F28] text-[#E5DFD2]'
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

      <div className="mt-6 pt-4 border-t border-[#526B5C]/40 px-1 space-y-3">
        <Link
          href={inResident ? '/tenant/rooms' : '/onboarding'}
          onClick={onCloseMobile}
          className="flex items-center justify-between px-3 py-2.5 rounded-[10px] bg-[#192F28] hover:bg-[#13241E] text-[#F5F1E8] text-xs font-medium border border-[#526B5C]/40"
        >
          <span>{inResident ? 'Explore new PGs' : 'Update preferences quiz'}</span>
          <ChevronRight className="w-4 h-4 text-[#C98260]" />
        </Link>

        <p className="px-2 text-[11px] text-[#E5DFD2]/70 leading-relaxed">
          Switch between searching for a PG and managing your current stay from the top bar.
        </p>
      </div>
    </div>
  );
}
