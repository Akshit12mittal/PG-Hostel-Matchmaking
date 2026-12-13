'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Property, TenantProfile } from '@/types';
import { calculateRoomMatch } from '@/lib/matchingEngine';
import { useApp } from '@/context/AppContext';
import { formatINR, getScoreBadgeColor } from '@/lib/utils';
import { MapPin, Heart, Scale, BedDouble, Check, ChevronRight } from 'lucide-react';
import MatchBreakdownModal from './MatchBreakdownModal';

interface PropertyCardProps {
  property: Property;
  tenant?: TenantProfile;
  showMatchBreakdown?: boolean;
}

export default function PropertyCard({ property, tenant: propTenant }: PropertyCardProps) {
  const {
    tenantProfile: ctxTenant,
    savedPropertyIds,
    toggleSaveProperty,
    comparePropertyIds,
    toggleCompareProperty,
  } = useApp();

  const tenant = propTenant || ctxTenant;
  const match = calculateRoomMatch(property, tenant);
  const badgeStyle = getScoreBadgeColor(match.totalScore);
  const isSaved = savedPropertyIds.includes(property.id);
  const isCompared = comparePropertyIds.includes(property.id);
  const [modalOpen, setModalOpen] = useState(false);

  const landmark =
    property.distanceLandmarks.find(
      (l) =>
        tenant.collegeOrWorkplace &&
        l.landmark.toLowerCase().includes(tenant.collegeOrWorkplace.toLowerCase())
    ) ||
    property.distanceLandmarks[0] || { landmark: 'Campus Hub', distanceKm: 1.5 };

  return (
    <>
      <article className="group bg-[#FAF7F0] rounded-[12px] border border-[#E5DFD2] hover:border-[#526B5C] transition-colors flex flex-col overflow-hidden">
        {/* Property Photograph */}
        <div className="relative h-56 w-full overflow-hidden bg-[#E5DFD2]">
          <Link href={`/tenant/rooms/${property.id}`} className="block w-full h-full">
            <Image
              src={
                property.images[0] ||
                'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80'
              }
              alt={property.name}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover group-hover:scale-[1.02] transition-transform duration-300"
            />
          </Link>

          {/* Top-left Match Score Button */}
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className={`absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-[8px] text-xs font-semibold border border-[#E5DFD2]/40 ${badgeStyle.bg}`}
            title="See why this place fits your preferences"
          >
            <span>{match.totalScore}% fit</span>
          </button>

          {/* Top-right Save & Compare */}
          <div className="absolute top-3 right-3 flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => toggleCompareProperty(property.id)}
              className={`p-2 rounded-[8px] transition-colors border ${
                isCompared
                  ? 'bg-[#253D35] text-[#F5F1E8] border-[#253D35]'
                  : 'bg-[#FAF7F0]/95 text-[#292C29] border-[#E5DFD2] hover:bg-[#E5DFD2]'
              }`}
              title={isCompared ? 'Remove from comparison' : 'Compare property'}
              aria-label="Compare property"
            >
              <Scale className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => toggleSaveProperty(property.id)}
              className={`p-2 rounded-[8px] transition-colors border ${
                isSaved
                  ? 'bg-[#C98260] text-[#F5F1E8] border-[#C98260]'
                  : 'bg-[#FAF7F0]/95 text-[#292C29] border-[#E5DFD2] hover:bg-[#E5DFD2]'
              }`}
              title={isSaved ? 'Remove from saved' : 'Save property'}
              aria-label="Save property"
            >
              <Heart className={`w-3.5 h-3.5 ${isSaved ? 'fill-[#F5F1E8]' : ''}`} />
            </button>
          </div>

          {/* Bottom strip: PG type & locality */}
          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
            <span className="px-2.5 py-1 rounded-[8px] bg-[#192F28]/90 text-[#F5F1E8] text-xs font-medium capitalize">
              {property.genderType === 'boys'
                ? 'Boys PG'
                : property.genderType === 'girls'
                ? 'Girls PG'
                : 'Co-ed'}
            </span>
            <span className="px-2.5 py-1 rounded-[8px] bg-[#FAF7F0]/95 text-[#292C29] text-xs font-medium">
              {property.locality}
            </span>
          </div>
        </div>

        {/* Marketplace Details */}
        <div className="p-5 flex-1 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <div className="flex items-baseline justify-between gap-3">
              <Link
                href={`/tenant/rooms/${property.id}`}
                className="text-lg font-semibold text-[#292C29] hover:text-[#253D35] line-clamp-1"
              >
                {property.name}
              </Link>
              <div className="text-right shrink-0">
                <span className="text-base font-semibold text-[#253D35]">
                  {formatINR(property.monthlyRent)}
                </span>
                <span className="text-xs text-[#77766E]">/mo</span>
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 text-xs text-[#77766E]">
              <span className="flex items-center gap-1.5 min-w-0">
                <MapPin className="w-3.5 h-3.5 text-[#526B5C] shrink-0" />
                <span className="truncate">
                  {landmark.distanceKm} km from {landmark.landmark}
                </span>
              </span>
              <span className="flex items-center gap-1 text-[#253D35] font-medium shrink-0">
                <BedDouble className="w-3.5 h-3.5" />
                {property.availableBeds} open
              </span>
            </div>

            <p className="text-xs text-[#77766E] capitalize">
              {property.roomTypes.join(' & ')} sharing ·{' '}
              {property.mealsIncluded ? 'Meals included' : property.foodOptions.replace('-', ' ')} ·{' '}
              {property.amenities.slice(0, 3).join(', ')}
            </p>

            {/* Human explanation */}
            <div className="pt-2 border-t border-[#E5DFD2] space-y-1">
              {match.pros.slice(0, 2).map((pro, idx) => (
                <div key={idx} className="flex items-start gap-1.5 text-xs text-[#292C29]">
                  <Check className="w-3.5 h-3.5 text-[#526B5C] shrink-0 mt-0.5" />
                  <span className="line-clamp-1">{pro}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-3 border-t border-[#E5DFD2] flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="text-xs font-medium text-[#526B5C] hover:text-[#253D35] underline underline-offset-2"
            >
              Why it fits ({match.totalScore}%)
            </button>
            <Link
              href={`/tenant/rooms/${property.id}`}
              className="inline-flex items-center gap-1 px-3.5 py-2 rounded-[10px] bg-[#253D35] hover:bg-[#192F28] text-[#F5F1E8] text-xs font-medium"
            >
              <span>View property</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </article>

      {modalOpen && (
        <MatchBreakdownModal
          property={property}
          tenant={tenant}
          breakdown={match}
          onClose={() => setModalOpen(false)}
        />
      )}
    </>
  );
}
