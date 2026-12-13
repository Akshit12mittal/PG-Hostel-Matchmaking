'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import { useManagerProperty } from '@/components/ops/useManagerProperty';
import { BedStatus } from '@/types';

const COLOR: Record<BedStatus, string> = {
  occupied: 'bg-[#F5F1E8] text-[#292C29] border-[#E5DFD2]',
  vacant: 'bg-[#E9ECE6] text-[#253D35] border-[#526B5C]/40',
  notice: 'bg-[#F5E9E2] text-[#8E5236] border-[#C98260]/40',
};

export default function ManagerRooms() {
  const { property } = useManagerProperty();
  const { rooms, residents, setBedStatus } = useApp();
  if (!property) return null;
  const mine = rooms.filter((r) => r.propertyId === property.id);

  return (
    <div className="space-y-6 pb-16">
      <div className="border-b border-[#E5DFD2] pb-5">
        <h1 className="font-serif text-3xl text-[#292C29]">Room &amp; bed availability</h1>
        <p className="text-sm text-[#77766E] mt-1">
          Changes update open bed counts immediately for students searching for PGs.
        </p>
      </div>

      <div className="flex flex-wrap gap-2 text-xs font-medium">
        {(['occupied', 'vacant', 'notice'] as BedStatus[]).map((s) => (
          <span key={s} className={`px-3 py-1 rounded-[8px] border capitalize ${COLOR[s]}`}>
            {s}
          </span>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {mine.map((r) => (
          <div key={r.id} className="bg-[#FAF7F0] border border-[#E5DFD2] rounded-[12px] p-4 space-y-2.5">
            <p className="font-semibold text-sm text-[#292C29]">Room {r.roomNo}</p>
            {r.beds.map((b) => {
              const who = residents.find((x) => x.id === b.residentId);
              return (
                <div
                  key={b.label}
                  className={`flex items-center justify-between gap-2 border rounded-[10px] px-3 py-2 text-xs ${COLOR[b.status]}`}
                >
                  <span className="truncate">
                    <strong>Bed {b.label}</strong> ·{' '}
                    {b.status === 'vacant' ? 'Vacant' : who ? who.name : 'Occupied'}
                  </span>
                  <select
                    value={b.status}
                    onChange={(e) => setBedStatus(r.id, b.label, e.target.value as BedStatus)}
                    className="bg-[#FAF7F0] border border-[#D4CCB9] rounded-[6px] px-1.5 py-1 text-[11px]"
                    aria-label={`Status for Room ${r.roomNo} Bed ${b.label}`}
                  >
                    <option value="occupied">occupied</option>
                    <option value="notice">notice</option>
                    <option value="vacant">vacant</option>
                  </select>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
