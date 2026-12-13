'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import { calculateRoommateMatch } from '@/lib/matchingEngine';
import { residentToRoommate } from '@/data/demoData';
import { formatINR } from '@/lib/utils';
import ResidentNav from '@/components/ops/ResidentNav';
import NotResident from '@/components/ops/NotResident';
import StatusBadge from '@/components/ops/StatusBadge';
import { BedDouble, Users, Wallet, FileCheck2, Upload } from 'lucide-react';

export default function ResidentHome() {
  const { residents, properties, tenantProfile, currentAccount, updateResident, addToast } = useApp();
  const me = residents.find((r) => r.tenantId === currentAccount?.id);
  const prop = properties.find((p) => p.id === me?.propertyId);

  if (!me || !prop) {
    return (
      <div>
        <ResidentNav />
        <NotResident />
      </div>
    );
  }

  const roommates = residents.filter((r) => r.roomId === me.roomId && r.id !== me.id);
  const balance = me.rent - me.paid;
  const status = balance <= 0 ? 'paid' : me.paid > 0 ? 'partial' : 'due';
  const docs: [string, keyof typeof me.docs][] = [
    ['Rental agreement', 'agreement'],
    ['ID proof', 'idProof'],
    ['Security deposit receipt', 'deposit'],
    ['Emergency contact', 'emergency'],
  ];

  return (
    <div className="space-y-6 pb-16">
      <ResidentNav />

      <div className="border-b border-[#E5DFD2] pb-4">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#526B5C]">
          Current residence
        </p>
        <h1 className="font-serif text-3xl text-[#292C29] mt-1">Welcome home, {tenantProfile.name.split(' ')[0]}</h1>
        <p className="text-sm text-[#77766E] mt-0.5">
          {prop.name} · {prop.locality}, {prop.city}
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="bg-[#FAF7F0] border border-[#E5DFD2] rounded-[12px] p-5 space-y-1.5">
          <BedDouble className="w-4 h-4 text-[#526B5C]" />
          <p className="text-xs text-[#77766E]">My room</p>
          <p className="font-serif text-2xl text-[#292C29]">
            Room {me.roomNo} · Bed {me.bed}
          </p>
          <p className="text-xs text-[#77766E]">Quiet hours: {prop.quietHours}</p>
        </div>

        <div className="bg-[#FAF7F0] border border-[#E5DFD2] rounded-[12px] p-5 space-y-1.5">
          <div className="flex items-center justify-between">
            <Wallet className="w-4 h-4 text-[#526B5C]" />
            <StatusBadge value={status} />
          </div>
          <p className="text-xs text-[#77766E]">Rent this month</p>
          <p className="font-serif text-2xl text-[#292C29]">{formatINR(me.rent)}</p>
          <p className="text-xs text-[#77766E]">
            Paid {formatINR(me.paid)} · Balance{' '}
            <strong className="text-[#8E5236]">{formatINR(Math.max(balance, 0))}</strong>
          </p>
        </div>

        <div className="bg-[#FAF7F0] border border-[#E5DFD2] rounded-[12px] p-5 space-y-1.5">
          <FileCheck2 className="w-4 h-4 text-[#526B5C]" />
          <p className="text-xs text-[#77766E]">Documents</p>
          <p className="font-serif text-2xl text-[#292C29]">
            {Object.values(me.docs).filter(Boolean).length} of 4 complete
          </p>
          <p className="text-xs text-[#77766E]">Check-in paperwork</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-5">
        <section className="bg-[#FAF7F0] border border-[#E5DFD2] rounded-[12px] p-5 sm:p-6 space-y-3">
          <h2 className="font-serif text-xl text-[#292C29] flex items-center gap-2">
            <Wallet className="w-4 h-4 text-[#526B5C]" /> Rent &amp; payments
          </h2>
          {me.proof === 'verified' && balance <= 0 && (
            <p className="text-xs bg-[#E5DFD2]/60 text-[#253D35] rounded-[10px] p-3">
              Receipt issued. Rent for this month is fully paid.
            </p>
          )}
          {me.proof === 'uploaded' && (
            <p className="text-xs bg-[#F5E9E2] text-[#8E5236] rounded-[10px] p-3">
              Payment proof uploaded. Waiting for your manager to verify and issue a receipt.
            </p>
          )}
          {balance > 0 && me.proof !== 'uploaded' && (
            <button
              type="button"
              onClick={() => {
                updateResident(me.id, { proof: 'uploaded' });
                addToast(
                  'Payment proof uploaded',
                  `Receipt for ${formatINR(balance)} sent to your manager.`,
                  'success'
                );
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[10px] bg-[#253D35] hover:bg-[#192F28] text-[#F5F1E8] text-xs font-medium"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>Upload payment proof ({formatINR(balance)})</span>
            </button>
          )}
          <p className="text-xs text-[#77766E]">
            Your manager verifies uploaded rent receipts from their Residents &amp; Rent portal.
          </p>
        </section>

        <section className="bg-[#FAF7F0] border border-[#E5DFD2] rounded-[12px] p-5 sm:p-6 space-y-3">
          <h2 className="font-serif text-xl text-[#292C29] flex items-center gap-2">
            <FileCheck2 className="w-4 h-4 text-[#526B5C]" /> My documents
          </h2>
          <div className="divide-y divide-[#E5DFD2]">
            {docs.map(([label, key]) => (
              <div key={key} className="flex items-center justify-between py-2.5 text-sm">
                <span className="text-[#292C29]">{label}</span>
                {me.docs[key] ? (
                  <span className="text-xs font-medium text-[#253D35]">Received</span>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      updateResident(me.id, { docs: { ...me.docs, [key]: true } });
                      addToast('Document uploaded', `${label} sent to the manager.`, 'success');
                    }}
                    className="text-xs font-medium text-[#253D35] border border-[#D4CCB9] bg-[#F5F1E8] hover:bg-[#E5DFD2] rounded-[8px] px-3 py-1"
                  >
                    Upload
                  </button>
                )}
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="bg-[#FAF7F0] border border-[#E5DFD2] rounded-[12px] p-5 sm:p-6 space-y-3">
        <h2 className="font-serif text-xl text-[#292C29] flex items-center gap-2">
          <Users className="w-4 h-4 text-[#526B5C]" /> My roommate{roommates.length === 1 ? '' : 's'}
        </h2>
        {roommates.length === 0 && (
          <p className="text-sm text-[#77766E]">You have the room to yourself right now.</p>
        )}
        <div className="space-y-3">
          {roommates.map((r) => {
            const s = calculateRoommateMatch(residentToRoommate(r), tenantProfile);
            return (
              <div key={r.id} className="bg-[#F5F1E8] border border-[#E5DFD2] rounded-[10px] p-4 text-sm">
                <div className="flex items-center justify-between gap-2">
                  <strong className="font-semibold text-[#292C29]">{r.name}</strong>
                  <span className="text-xs font-medium text-[#253D35] bg-[#E5DFD2] px-2.5 py-0.5 rounded-[6px]">
                    {Math.round(s.totalScore)}% compatible
                  </span>
                </div>
                <p className="text-xs text-[#77766E] mt-1">
                  {s.pros.slice(0, 2).join(' · ')}
                  {s.concerns.length ? ` — worth noting: ${s.concerns[0]}` : ''}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
