'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import { calculateRoomMatch } from '@/lib/matchingEngine';
import { formatINR } from '@/lib/utils';
import { GraduationCap, MapPin, Check } from 'lucide-react';

export default function OwnerTenantsPage() {
  const { tenantProfile, properties, currentAccount } = useApp();
  const ownerProps = properties.filter((p) => p.ownerId === currentAccount?.id);
  const targetProperty = ownerProps[0] || properties[0];
  const match = targetProperty ? calculateRoomMatch(targetProperty, tenantProfile) : null;

  return (
    <div className="space-y-6 pb-16">
      <div className="border-b border-[#E5DFD2] pb-5">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#526B5C]">
          Prospective students
        </p>
        <h2 className="font-serif text-3xl text-[#292C29] mt-1">Student applicants</h2>
        <p className="text-sm text-[#77766E] mt-1">
          Students actively looking for rooms matching your budget and house rules.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-[#FAF7F0] rounded-[12px] border border-[#E5DFD2] p-6 space-y-4">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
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
                <h3 className="font-semibold text-base text-[#292C29]">{tenantProfile.name}</h3>
                <p className="text-xs text-[#77766E] flex items-center gap-1 mt-0.5">
                  <GraduationCap className="w-3.5 h-3.5 text-[#526B5C]" />
                  <span>{tenantProfile.collegeOrWorkplace} ({tenantProfile.age}y)</span>
                </p>
                <p className="text-xs text-[#77766E] mt-0.5 flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-[#526B5C]" />
                  <span>Seeking {tenantProfile.preferredLocation} (≤{tenantProfile.maxDistanceKm} km)</span>
                </p>
              </div>
            </div>

            {match && (
              <div className="text-right shrink-0">
                <span className="font-serif text-2xl text-[#253D35] block">{match.totalScore}%</span>
                <span className="text-[11px] text-[#77766E]">Property fit</span>
              </div>
            )}
          </div>

          <div className="p-3.5 rounded-[10px] bg-[#F5F1E8] border border-[#E5DFD2] text-xs space-y-1.5">
            <div className="flex justify-between">
              <span className="text-[#77766E]">Monthly budget</span>
              <strong className="text-[#292C29] font-semibold">
                {formatINR(tenantProfile.budgetMin)} – {formatINR(tenantProfile.budgetMax)}
              </strong>
            </div>
            <div className="flex justify-between">
              <span className="text-[#77766E]">Room sharing</span>
              <span className="text-[#292C29] capitalize">{tenantProfile.sharingPreference} sharing</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#77766E]">Food habits</span>
              <span className="text-[#292C29] capitalize">{tenantProfile.foodPreference}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#77766E]">Move-in target</span>
              <span className="text-[#253D35] font-medium">{tenantProfile.preferredMoveInDate}</span>
            </div>
          </div>

          <div className="flex items-center justify-between pt-1">
            <span className="text-xs text-[#526B5C] font-medium flex items-center gap-1">
              <Check className="w-3.5 h-3.5" />
              Active profile
            </span>
            <Link
              href="/owner/requests"
              className="px-4 py-2 rounded-[10px] bg-[#253D35] hover:bg-[#192F28] text-[#F5F1E8] font-medium text-xs"
            >
              Open enquiries
            </Link>
          </div>
        </div>

        <div className="bg-[#FAF7F0] rounded-[12px] border border-[#E5DFD2] p-6 space-y-4">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="relative w-14 h-14 rounded-[10px] overflow-hidden bg-[#E5DFD2] shrink-0">
                <Image
                  src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80"
                  alt="Rohit Batra"
                  fill
                  sizes="56px"
                  className="object-cover"
                />
              </div>
              <div>
                <h3 className="font-semibold text-base text-[#292C29]">Rohit Batra</h3>
                <p className="text-xs text-[#77766E] flex items-center gap-1 mt-0.5">
                  <GraduationCap className="w-3.5 h-3.5 text-[#526B5C]" />
                  <span>Software Engineer, Infosys RGCTP (24y)</span>
                </p>
                <p className="text-xs text-[#77766E] mt-0.5 flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-[#526B5C]" />
                  <span>Seeking Sector 22 / Sector 35</span>
                </p>
              </div>
            </div>

            <div className="text-right shrink-0">
              <span className="font-serif text-2xl text-[#253D35] block">92%</span>
              <span className="text-[11px] text-[#77766E]">Property fit</span>
            </div>
          </div>

          <div className="p-3.5 rounded-[10px] bg-[#F5F1E8] border border-[#E5DFD2] text-xs space-y-1.5">
            <div className="flex justify-between">
              <span className="text-[#77766E]">Monthly budget</span>
              <strong className="text-[#292C29] font-semibold">₹10,000 – ₹13,000</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-[#77766E]">Room sharing</span>
              <span className="text-[#292C29]">Single room</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#77766E]">Food habits</span>
              <span className="text-[#292C29]">No preference</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#77766E]">Move-in target</span>
              <span className="text-[#253D35] font-medium">2026-11-04</span>
            </div>
          </div>

          <div className="flex items-center justify-between pt-1">
            <span className="text-xs text-[#526B5C] font-medium flex items-center gap-1">
              <Check className="w-3.5 h-3.5" />
              Fits single room listings
            </span>
            <Link
              href="/owner/requests"
              className="px-4 py-2 rounded-[10px] border border-[#D4CCB9] bg-[#F5F1E8] hover:bg-[#E5DFD2] text-[#292C29] font-medium text-xs"
            >
              View enquiry
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
