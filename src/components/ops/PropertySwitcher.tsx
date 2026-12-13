'use client';

import React from 'react';
import { Building2 } from 'lucide-react';
import { useApp } from '@/context/AppContext';

export default function PropertySwitcher() {
  const { properties, currentAccount, activePropertyId, setActivePropertyId } = useApp();
  const mine = properties.filter((p) => p.ownerId === currentAccount?.id);
  return (
    <label className="flex items-center gap-2 text-xs font-medium text-[#292C29]">
      <Building2 className="w-4 h-4 text-[#526B5C]" />
      <span className="hidden sm:inline text-[#77766E]">Viewing:</span>
      <select
        value={activePropertyId}
        onChange={(e) => setActivePropertyId(e.target.value)}
        className="bg-[#F5F1E8] border border-[#D4CCB9] rounded-[10px] px-2.5 py-1.5 text-xs text-[#292C29] focus:border-[#253D35] focus:outline-none"
      >
        <option value="all">All properties ({mine.length})</option>
        {mine.map((p) => (
          <option key={p.id} value={p.id}>
            {p.name}
          </option>
        ))}
      </select>
    </label>
  );
}
