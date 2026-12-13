'use client';

import React from 'react';
import { Property, TenantProfile, RoomScoreBreakdown } from '@/types';
import { getScoreBadgeColor, formatINR } from '@/lib/utils';
import { X, CheckCircle2, AlertTriangle } from 'lucide-react';

interface MatchBreakdownModalProps {
  property: Property;
  tenant: TenantProfile;
  breakdown: RoomScoreBreakdown;
  onClose: () => void;
}

export default function MatchBreakdownModal({
  property,
  tenant,
  breakdown,
  onClose,
}: MatchBreakdownModalProps) {
  const badgeStyle = getScoreBadgeColor(breakdown.totalScore);

  const criteriaList = [
    {
      title: 'Monthly budget',
      weight: '30%',
      score: breakdown.budgetScore,
      max: 30,
      description: `Rent is ${formatINR(property.monthlyRent)}/mo against your range of ${formatINR(tenant.budgetMin)} – ${formatINR(tenant.budgetMax)}.`,
    },
    {
      title: 'Campus & area distance',
      weight: '25%',
      score: breakdown.locationScore,
      max: 25,
      description: `Measured from ${tenant.collegeOrWorkplace} and your preferred area (${tenant.preferredLocation}).`,
    },
    {
      title: 'Room sharing type',
      weight: '15%',
      score: breakdown.roomTypeScore,
      max: 15,
      description: `Your preference: ${tenant.sharingPreference} sharing. Available: ${property.roomTypes.join(', ')}.`,
    },
    {
      title: 'Facilities checklist',
      weight: '15%',
      score: breakdown.amenitiesScore,
      max: 15,
      description: 'Checks your essential facilities such as Wi-Fi, AC, and housekeeping.',
    },
    {
      title: 'House rules & meals',
      weight: '10%',
      score: breakdown.lifestyleScore,
      max: 10,
      description: `Kitchen policy (${property.foodOptions.replace('-', ' ')}), quiet hours, and residence type.`,
    },
    {
      title: 'Move-in timing',
      weight: '5%',
      score: breakdown.availabilityScore,
      max: 5,
      description: `${property.availableBeds} beds open, ready from ${property.availableFrom}.`,
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#192F28]/50">
      <div className="bg-[#FAF7F0] rounded-[12px] max-w-xl w-full p-5 sm:p-7 border border-[#E5DFD2] max-h-[90vh] overflow-y-auto space-y-5">
        <div className="flex items-start justify-between gap-4 border-b border-[#E5DFD2] pb-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#526B5C]">
              Property fit summary
            </p>
            <h3 className="font-serif text-2xl text-[#292C29] mt-0.5">{property.name}</h3>
            <p className="text-xs text-[#77766E]">
              Compared with {tenant.name.split(' ')[0]}&apos;s living preferences
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-[8px] text-[#77766E] hover:text-[#292C29] hover:bg-[#E5DFD2]"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className={`p-4 rounded-[10px] border ${badgeStyle.border} ${badgeStyle.bg} flex items-center justify-between gap-4`}>
          <div>
            <div className="text-xs font-medium opacity-85">Overall compatibility</div>
            <div className="font-serif text-3xl mt-0.5">{breakdown.totalScore}%</div>
            <div className="text-xs font-semibold mt-0.5">{badgeStyle.label}</div>
          </div>
          <p className="text-xs max-w-[210px] text-right opacity-90 leading-relaxed">
            Calculated from budget, commute distance, room type, facilities, house rules, and availability.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="p-4 rounded-[10px] bg-[#F5F1E8] border border-[#E5DFD2] space-y-2">
            <h5 className="flex items-center gap-1.5 text-xs font-semibold text-[#253D35]">
              <CheckCircle2 className="w-4 h-4" />
              <span>What works well</span>
            </h5>
            <ul className="space-y-1.5 text-xs text-[#292C29]">
              {breakdown.pros.map((pro, i) => (
                <li key={i}>• {pro}</li>
              ))}
            </ul>
          </div>

          <div className="p-4 rounded-[10px] bg-[#F5F1E8] border border-[#E5DFD2] space-y-2">
            <h5 className="flex items-center gap-1.5 text-xs font-semibold text-[#C98260]">
              <AlertTriangle className="w-4 h-4" />
              <span>Things to keep in mind</span>
            </h5>
            {breakdown.concerns.length > 0 ? (
              <ul className="space-y-1.5 text-xs text-[#292C29]">
                {breakdown.concerns.map((con, i) => (
                  <li key={i}>• {con}</li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-[#77766E]">No notable trade-offs found.</p>
            )}
          </div>
        </div>

        <div className="space-y-2.5">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-[#77766E]">
            Category breakdown
          </h4>
          {criteriaList.map((crit) => {
            const pct = Math.round((crit.score / crit.max) * 100);
            return (
              <div key={crit.title} className="p-3 rounded-[10px] bg-[#F5F1E8] border border-[#E5DFD2] text-xs">
                <div className="flex items-center justify-between font-medium text-[#292C29] mb-1">
                  <span>
                    {crit.title}{' '}
                    <span className="text-[#77766E] font-normal">({crit.weight})</span>
                  </span>
                  <span>
                    {crit.score} / {crit.max}
                  </span>
                </div>
                <div className="w-full bg-[#E5DFD2] h-1.5 rounded-full overflow-hidden my-1.5">
                  <div
                    className="h-full rounded-full bg-[#253D35]"
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <p className="text-[11px] text-[#77766E]">{crit.description}</p>
              </div>
            );
          })}
        </div>

        <div className="pt-3 border-t border-[#E5DFD2] flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-[10px] bg-[#253D35] hover:bg-[#192F28] text-[#F5F1E8] text-xs font-medium"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
