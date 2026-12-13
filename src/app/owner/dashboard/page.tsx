'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useApp } from '@/context/AppContext';
import { calculateRoomMatch } from '@/lib/matchingEngine';
import { formatINR } from '@/lib/utils';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
} from 'recharts';
import { Clock, ArrowUpRight, Check, Plus } from 'lucide-react';

export default function OwnerDashboard() {
  const { properties, enquiries, tenantProfile, currentAccount, activePropertyId } = useApp();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const ownerProperties = properties.filter(
    (p) => p.ownerId === currentAccount?.id && (activePropertyId === 'all' || p.id === activePropertyId)
  );

  const totalBeds = ownerProperties.reduce((acc, p) => acc + p.totalBeds, 0);
  const vacantBeds = ownerProperties.reduce((acc, p) => acc + p.availableBeds, 0);
  const occupiedBeds = totalBeds - vacantBeds;
  const occupancyRate = totalBeds > 0 ? ((occupiedBeds / totalBeds) * 100).toFixed(1) : '0';
  const ownedPropertyIds = new Set(ownerProperties.map((p) => p.id));
  const pendingEnquiries = enquiries.filter((e) => ownedPropertyIds.has(e.propertyId) && e.status === 'pending');

  const occupancyTrendData = [
    { month: 'Jun', occupancy: 68 },
    { month: 'Jul', occupancy: 72 },
    { month: 'Aug', occupancy: 85 },
    { month: 'Sep', occupancy: 82 },
    { month: 'Oct', occupancy: 77.5 },
    { month: 'Nov (Est)', occupancy: 91 },
  ];

  const budgetDistData = [
    { range: '< ₹7k', students: 18 },
    { range: '₹7k–₹9k', students: 54 },
    { range: '₹9k–₹12k', students: 38 },
    { range: '> ₹12k', students: 16 },
  ];

  const targetProperty = ownerProperties[0] || null;
  const sampleMatch = targetProperty ? calculateRoomMatch(targetProperty, tenantProfile) : null;

  return (
    <div className="space-y-8 pb-16">
      <section className="bg-[#253D35] text-[#F5F1E8] rounded-[12px] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C98260]">
            Owner workspace
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#F5F1E8]">
            Welcome back, {currentAccount?.name}
          </h2>
          <p className="text-sm text-[#E5DFD2]/85 leading-relaxed">
            Managing {ownerProperties.length} {ownerProperties.length === 1 ? 'property' : 'properties'}. Review occupancy, enquiries, resident support, and room allocation from one place.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <Link
            href="/owner/rooms/add"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[10px] bg-[#F5F1E8] hover:bg-[#E5DFD2] text-[#292C29] text-xs font-medium"
          >
            <Plus className="w-4 h-4 text-[#253D35]" />
            <span>List new property</span>
          </Link>
          <Link
            href="/owner/requests"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[10px] border border-[#526B5C] hover:bg-[#192F28] text-[#F5F1E8] text-xs font-medium"
          >
            <Clock className="w-4 h-4 text-[#C98260]" />
            <span>{pendingEnquiries.length} pending enquiries</span>
          </Link>
        </div>
      </section>

      <section className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
        {[
          ['Properties', ownerProperties.length, 'Verified listings'],
          ['Total beds', totalBeds, 'Total capacity'],
          ['Occupied', occupiedBeds, 'Active residents'],
          ['Vacant beds', vacantBeds, 'Open now'],
          ['Occupancy', `${occupancyRate}%`, 'Across portfolio'],
          ['Pending enquiries', pendingEnquiries.length, 'Awaiting reply'],
        ].map(([label, val, sub]) => (
          <div key={label as string} className="bg-[#FAF7F0] p-4 rounded-[12px] border border-[#E5DFD2]">
            <span className="text-xs text-[#77766E] block">{label}</span>
            <strong className="font-serif text-2xl sm:text-3xl text-[#292C29] mt-1 block">{val}</strong>
            <span className="text-[11px] text-[#526B5C] block mt-0.5">{sub}</span>
          </div>
        ))}
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="bg-[#FAF7F0] p-5 sm:p-6 rounded-[12px] border border-[#E5DFD2] space-y-4">
          <div>
            <h3 className="font-serif text-xl text-[#292C29]">Monthly occupancy trend (%)</h3>
            <p className="text-xs text-[#77766E] mt-0.5">
              University intake peaks visible in August &amp; November
            </p>
          </div>
          <div className="h-60 w-full">
            {mounted && (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={occupancyTrendData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5DFD2" />
                  <XAxis dataKey="month" stroke="#77766E" fontSize={11} />
                  <YAxis stroke="#77766E" fontSize={11} domain={[50, 100]} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#FAF7F0',
                      borderColor: '#D4CCB9',
                      borderRadius: '10px',
                      color: '#292C29',
                      fontSize: '12px',
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="occupancy"
                    stroke="#253D35"
                    strokeWidth={2.5}
                    fill="#526B5C"
                    fillOpacity={0.2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            )}
          </div>
        </section>

        <section className="bg-[#FAF7F0] p-5 sm:p-6 rounded-[12px] border border-[#E5DFD2] space-y-4">
          <div>
            <h3 className="font-serif text-xl text-[#292C29]">Student budget distribution</h3>
            <p className="text-xs text-[#77766E] mt-0.5">
              Most demand sits between ₹7,000 and ₹9,000 per month
            </p>
          </div>
          <div className="h-60 w-full">
            {mounted && (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={budgetDistData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5DFD2" />
                  <XAxis dataKey="range" stroke="#77766E" fontSize={11} />
                  <YAxis stroke="#77766E" fontSize={11} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#FAF7F0',
                      borderColor: '#D4CCB9',
                      borderRadius: '10px',
                      color: '#292C29',
                      fontSize: '12px',
                    }}
                  />
                  <Bar dataKey="students" fill="#253D35" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </section>
      </div>

      <section className="bg-[#FAF7F0] p-6 rounded-[12px] border border-[#E5DFD2] space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#526B5C]">
              Prospective residents
            </p>
            <h3 className="font-serif text-2xl text-[#292C29] mt-0.5">
              Students looking near your properties
            </h3>
          </div>
          <Link
            href="/owner/tenants"
            className="text-xs font-medium text-[#253D35] hover:underline inline-flex items-center gap-1"
          >
            <span>View all candidates</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {targetProperty && sampleMatch ? (
          <div className="bg-[#F5F1E8] rounded-[10px] border border-[#E5DFD2] p-5 space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="relative w-14 h-14 rounded-[10px] overflow-hidden bg-[#E5DFD2] shrink-0">
                  <Image
                    src={tenantProfile.photoUrl}
                    alt={tenantProfile.name}
                    fill
                    sizes="56px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <strong className="text-[#292C29] text-base font-semibold">{tenantProfile.name}</strong>
                    <span className="text-xs text-[#77766E]">
                      ({tenantProfile.age}y, {tenantProfile.occupation})
                    </span>
                    <span className="text-xs font-medium text-[#253D35] bg-[#E5DFD2] px-2.5 py-0.5 rounded-[6px]">
                      {sampleMatch.totalScore}% fit
                    </span>
                  </div>
                  <p className="text-xs text-[#77766E] mt-0.5">
                    {tenantProfile.collegeOrWorkplace} · Budget {formatINR(tenantProfile.budgetMin)}–{formatINR(tenantProfile.budgetMax)}
                  </p>
                  <p className="text-xs text-[#526B5C] mt-1">
                    Matched for <strong>{targetProperty.name}</strong>
                  </p>
                </div>
              </div>

              <Link
                href="/owner/requests"
                className="px-4 py-2 rounded-[10px] bg-[#253D35] hover:bg-[#192F28] text-[#F5F1E8] font-medium text-xs self-start md:self-auto"
              >
                Review enquiries
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#292C29] pt-3 border-t border-[#E5DFD2]">
              {sampleMatch.pros.slice(0, 4).map((pro, i) => (
                <div key={i} className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-[#526B5C] shrink-0" />
                  <span>{pro}</span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <p className="text-sm text-[#77766E]">
            Add your first property to start matching with prospective students.
          </p>
        )}
      </section>
    </div>
  );
}
