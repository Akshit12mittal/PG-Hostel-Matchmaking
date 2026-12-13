'use client';

import React, { useMemo, useState } from 'react';
import { useApp } from '@/context/AppContext';
import { calculateRoommateMatch } from '@/lib/matchingEngine';
import { residentToTenant } from '@/data/demoData';
import { BedDouble } from 'lucide-react';

const pct = (n: number) => `${Math.round(n)}%`;

export default function AllocationPanel({ propertyId }: { propertyId: string }) {
  const { rooms, residents, roommates, allocateBed } = useApp();
  const [openBed, setOpenBed] = useState<string | null>(null);

  const vacant = useMemo(
    () =>
      rooms
        .filter((r) => r.propertyId === propertyId)
        .flatMap((r) => r.beds.filter((b) => b.status === 'vacant').map((b) => ({ room: r, bed: b }))),
    [rooms, propertyId]
  );
  const candidates = roommates.filter((rm) => !residents.some((r) => r.sourceId === rm.id));

  if (!vacant.length) {
    return (
      <div className="bg-[#FAF7F0] border border-[#E5DFD2] rounded-[12px] p-8 text-center text-sm text-[#77766E]">
        All beds are currently filled in this property.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {vacant.slice(0, 8).map(({ room, bed }) => {
        const key = room.id + bed.label;
        const roomies = residents.filter((r) => r.roomId === room.id);
        const ref = roomies[0];
        const ranked = candidates
          .map((c) => ({ c, s: ref ? calculateRoommateMatch(c, residentToTenant(ref)) : null }))
          .sort((a, b) => (b.s?.totalScore || 0) - (a.s?.totalScore || 0))
          .slice(0, 3);

        return (
          <div key={key} className="bg-[#FAF7F0] border border-[#E5DFD2] rounded-[12px] p-4 sm:p-5 text-[#292C29]">
            <button
              type="button"
              className="w-full flex flex-wrap items-center justify-between gap-2 text-left"
              onClick={() => setOpenBed(openBed === key ? null : key)}
            >
              <span className="flex items-center gap-2 text-sm font-semibold">
                <BedDouble className="w-4 h-4 text-[#526B5C]" />
                <span>
                  Room {room.roomNo} · Bed {bed.label}
                </span>
              </span>
              <span className="text-xs text-[#77766E]">
                {ref ? `Current roommate: ${roomies.map((r) => r.name).join(', ')}` : 'Empty room'}
              </span>
            </button>

            {openBed === key && (
              <div className="mt-4 space-y-2.5 border-t border-[#E5DFD2] pt-3">
                {ranked.map(({ c, s }) => (
                  <div key={c.id} className="bg-[#F5F1E8] border border-[#E5DFD2] rounded-[10px] p-3.5 text-xs">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <strong className="text-sm font-semibold text-[#292C29]">{c.name}</strong>
                        <span className="text-[#77766E]">
                          {' '}
                          · {c.occupation} · ₹{c.budgetMonthly.toLocaleString('en-IN')}/mo
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        {s && (
                          <span className="font-semibold text-[#253D35] bg-[#E5DFD2] px-2.5 py-1 rounded-[6px]">
                            {pct(s.totalScore)} fit
                          </span>
                        )}
                        <button
                          type="button"
                          onClick={() => allocateBed(room.id, bed.label, c)}
                          className="btn-mini bg-[#253D35] hover:bg-[#192F28] text-[#F5F1E8]"
                        >
                          Allocate bed
                        </button>
                      </div>
                    </div>
                    {s && (
                      <p className="mt-2 text-[#77766E]">
                        {s.pros.slice(0, 2).join(' · ')}
                        {s.concerns.length ? ` — worth noting: ${s.concerns[0]}` : ''}
                      </p>
                    )}
                    {!s && (
                      <p className="mt-2 text-[#77766E]">
                        Room is currently empty — ready for any candidate within budget.
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      })}
      {vacant.length > 8 && (
        <p className="text-xs text-[#77766E]">Showing 8 of {vacant.length} vacant beds.</p>
      )}
    </div>
  );
}
