'use client';

import React from 'react';
import { Star } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import ComplaintBoard from '@/components/ops/ComplaintBoard';

export default function OwnerComplaints() {
  const { complaints, reviews, properties, currentAccount, activePropertyId, accounts } = useApp();
  const mine = properties.filter(
    (p) => p.ownerId === currentAccount?.id && (activePropertyId === 'all' || p.id === activePropertyId)
  );
  const ids = mine.map((p) => p.id);
  const cs = complaints.filter((c) => ids.includes(c.propertyId));
  const rv = reviews.filter((r) => ids.includes(r.propertyId));
  const mgrActivity = accounts.filter((a) => a.role === 'manager' && a.ownerId === currentAccount?.id);

  return (
    <div className="space-y-8 pb-16 text-[#292C29]">
      <div className="border-b border-[#E5DFD2] pb-5">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#526B5C]">
          Resident support
        </p>
        <h1 className="font-serif text-3xl text-[#292C29] mt-1">Complaints &amp; reviews</h1>
        <p className="text-sm text-[#77766E] mt-1">
          Follow repairs handled by your managers, reassign staff, or take over escalated issues.
        </p>
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        {[
          ['Open / escalated', cs.filter((c) => ['open', 'escalated'].includes(c.status)).length],
          ['In progress', cs.filter((c) => ['assigned', 'in-progress'].includes(c.status)).length],
          ['Resolved & confirmed', cs.filter((c) => ['resolved', 'confirmed'].includes(c.status)).length],
        ].map(([l, v]) => (
          <div key={l as string} className="bg-[#FAF7F0] border border-[#E5DFD2] rounded-[12px] p-5">
            <p className="text-xs text-[#77766E]">{l}</p>
            <p className="font-serif text-3xl text-[#292C29] mt-1">{v}</p>
          </div>
        ))}
      </div>

      <p className="text-xs text-[#77766E]">
        Managers on duty:{' '}
        {mgrActivity
          .map(
            (m) =>
              `${m.name} (${properties.find((p) => p.id === m.propertyIds?.[0])?.name || 'unassigned'})`
          )
          .join(' · ') || 'none'}
      </p>

      <ComplaintBoard list={cs} actor={currentAccount?.name || 'Owner'} mode="owner" />

      <section className="space-y-4 pt-4 border-t border-[#E5DFD2]">
        <h2 className="font-serif text-2xl text-[#292C29]">Verified resident reviews ({rv.length})</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {rv.map((r) => (
            <div key={r.id} className="bg-[#FAF7F0] border border-[#E5DFD2] rounded-[12px] p-5 text-sm space-y-2">
              <div className="flex justify-between items-center">
                <strong className="text-[#292C29]">
                  {properties.find((p) => p.id === r.propertyId)?.name}
                </strong>
                <span className="inline-flex items-center gap-1 text-[#253D35] font-semibold">
                  <Star className="w-4 h-4 fill-[#C98260] text-[#C98260]" />
                  {r.rating}
                </span>
              </div>
              <p className="text-xs text-[#77766E] leading-relaxed">{r.text}</p>
              <p className="text-[11px] text-[#526B5C]">
                Cleanliness {r.cleanliness}/5 · Food {r.food}/5 · Safety {r.safety}/5
              </p>
            </div>
          ))}
          {rv.length === 0 && <p className="text-sm text-[#77766E]">No reviews published yet.</p>}
        </div>
      </section>
    </div>
  );
}
