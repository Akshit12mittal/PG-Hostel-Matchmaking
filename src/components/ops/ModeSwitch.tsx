'use client';

import React from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { Search, Home } from 'lucide-react';

export default function ModeSwitch() {
  const router = useRouter();
  const inResident = usePathname().startsWith('/tenant/resident');
  return (
    <label className="flex items-center gap-1.5 text-xs font-medium text-[#292C29]">
      {inResident ? (
        <Home className="w-3.5 h-3.5 text-[#526B5C]" />
      ) : (
        <Search className="w-3.5 h-3.5 text-[#526B5C]" />
      )}
      <select
        aria-label="Switch portal mode"
        value={inResident ? 'resident' : 'search'}
        onChange={(e) =>
          router.push(e.target.value === 'resident' ? '/tenant/resident' : '/tenant/dashboard')
        }
        className="border border-[#D4CCB9] rounded-[10px] px-2.5 py-1.5 text-xs bg-[#F5F1E8] text-[#292C29] focus:border-[#253D35] focus:outline-none"
      >
        <option value="search">PG Search</option>
        <option value="resident">Resident Stay</option>
      </select>
    </label>
  );
}
