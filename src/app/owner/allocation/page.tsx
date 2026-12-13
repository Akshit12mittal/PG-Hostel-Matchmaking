'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import AllocationPanel from '@/components/ops/AllocationPanel';

export default function OwnerAllocation() {
  const { properties, currentAccount, activePropertyId } = useApp();
  const mine = properties.filter((p) => p.ownerId === currentAccount?.id);
  const [pick, setPick] = useState('');
  const pid = activePropertyId !== 'all' ? activePropertyId : pick || mine[0]?.id || '';

  return (
    <div className="space-y-6 pb-16 text-[#292C29]">
      <div className="border-b border-[#E5DFD2] pb-5">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#526B5C]">
          Bed placement
        </p>
        <h1 className="font-serif text-3xl text-[#292C29] mt-1">Roommate allocation</h1>
        <p className="text-sm text-[#77766E] mt-1">
          Open any vacant bed to see prospective residents ranked by compatibility with the current roommate.
        </p>
      </div>

      {activePropertyId === 'all' && mine.length > 0 && (
        <select
          value={pid}
          onChange={(e) => setPick(e.target.value)}
          className="bg-[#FAF7F0] text-[#292C29] border border-[#D4CCB9] rounded-[10px] px-3.5 py-2 text-xs font-medium"
        >
          {mine.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>
      )}

      {pid ? (
        <AllocationPanel propertyId={pid} />
      ) : (
        <p className="text-[#77766E] text-sm">Add a property first to allocate beds.</p>
      )}
    </div>
  );
}
