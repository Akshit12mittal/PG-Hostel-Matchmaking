'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import { calculateRoomMatch } from '@/lib/matchingEngine';
import PropertyCard from '@/components/tenant/PropertyCard';
import MatchBreakdownModal from '@/components/tenant/MatchBreakdownModal';
import { formatINR } from '@/lib/utils';
import { Property, RoomScoreBreakdown } from '@/types';
import { SlidersHorizontal, CheckCircle2, AlertTriangle, MapPin, Check } from 'lucide-react';

type MatchFilterTab = 'highest' | 'lowest-price' | 'nearest' | 'amenities';

interface ScoredMatch {
  property: Property;
  match: RoomScoreBreakdown;
  distanceKm: number;
}

export default function TenantMatchesPage() {
  const { properties, tenantProfile } = useApp();
  const [filterType, setFilterType] = useState<MatchFilterTab>('highest');
  const [selectedPropForAnalysis, setSelectedPropForAnalysis] = useState<ScoredMatch | null>(null);

  const scoredMatches = useMemo<ScoredMatch[]>(() => {
    return properties
      .map((property) => {
        const match = calculateRoomMatch(property, tenantProfile);
        const nearestLandmark =
          property.distanceLandmarks.find(
            (l) =>
              tenantProfile.collegeOrWorkplace &&
              l.landmark.toLowerCase().includes(tenantProfile.collegeOrWorkplace.toLowerCase())
          ) ||
          property.distanceLandmarks[0] || { distanceKm: 2.0 };

        return {
          property,
          match,
          distanceKm: nearestLandmark.distanceKm,
        };
      })
      .sort((a, b) => {
        if (filterType === 'highest') return b.match.totalScore - a.match.totalScore;
        if (filterType === 'lowest-price') return a.property.monthlyRent - b.property.monthlyRent;
        if (filterType === 'nearest') return a.distanceKm - b.distanceKm;
        if (filterType === 'amenities') return b.match.amenitiesScore - a.match.amenitiesScore;
        return 0;
      });
  }, [properties, tenantProfile, filterType]);

  const topMatch = scoredMatches[0];

  return (
    <div className="space-y-8 pb-16">
      <section className="bg-[#253D35] text-[#F5F1E8] rounded-[12px] p-6 sm:p-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C98260]">
            Tailored recommendations
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#F5F1E8]">
            Matched to your budget &amp; routine
          </h2>
          <p className="text-sm text-[#E5DFD2]/85 leading-relaxed">
            Ranked by how closely each PG aligns with your monthly budget, commute distance, sharing type, essential facilities, and house rules.
          </p>
        </div>

        <Link
          href="/tenant/preferences"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[10px] bg-[#F5F1E8] hover:bg-[#E5DFD2] text-[#292C29] text-xs font-medium shrink-0 self-start md:self-auto"
        >
          <SlidersHorizontal className="w-3.5 h-3.5 text-[#253D35]" />
          <span>Update living preferences</span>
        </Link>
      </section>

      {topMatch && (
        <section className="bg-[#FAF7F0] rounded-[12px] border border-[#E5DFD2] p-6 sm:p-7 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#E5DFD2] pb-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#526B5C]">
                Closest match for you
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#292C29] mt-0.5">
                {topMatch.property.name}
              </h3>
              <p className="text-xs text-[#77766E] flex items-center gap-1.5 mt-1">
                <MapPin className="w-3.5 h-3.5 text-[#526B5C]" />
                <span>{topMatch.property.address}, {topMatch.property.locality}</span>
                <span>·</span>
                <strong className="text-[#253D35]">{formatINR(topMatch.property.monthlyRent)}/mo</strong>
              </p>
            </div>

            <div className="flex items-center gap-4">
              <div className="text-right">
                <span className="font-serif text-3xl sm:text-4xl text-[#253D35] block">
                  {topMatch.match.totalScore}%
                </span>
                <span className="text-[11px] text-[#77766E]">Overall fit</span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPropForAnalysis(topMatch)}
                className="px-4 py-2.5 rounded-[10px] bg-[#253D35] hover:bg-[#192F28] text-[#F5F1E8] text-xs font-medium"
              >
                See full breakdown
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {[
              ['Budget', topMatch.match.budgetScore, 30],
              ['Distance', topMatch.match.locationScore, 25],
              ['Room type', topMatch.match.roomTypeScore, 15],
              ['Facilities', topMatch.match.amenitiesScore, 15],
              ['House rules', topMatch.match.lifestyleScore, 10],
              ['Move-in', topMatch.match.availabilityScore, 5],
            ].map(([label, score, max]) => (
              <div key={label as string} className="p-3 rounded-[10px] bg-[#F5F1E8] border border-[#E5DFD2] text-xs">
                <span className="text-[#77766E] block mb-1">{label}</span>
                <strong className="text-[#292C29] text-sm font-semibold">
                  {score}/{max}
                </strong>
                <div className="w-full bg-[#E5DFD2] h-1.5 rounded-full overflow-hidden mt-1.5">
                  <div
                    className="bg-[#253D35] h-full rounded-full"
                    style={{ width: `${((score as number) / (max as number)) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-[10px] bg-[#F5F1E8] border border-[#E5DFD2] text-xs space-y-2">
              <span className="font-semibold text-[#253D35] flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" /> Why this PG fits
              </span>
              <ul className="space-y-1 text-[#292C29]">
                {topMatch.match.pros.map((p, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <Check className="w-3.5 h-3.5 text-[#526B5C] shrink-0 mt-0.5" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-[10px] bg-[#F5F1E8] border border-[#E5DFD2] text-xs space-y-2">
              <span className="font-semibold text-[#C98260] flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4" /> Trade-offs to consider
              </span>
              <ul className="space-y-1 text-[#292C29]">
                {topMatch.match.concerns.length > 0 ? (
                  topMatch.match.concerns.map((c, i) => <li key={i}>• {c}</li>)
                ) : (
                  <li className="text-[#77766E]">No notable trade-offs against your preferences.</li>
                )}
              </ul>
            </div>
          </div>
        </section>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-serif text-2xl text-[#292C29]">
            All properties ({scoredMatches.length})
          </h3>
          <p className="text-xs text-[#77766E]">Sorted by your selected priority</p>
        </div>

        <div className="flex flex-wrap gap-1 bg-[#FAF7F0] p-1 rounded-[12px] border border-[#E5DFD2] text-xs">
          {(
            [
              { id: 'highest', label: 'Best fit' },
              { id: 'lowest-price', label: 'Lowest rent' },
              { id: 'nearest', label: 'Nearest campus' },
              { id: 'amenities', label: 'Most facilities' },
            ] as const
          ).map((f) => (
            <button
              type="button"
              key={f.id}
              onClick={() => setFilterType(f.id)}
              className={`px-3 py-1.5 rounded-[10px] font-medium ${
                filterType === f.id
                  ? 'bg-[#253D35] text-[#F5F1E8]'
                  : 'text-[#77766E] hover:text-[#292C29]'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {scoredMatches.map(({ property }) => (
          <PropertyCard key={property.id} property={property} tenant={tenantProfile} />
        ))}
      </div>

      {selectedPropForAnalysis && (
        <MatchBreakdownModal
          property={selectedPropForAnalysis.property}
          tenant={tenantProfile}
          breakdown={selectedPropForAnalysis.match}
          onClose={() => setSelectedPropForAnalysis(null)}
        />
      )}
    </div>
  );
}
