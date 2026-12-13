'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useApp } from '@/context/AppContext';
import { calculateRoomMatch } from '@/lib/matchingEngine';
import { formatINR, getScoreBadgeColor } from '@/lib/utils';
import { Scale, X, Plus, Check, MapPin, ExternalLink } from 'lucide-react';

export default function RoomComparisonPage() {
  const {
    properties,
    comparePropertyIds,
    toggleCompareProperty,
    clearCompare,
    tenantProfile,
  } = useApp();

  const comparedProperties = properties.filter((p) => comparePropertyIds.includes(p.id));

  const scoredProperties = comparedProperties.map((p) => ({
    property: p,
    match: calculateRoomMatch(p, tenantProfile),
    nearestDistance: (
      p.distanceLandmarks.find(
        (l) =>
          tenantProfile.collegeOrWorkplace &&
          l.landmark.toLowerCase().includes(tenantProfile.collegeOrWorkplace.toLowerCase())
      ) ||
      p.distanceLandmarks[0] || { distanceKm: 2.0 }
    ).distanceKm,
  }));

  const bestMatch = scoredProperties.reduce(
    (max, cur) => (cur.match.totalScore > (max?.match.totalScore || 0) ? cur : max),
    scoredProperties[0]
  );

  const lowestRent = Math.min(...scoredProperties.map((s) => s.property.monthlyRent), Infinity);
  const closestDistance = Math.min(...scoredProperties.map((s) => s.nearestDistance), Infinity);

  return (
    <div className="space-y-6 pb-16">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E5DFD2] pb-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#526B5C]">
            Side-by-side comparison · {comparedProperties.length}/3 rooms
          </p>
          <h2 className="font-serif text-3xl text-[#292C29] mt-1">Compare accommodations</h2>
          <p className="text-sm text-[#77766E] mt-1">
            Weigh rent, campus commute, meals, and facilities across your shortlisted PGs.
          </p>
        </div>

        {comparedProperties.length > 0 && (
          <button
            type="button"
            onClick={clearCompare}
            className="self-start sm:self-auto text-xs font-medium text-[#8E5236] hover:bg-[#F5E9E2] px-3.5 py-2 rounded-[10px] border border-[#C98260]/50"
          >
            Clear comparison
          </button>
        )}
      </div>

      {comparedProperties.length === 0 ? (
        <div className="bg-[#FAF7F0] rounded-[12px] border border-[#E5DFD2] p-12 text-center space-y-4">
          <Scale className="w-8 h-8 text-[#526B5C] mx-auto" />
          <h3 className="font-serif text-2xl text-[#292C29]">No properties selected yet</h3>
          <p className="text-sm text-[#77766E] max-w-md mx-auto">
            Browse available PGs and click the Compare icon on up to three listings to review them side by side.
          </p>
          <Link
            href="/tenant/rooms"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[10px] bg-[#253D35] hover:bg-[#192F28] text-[#F5F1E8] text-xs font-medium"
          >
            Explore PGs
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          {bestMatch && (
            <div className="bg-[#253D35] text-[#F5F1E8] rounded-[12px] p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#C98260]">
                  Closest overall fit
                </p>
                <h3 className="font-serif text-2xl text-[#F5F1E8] mt-1">
                  {bestMatch.property.name} ({bestMatch.match.totalScore}% fit)
                </h3>
                <p className="text-xs text-[#E5DFD2]/85 mt-1 max-w-xl">
                  Fits your {formatINR(tenantProfile.budgetMax)} monthly budget ceiling and sits {bestMatch.nearestDistance} km from {tenantProfile.collegeOrWorkplace}.
                </p>
              </div>
              <Link
                href={`/tenant/rooms/${bestMatch.property.id}`}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-[10px] bg-[#F5F1E8] hover:bg-[#E5DFD2] text-[#292C29] text-xs font-medium self-start md:self-auto shrink-0"
              >
                <span>View property</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>
            </div>
          )}

          <div className="bg-[#FAF7F0] rounded-[12px] border border-[#E5DFD2] overflow-hidden overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-[#E5DFD2] bg-[#F5F1E8]">
                  <th className="p-4 sm:p-5 w-44 font-semibold uppercase tracking-wider text-[#77766E] text-[11px]">
                    Details
                  </th>
                  {scoredProperties.map(({ property, match }) => {
                    const badge = getScoreBadgeColor(match.totalScore);
                    return (
                      <th
                        key={property.id}
                        className="p-4 sm:p-5 min-w-[230px] align-top border-l border-[#E5DFD2]"
                      >
                        <div className="relative">
                          <button
                            type="button"
                            onClick={() => toggleCompareProperty(property.id)}
                            className="absolute top-2 right-2 z-10 p-1 rounded-[8px] bg-[#FAF7F0]/90 text-[#292C29] hover:bg-[#E5DFD2]"
                            title="Remove from comparison"
                            aria-label={`Remove ${property.name} from comparison`}
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                          <div className="relative h-28 w-full rounded-[10px] overflow-hidden mb-3 bg-[#E5DFD2]">
                            <Image
                              src={property.images[0]}
                              alt={property.name}
                              fill
                              sizes="240px"
                              className="object-cover"
                            />
                            <span className={`absolute top-2 left-2 text-[11px] font-semibold px-2 py-0.5 rounded-[6px] ${badge.bg}`}>
                              {match.totalScore}% fit
                            </span>
                          </div>
                          <Link
                            href={`/tenant/rooms/${property.id}`}
                            className="font-semibold text-sm text-[#292C29] hover:text-[#253D35] block line-clamp-1"
                          >
                            {property.name}
                          </Link>
                          <span className="text-[11px] font-normal text-[#77766E] block line-clamp-1 mt-0.5">
                            {property.locality}, {property.city}
                          </span>
                        </div>
                      </th>
                    );
                  })}

                  {scoredProperties.length < 3 && (
                    <th className="p-5 min-w-[190px] border-l border-[#E5DFD2] bg-[#F5F1E8]/60 text-center align-middle">
                      <Link
                        href="/tenant/rooms"
                        className="inline-flex flex-col items-center justify-center p-6 rounded-[10px] border border-dashed border-[#C8C0AF] text-[#77766E] hover:border-[#253D35] hover:text-[#292C29] w-full"
                      >
                        <Plus className="w-5 h-5 mb-1.5" />
                        <span className="font-medium text-xs">Add another PG</span>
                        <span className="text-[11px] font-normal mt-0.5">Up to 3 rooms</span>
                      </Link>
                    </th>
                  )}
                </tr>
              </thead>

              <tbody className="divide-y divide-[#E5DFD2] text-[#292C29]">
                <tr>
                  <td className="p-4 sm:p-5 font-semibold">Monthly rent</td>
                  {scoredProperties.map(({ property }) => {
                    const isLowest = property.monthlyRent === lowestRent;
                    return (
                      <td
                        key={property.id}
                        className={`p-4 sm:p-5 border-l border-[#E5DFD2] font-semibold text-sm ${
                          isLowest ? 'bg-[#E5DFD2]/40 text-[#253D35]' : ''
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <span>{formatINR(property.monthlyRent)}/mo</span>
                          {isLowest && (
                            <span className="text-[10px] bg-[#253D35] text-[#F5F1E8] font-medium px-1.5 py-0.5 rounded-[6px]">
                              Lowest
                            </span>
                          )}
                        </div>
                      </td>
                    );
                  })}
                </tr>

                <tr>
                  <td className="p-4 sm:p-5 font-semibold">Security deposit</td>
                  {scoredProperties.map(({ property }) => (
                    <td key={property.id} className="p-4 sm:p-5 border-l border-[#E5DFD2]">
                      {formatINR(property.securityDeposit)}
                    </td>
                  ))}
                </tr>

                <tr>
                  <td className="p-4 sm:p-5 font-semibold">Campus distance</td>
                  {scoredProperties.map(({ property, nearestDistance }) => {
                    const isClosest = nearestDistance === closestDistance;
                    return (
                      <td
                        key={property.id}
                        className={`p-4 sm:p-5 border-l border-[#E5DFD2] ${
                          isClosest ? 'bg-[#E5DFD2]/40 font-semibold' : ''
                        }`}
                      >
                        <div className="flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-[#526B5C]" />
                          <span>{nearestDistance} km</span>
                          {isClosest && (
                            <span className="text-[10px] bg-[#526B5C] text-[#F5F1E8] font-medium px-1.5 py-0.5 rounded-[6px]">
                              Closest
                            </span>
                          )}
                        </div>
                      </td>
                    );
                  })}
                </tr>

                <tr>
                  <td className="p-4 sm:p-5 font-semibold">Room sharing</td>
                  {scoredProperties.map(({ property }) => (
                    <td key={property.id} className="p-4 sm:p-5 border-l border-[#E5DFD2] capitalize">
                      {property.roomTypes.join(', ')}
                    </td>
                  ))}
                </tr>

                <tr>
                  <td className="p-4 sm:p-5 font-semibold">Open beds</td>
                  {scoredProperties.map(({ property }) => (
                    <td key={property.id} className="p-4 sm:p-5 border-l border-[#E5DFD2]">
                      <strong>{property.availableBeds}</strong> of {property.totalBeds} beds
                    </td>
                  ))}
                </tr>

                <tr>
                  <td className="p-4 sm:p-5 font-semibold">Food &amp; meals</td>
                  {scoredProperties.map(({ property }) => (
                    <td key={property.id} className="p-4 sm:p-5 border-l border-[#E5DFD2] capitalize">
                      <span>{property.foodOptions.replace('-', ' ')}</span>
                      <span className="block text-[11px] text-[#77766E]">
                        {property.mealsIncluded ? 'Meals included' : 'Self-cooking / outside'}
                      </span>
                    </td>
                  ))}
                </tr>

                <tr>
                  <td className="p-4 sm:p-5 font-semibold">Key facilities</td>
                  {scoredProperties.map(({ property }) => (
                    <td key={property.id} className="p-4 sm:p-5 border-l border-[#E5DFD2]">
                      <div className="space-y-1">
                        {property.amenities.slice(0, 5).map((amenity) => (
                          <div key={amenity} className="flex items-center gap-1.5 text-[11px]">
                            <Check className="w-3 h-3 text-[#526B5C] shrink-0" />
                            <span>{amenity}</span>
                          </div>
                        ))}
                      </div>
                    </td>
                  ))}
                </tr>

                <tr>
                  <td className="p-4 sm:p-5 font-semibold">Fit summary</td>
                  {scoredProperties.map(({ property, match }) => (
                    <td key={property.id} className="p-4 sm:p-5 border-l border-[#E5DFD2] text-[11px] space-y-1 text-[#77766E]">
                      <div>Budget: <strong className="text-[#292C29]">{match.budgetScore}/30</strong></div>
                      <div>Distance: <strong className="text-[#292C29]">{match.locationScore}/25</strong></div>
                      <div>Room type: <strong className="text-[#292C29]">{match.roomTypeScore}/15</strong></div>
                      <div>Facilities: <strong className="text-[#292C29]">{match.amenitiesScore}/15</strong></div>
                      <div>House rules: <strong className="text-[#292C29]">{match.lifestyleScore}/10</strong></div>
                    </td>
                  ))}
                </tr>

                <tr>
                  <td className="p-4 sm:p-5 font-semibold">Action</td>
                  {scoredProperties.map(({ property }) => (
                    <td key={property.id} className="p-4 sm:p-5 border-l border-[#E5DFD2]">
                      <Link
                        href={`/tenant/rooms/${property.id}`}
                        className="inline-flex items-center px-3.5 py-2 rounded-[10px] bg-[#253D35] hover:bg-[#192F28] text-[#F5F1E8] font-medium text-xs"
                      >
                        View property
                      </Link>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
