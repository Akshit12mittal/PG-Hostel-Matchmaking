'use client';

import React from 'react';
import { Lock } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import StatusBadge from '@/components/ops/StatusBadge';

export default function AdminComplaints() {
  const { complaints } = useApp();
  const count = (s: string[]) => complaints.filter((c) => s.includes(c.status)).length;

  return (
    <div className="space-y-6 pb-16 text-[#292C29]">
      <div className="border-b border-[#E5DFD2] pb-5">
        <h2 className="font-serif text-3xl text-[#292C29]">Complaint monitor</h2>
        <p className="text-sm text-[#77766E] mt-1">
          Platform-wide maintenance overview with resident identities hidden.
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          ['Total', complaints.length],
          ['Open', count(['open'])],
          ['Escalated', count(['escalated'])],
          ['Fixed / confirmed', count(['resolved', 'confirmed'])],
        ].map(([l, v]) => (
          <div key={l as string} className="bg-[#FAF7F0] border border-[#E5DFD2] rounded-[12px] p-4">
            <p className="text-xs text-[#77766E]">{l}</p>
            <p className="font-serif text-3xl text-[#292C29] mt-1">{v}</p>
          </div>
        ))}
      </div>

      <div className="flex items-center gap-2 text-xs text-[#77766E]">
        <Lock className="w-3.5 h-3.5 text-[#526B5C]" />
        <span>Resident personal names and contact details are hidden for privacy.</span>
      </div>

      <div className="bg-[#FAF7F0] border border-[#E5DFD2] rounded-[12px] overflow-x-auto">
        <table className="w-full text-xs text-left">
          <thead className="bg-[#F5F1E8] text-[#77766E] uppercase text-[11px] border-b border-[#E5DFD2]">
            <tr>
              {['ID', 'Property', 'Category', 'Issue', 'Priority', 'Status', 'Raised'].map((h) => (
                <th key={h} className="px-4 py-3 font-semibold">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {complaints.map((c) => (
              <tr key={c.id} className="border-t border-[#E5DFD2]">
                <td className="px-4 py-3 font-semibold text-[#292C29]">{c.id}</td>
                <td className="px-4">{c.propertyName}</td>
                <td className="px-4 text-[#77766E]">{c.category}</td>
                <td className="px-4">{c.title}</td>
                <td className="px-4">
                  <StatusBadge value={c.priority} />
                </td>
                <td className="px-4">
                  <StatusBadge value={c.status} />
                </td>
                <td className="px-4 text-[#77766E]">{new Date(c.createdAt).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
