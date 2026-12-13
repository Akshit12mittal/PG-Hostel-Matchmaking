'use client';

import React from 'react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import { ArrowRight, RotateCcw } from 'lucide-react';

export default function AdminDashboard() {
  const { properties, enquiries, resetDemoData, accounts, residents } = useApp();

  const totalBeds = properties.reduce((acc, p) => acc + p.totalBeds, 0);
  const vacantBeds = properties.reduce((acc, p) => acc + p.availableBeds, 0);
  const occupiedBeds = totalBeds - vacantBeds;
  const avgOccupancy = totalBeds > 0 ? ((occupiedBeds / totalBeds) * 100).toFixed(1) : '0';
  const ownerCount = accounts.filter((a) => a.role === 'owner').length;
  const managerCount = accounts.filter((a) => a.role === 'manager').length;
  const activeAccounts = accounts.filter((a) => a.status === 'active').length;
  const suspendedAccounts = accounts.filter((a) => a.status === 'suspended').length;

  return (
    <div className="space-y-8 pb-16">
      <section className="bg-[#253D35] text-[#F5F1E8] rounded-[12px] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C98260]">
            Platform supervision
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#F5F1E8]">
            RoomSync Platform Overview
          </h2>
          <p className="text-sm text-[#E5DFD2]/85 leading-relaxed">
            Verify listings, manage owner and manager access, and track aggregate occupancy across the platform.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              if (window.confirm('Reset all demo state to fresh sample data?')) {
                resetDemoData();
              }
            }}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[10px] bg-[#192F28] hover:bg-[#13241E] border border-[#526B5C]/40 text-[#F5F1E8] text-xs font-medium"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset sample data</span>
          </button>
          <Link
            href="/admin/listings"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-[10px] bg-[#F5F1E8] hover:bg-[#E5DFD2] text-[#292C29] text-xs font-medium"
          >
            <span>Review listings</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

      <section className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {[
          ['Residents', residents.length, 'Across all PGs'],
          ['PG owners', ownerCount, 'Registered hosts'],
          ['Properties', properties.length, 'Active listings'],
          ['Total beds', totalBeds, 'Platform capacity'],
          ['Occupancy', `${avgOccupancy}%`, 'Current fill rate'],
          ['Enquiries', enquiries.length, 'Total submitted'],
        ].map(([label, val, sub]) => (
          <div key={label as string} className="bg-[#FAF7F0] p-4 rounded-[12px] border border-[#E5DFD2]">
            <span className="text-xs text-[#77766E] block">{label}</span>
            <strong className="font-serif text-2xl sm:text-3xl text-[#292C29] mt-1 block">{val}</strong>
            <span className="text-[11px] text-[#526B5C] block mt-0.5">{sub}</span>
          </div>
        ))}
      </section>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          ['Registered accounts', accounts.length],
          ['Active accounts', activeAccounts],
          ['Suspended accounts', suspendedAccounts],
          ['PG managers', managerCount],
        ].map(([label, value]) => (
          <div key={label as string} className="rounded-[12px] border border-[#E5DFD2] bg-[#FAF7F0] p-5">
            <p className="text-xs text-[#77766E]">{label}</p>
            <p className="mt-1 font-serif text-3xl text-[#292C29]">{value}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
