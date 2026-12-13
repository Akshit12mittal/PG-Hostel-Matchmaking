'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const TABS = [
  { href: '/tenant/resident', label: 'My Stay' },
  { href: '/tenant/resident/complaints', label: 'Complaints' },
  { href: '/tenant/resident/review', label: 'Review & Photos' },
];

export default function ResidentNav() {
  const path = usePathname();
  return (
    <div className="inline-flex flex-wrap gap-1 bg-[#FAF7F0] border border-[#E5DFD2] p-1 rounded-[12px] mb-5">
      {TABS.map((t) => (
        <Link
          key={t.href}
          href={t.href}
          className={`px-4 py-2 rounded-[10px] text-xs font-medium transition-colors ${
            path === t.href
              ? 'bg-[#253D35] text-[#F5F1E8]'
              : 'text-[#77766E] hover:text-[#292C29] hover:bg-[#E5DFD2]/50'
          }`}
        >
          {t.label}
        </Link>
      ))}
    </div>
  );
}
