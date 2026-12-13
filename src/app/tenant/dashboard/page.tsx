'use client';

import React from 'react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import { calculateRoomMatch, calculateRoommateMatch } from '@/lib/matchingEngine';
import PropertyCard from '@/components/tenant/PropertyCard';
import RoommateCard from '@/components/tenant/RoommateCard';
import { formatINR } from '@/lib/utils';
import { ArrowRight, SlidersHorizontal, Compass } from 'lucide-react';

export default function TenantDashboard() {
  const {
    tenantProfile,
    properties,
    roommates,
    savedPropertyIds,
    enquiries,
    currentAccount,
  } = useApp();

  const matchedProperties = properties
    .map((prop) => ({
      property: prop,
      match: calculateRoomMatch(prop, tenantProfile),
    }))
    .sort((a, b) => b.match.totalScore - a.match.totalScore);

  const matchedRoommates = roommates
    .map((rm) => ({
      roommate: rm,
      match: calculateRoommateMatch(rm, tenantProfile),
    }))
    .sort((a, b) => b.match.totalScore - a.match.totalScore);

  const highMatchRoomsCount = matchedProperties.filter((p) => p.match.totalScore >= 70).length;
  const highMatchRoommatesCount = matchedRoommates.filter((r) => r.match.totalScore >= 75).length;

  const activeId = currentAccount?.id || tenantProfile.id;
  const myEnquiries = enquiries.filter(
    (e) => e.tenantId === activeId || e.tenantEmail === tenantProfile.email
  );
  const activeEnquiries = myEnquiries.filter(
    (e) => e.status !== 'rejected' && e.status !== 'completed'
  );
  const scheduledVisitCount = myEnquiries.filter((e) => e.status === 'visit-scheduled').length;

  return (
    <div className="space-y-10 pb-12">
      {/* Editorial Header Summary (Solid Deep Forest Green, no gradients) */}
      <section className="bg-[#253D35] text-[#F5F1E8] rounded-[12px] p-6 sm:p-8 border border-[#192F28]">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-2.5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C98260]">
              Your search overview
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#F5F1E8]">
              Places near {tenantProfile.collegeOrWorkplace}
            </h2>
            <p className="text-sm text-[#E5DFD2]/85 leading-relaxed">
              Showing PGs and potential roommates matched to your {formatINR(tenantProfile.budgetMin)}–{formatINR(tenantProfile.budgetMax)} monthly budget and {tenantProfile.preferredLocation} preference.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/tenant/rooms"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[10px] bg-[#F5F1E8] hover:bg-[#E5DFD2] text-[#292C29] text-xs font-medium"
            >
              <Compass className="w-4 h-4 text-[#253D35]" />
              <span>Browse {properties.length} PGs</span>
            </Link>
            <Link
              href="/tenant/preferences"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[10px] border border-[#526B5C] hover:bg-[#192F28] text-[#F5F1E8] text-xs font-medium"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Your living preferences</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Quiet Summary Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Link
          href="/tenant/matches"
          className="bg-[#FAF7F0] p-5 rounded-[12px] border border-[#E5DFD2] hover:border-[#526B5C] transition-colors"
        >
          <span className="text-xs text-[#77766E] block">Strong room fits</span>
          <strong className="font-serif text-3xl text-[#292C29] mt-1 block">{highMatchRoomsCount}</strong>
          <span className="text-xs text-[#526B5C] mt-1 block">70%+ match with your criteria</span>
        </Link>

        <Link
          href="/tenant/roommates"
          className="bg-[#FAF7F0] p-5 rounded-[12px] border border-[#E5DFD2] hover:border-[#526B5C] transition-colors"
        >
          <span className="text-xs text-[#77766E] block">Compatible roommates</span>
          <strong className="font-serif text-3xl text-[#292C29] mt-1 block">{highMatchRoommatesCount}</strong>
          <span className="text-xs text-[#526B5C] mt-1 block">Similar sleep &amp; study habits</span>
        </Link>

        <Link
          href="/tenant/rooms?filter=saved"
          className="bg-[#FAF7F0] p-5 rounded-[12px] border border-[#E5DFD2] hover:border-[#526B5C] transition-colors"
        >
          <span className="text-xs text-[#77766E] block">Saved rooms</span>
          <strong className="font-serif text-3xl text-[#292C29] mt-1 block">{savedPropertyIds.length}</strong>
          <span className="text-xs text-[#77766E] mt-1 block">In your shortlist</span>
        </Link>

        <Link
          href="/tenant/requests"
          className="bg-[#FAF7F0] p-5 rounded-[12px] border border-[#E5DFD2] hover:border-[#526B5C] transition-colors"
        >
          <span className="text-xs text-[#77766E] block">Active enquiries</span>
          <strong className="font-serif text-3xl text-[#292C29] mt-1 block">{activeEnquiries.length}</strong>
          <span className="text-xs text-[#C98260] mt-1 block">
            {scheduledVisitCount > 0 ? `${scheduledVisitCount} visit scheduled` : 'View replies'}
          </span>
        </Link>
      </section>

      {/* Recommended Rooms */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-[#E5DFD2] pb-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#526B5C]">
              Near {tenantProfile.preferredLocation}
            </p>
            <h3 className="font-serif text-2xl sm:text-3xl text-[#292C29] mt-0.5">
              Rooms that fit your routine
            </h3>
          </div>
          <Link
            href="/tenant/rooms"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#253D35] hover:underline underline-offset-4"
          >
            <span>Explore all {matchedProperties.length} properties</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {matchedProperties.slice(0, 3).map(({ property }) => (
            <PropertyCard key={property.id} property={property} tenant={tenantProfile} />
          ))}
        </div>
      </section>

      {/* Suggested Roommates */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-[#E5DFD2] pb-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#526B5C]">
              Roommate compatibility
            </p>
            <h3 className="font-serif text-2xl sm:text-3xl text-[#292C29] mt-0.5">
              Meet people with similar habits
            </h3>
          </div>
          <Link
            href="/tenant/roommates"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#253D35] hover:underline underline-offset-4"
          >
            <span>See all {matchedRoommates.length} profiles</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {matchedRoommates.slice(0, 3).map(({ roommate }) => (
            <RoommateCard key={roommate.id} roommate={roommate} />
          ))}
        </div>
      </section>
    </div>
  );
}
