'use client';

import React from 'react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import { useManagerProperty } from '@/components/ops/useManagerProperty';
import StatusBadge from '@/components/ops/StatusBadge';
import { formatINR } from '@/lib/utils';

export default function ManagerDashboard() {
  const { property } = useManagerProperty();
  const { rooms, residents, complaints, enquiries, updateEnquiryStatus } = useApp();
  if (!property) return null;

  const beds = rooms.filter((r) => r.propertyId === property.id).flatMap((r) => r.beds);
  const vacant = beds.filter((b) => b.status === 'vacant').length;
  const notice = beds.filter((b) => b.status === 'notice').length;
  const res = residents.filter((r) => r.propertyId === property.id);
  const balance = res.reduce((a, r) => a + Math.max(r.rent - r.paid, 0), 0);
  const cs = complaints.filter((c) => c.propertyId === property.id);
  const enq = enquiries.filter((e) => e.propertyId === property.id);

  const stats = [
    ['Beds filled', `${beds.length - vacant} / ${beds.length}`],
    ['Vacant beds', `${vacant}`],
    ['On notice', `${notice}`],
    ['Open complaints', `${cs.filter((c) => !['confirmed', 'resolved'].includes(c.status)).length}`],
    ['Rent balance due', formatINR(balance)],
  ];

  return (
    <div className="space-y-6 pb-16">
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
        {stats.map(([l, v]) => (
          <div key={l} className="bg-[#FAF7F0] rounded-[12px] p-4 border border-[#E5DFD2]">
            <p className="text-xs text-[#77766E]">{l}</p>
            <p className="font-serif text-2xl text-[#292C29] mt-1">{v}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-5">
        <section className="bg-[#FAF7F0] rounded-[12px] border border-[#E5DFD2] p-5 space-y-3">
          <h2 className="font-serif text-xl text-[#292C29]">Enquiries &amp; visits</h2>
          {enq.length === 0 && (
            <p className="text-sm text-[#77766E]">No enquiries for this property right now.</p>
          )}
          {enq.slice(0, 5).map((e) => (
            <div key={e.id} className="bg-[#F5F1E8] border border-[#E5DFD2] rounded-[10px] p-3.5 text-sm space-y-1.5">
              <div className="flex justify-between items-center gap-2">
                <strong className="font-semibold text-[#292C29]">{e.tenantName}</strong>
                <StatusBadge
                  value={
                    e.status === 'pending'
                      ? 'open'
                      : e.status === 'visit-scheduled'
                      ? 'assigned'
                      : e.status === 'rejected'
                      ? 'escalated'
                      : 'confirmed'
                  }
                />
              </div>
              <p className="text-xs text-[#77766E]">
                {e.tenantCollege} · move-in {e.preferredMoveInDate}
                {e.visitDate ? ` · visit ${e.visitDate}` : ''}
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {e.status === 'pending' && (
                  <>
                    <button
                      type="button"
                      onClick={() => updateEnquiryStatus(e.id, 'visit-scheduled', 'Sat, 11:00 AM')}
                      className="btn-mini bg-[#253D35] hover:bg-[#192F28] text-[#F5F1E8]"
                    >
                      Book visit (Sat 11:00)
                    </button>
                    <button
                      type="button"
                      onClick={() => updateEnquiryStatus(e.id, 'accepted')}
                      className="btn-mini bg-[#526B5C] hover:bg-[#253D35] text-[#F5F1E8]"
                    >
                      Accept
                    </button>
                  </>
                )}
                {e.status === 'visit-scheduled' && (
                  <button
                    type="button"
                    onClick={() => updateEnquiryStatus(e.id, 'completed')}
                    className="btn-mini bg-[#253D35] hover:bg-[#192F28] text-[#F5F1E8]"
                  >
                    Mark joined
                  </button>
                )}
              </div>
            </div>
          ))}
        </section>

        <section className="bg-[#FAF7F0] rounded-[12px] border border-[#E5DFD2] p-5 space-y-3">
          <div className="flex justify-between items-center">
            <h2 className="font-serif text-xl text-[#292C29]">Recent complaints</h2>
            <Link href="/manager/complaints" className="text-xs font-medium text-[#253D35] hover:underline">
              Manage all
            </Link>
          </div>
          {cs.slice(0, 5).map((c) => (
            <div
              key={c.id}
              className="flex items-center justify-between text-xs border-b border-[#E5DFD2] pb-2.5 last:border-0"
            >
              <span className="text-[#292C29]">
                <strong>{c.id}</strong> · {c.title}
              </span>
              <StatusBadge value={c.status} />
            </div>
          ))}
          {cs.length === 0 && <p className="text-sm text-[#77766E]">No open maintenance requests.</p>}
        </section>
      </div>
    </div>
  );
}
