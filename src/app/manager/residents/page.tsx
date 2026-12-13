'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import { useManagerProperty } from '@/components/ops/useManagerProperty';
import StatusBadge from '@/components/ops/StatusBadge';
import { formatINR } from '@/lib/utils';

export default function ManagerResidents() {
  const { property } = useManagerProperty();
  const { residents, updateResident, removeResident, addToast } = useApp();
  if (!property) return null;
  const mine = residents.filter((r) => r.propertyId === property.id);

  return (
    <div className="space-y-6 pb-16">
      <div className="border-b border-[#E5DFD2] pb-5">
        <h1 className="font-serif text-3xl text-[#292C29]">Residents &amp; rent</h1>
        <p className="text-sm text-[#77766E] mt-1">
          Verify uploaded rent proofs, issue receipts, and manage resident checkouts.
        </p>
      </div>

      <div className="bg-[#FAF7F0] border border-[#E5DFD2] rounded-[12px] overflow-x-auto">
        <table className="w-full text-xs text-left">
          <thead className="bg-[#F5F1E8] text-[#77766E] uppercase text-[11px] border-b border-[#E5DFD2]">
            <tr>
              {['Resident', 'Room / Bed', 'Rent', 'Paid', 'Balance', 'Status', 'Documents', 'Action'].map((h) => (
                <th key={h} className="px-4 py-3 font-semibold">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {mine.map((r) => {
              const bal = Math.max(r.rent - r.paid, 0);
              const st = bal === 0 ? 'paid' : r.paid > 0 ? 'partial' : 'due';
              const docsDone = Object.values(r.docs).filter(Boolean).length;
              return (
                <tr key={r.id} className="border-t border-[#E5DFD2] text-[#292C29]">
                  <td className="px-4 py-3 font-semibold">{r.name}</td>
                  <td className="px-4">
                    {r.roomNo} / {r.bed}
                  </td>
                  <td className="px-4">{formatINR(r.rent)}</td>
                  <td className="px-4">{formatINR(r.paid)}</td>
                  <td className="px-4 font-semibold text-[#8E5236]">{formatINR(bal)}</td>
                  <td className="px-4">
                    <StatusBadge value={st} />
                    {r.proof === 'uploaded' && (
                      <span className="ml-1.5 text-[11px] text-[#C98260] font-medium">
                        proof uploaded
                      </span>
                    )}
                  </td>
                  <td className="px-4">
                    {docsDone === 4 ? (
                      <span className="text-[#253D35] font-medium">Complete</span>
                    ) : (
                      <span className="text-[#8E5236] font-medium">{4 - docsDone} pending</span>
                    )}
                  </td>
                  <td className="px-4 space-x-1.5 whitespace-nowrap">
                    {r.proof === 'uploaded' && (
                      <button
                        type="button"
                        className="btn-mini bg-[#253D35] hover:bg-[#192F28] text-[#F5F1E8]"
                        onClick={() => {
                          updateResident(r.id, { paid: r.rent, proof: 'verified' });
                          addToast('Payment verified', `Receipt issued to ${r.name}.`, 'success');
                        }}
                      >
                        Verify &amp; issue receipt
                      </button>
                    )}
                    {bal > 0 && r.proof !== 'uploaded' && (
                      <button
                        type="button"
                        className="btn-mini bg-[#C98260] hover:bg-[#B26E4D] text-[#F5F1E8]"
                        onClick={() =>
                          addToast('Reminder sent', `${r.name} was reminded about ${formatINR(bal)}.`, 'info')
                        }
                      >
                        Remind
                      </button>
                    )}
                    <button
                      type="button"
                      className="btn-mini bg-[#E5DFD2] hover:bg-[#D4CCB9] text-[#292C29]"
                      onClick={() => {
                        if (window.confirm(`Check out ${r.name}? Their bed will become vacant.`)) {
                          removeResident(r.id);
                        }
                      }}
                    >
                      Check out
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
