'use client';

import React, { useState } from 'react';
import { Search, BadgeCheck, Trash2 } from 'lucide-react';
import { useApp } from '@/context/AppContext';

export default function AdminListingsPage() {
  const { properties, updateProperty, removeProperty } = useApp();
  const [q, setQ] = useState('');
  const [confirm, setConfirm] = useState<string | null>(null);
  const list = properties.filter((p) =>
    (p.name + p.locality + p.ownerName).toLowerCase().includes(q.toLowerCase())
  );

  return (
    <div className="space-y-6 pb-16 text-[#292C29]">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E5DFD2] pb-5">
        <div>
          <h2 className="font-serif text-3xl text-[#292C29]">Property listings ({properties.length})</h2>
          <p className="text-sm text-[#77766E] mt-1">
            Verify submitted photos and ownership details, or remove flagged listings.
          </p>
        </div>
        <div className="relative">
          <Search className="w-4 h-4 text-[#77766E] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search property, area, owner"
            className="pl-9 pr-3 py-2 rounded-[10px] border border-[#D4CCB9] bg-[#FAF7F0] text-xs text-[#292C29]"
          />
        </div>
      </div>

      <div className="bg-[#FAF7F0] border border-[#E5DFD2] rounded-[12px] overflow-x-auto">
        <table className="w-full text-xs text-left">
          <thead className="bg-[#F5F1E8] text-[#77766E] uppercase text-[11px] border-b border-[#E5DFD2]">
            <tr>
              {['Property', 'Owner', 'Locality', 'Beds', 'Docs', 'Verification', 'Actions'].map((h) => (
                <th key={h} className="px-4 py-3 font-semibold">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {list.map((p) => (
              <tr key={p.id} className="border-t border-[#E5DFD2]">
                <td className="px-4 py-3 font-semibold text-[#292C29]">{p.name}</td>
                <td className="px-4 text-[#292C29]">{p.ownerName}</td>
                <td className="px-4 text-[#77766E]">{p.locality}</td>
                <td className="px-4">
                  {p.totalBeds - p.availableBeds}/{p.totalBeds}
                </td>
                <td className="px-4 text-[#77766E]">Photos ({p.images.length}) · ownership proof</td>
                <td className="px-4">
                  {p.verified ? (
                    <span className="inline-flex items-center gap-1 text-[#253D35] font-semibold">
                      <BadgeCheck className="w-3.5 h-3.5" />
                      Verified
                    </span>
                  ) : (
                    <span className="text-[#8E5236] font-semibold">Pending review</span>
                  )}
                </td>
                <td className="px-4 space-x-1.5 whitespace-nowrap">
                  <button
                    type="button"
                    className="btn-mini bg-[#253D35] hover:bg-[#192F28] text-[#F5F1E8]"
                    onClick={() => updateProperty(p.id, { verified: !p.verified })}
                  >
                    {p.verified ? 'Unverify' : 'Approve'}
                  </button>
                  {confirm === p.id ? (
                    <>
                      <button
                        type="button"
                        className="btn-mini bg-[#7E3122] text-[#F5F1E8]"
                        onClick={() => {
                          removeProperty(p.id);
                          setConfirm(null);
                        }}
                      >
                        Confirm
                      </button>
                      <button
                        type="button"
                        className="btn-mini bg-[#E5DFD2] text-[#292C29]"
                        onClick={() => setConfirm(null)}
                      >
                        Cancel
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      className="btn-mini bg-[#F5E9E2] text-[#7E3122] hover:bg-[#E5DFD2]"
                      onClick={() => setConfirm(p.id)}
                    >
                      <Trash2 className="w-3 h-3" /> Remove
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
