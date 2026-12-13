'use client';

import React, { useState, Suspense } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { notFound, useParams } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import { calculateRoomMatch, calculateRoommateMatch } from '@/lib/matchingEngine';
import { formatINR, getScoreBadgeColor } from '@/lib/utils';
import SendEnquiryModal from '@/components/tenant/SendEnquiryModal';
import {
  MapPin,
  Heart,
  Scale,
  Check,
  CheckCircle2,
  AlertTriangle,
  Send,
  Phone,
  ShieldCheck,
  Star,
  Clock,
  Utensils,
  ChevronLeft,
} from 'lucide-react';

function RoomDetailsContent() {
  const params = useParams();
  const id = params?.id as string;
  const {
    properties,
    tenantProfile,
    roommates,
    savedPropertyIds,
    toggleSaveProperty,
    comparePropertyIds,
    toggleCompareProperty,
  } = useApp();

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [enquiryModalOpen, setEnquiryModalOpen] = useState(false);

  const property = properties.find((p) => p.id === id);
  if (!property) return notFound();

  const match = calculateRoomMatch(property, tenantProfile);
  const badgeStyle = getScoreBadgeColor(match.totalScore);
  const isSaved = savedPropertyIds.includes(property.id);
  const isCompared = comparePropertyIds.includes(property.id);

  const currentOccupant = roommates.find((rm) => rm.currentPropertyId === property.id);
  const occupantMatch = currentOccupant ? calculateRoommateMatch(currentOccupant, tenantProfile) : null;

  return (
    <div className="space-y-8 pb-16">
      {/* Header Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#E5DFD2] pb-5">
        <div className="flex items-start gap-3">
          <Link
            href="/tenant/rooms"
            className="p-2 rounded-[10px] bg-[#FAF7F0] border border-[#D4CCB9] text-[#292C29] hover:bg-[#E5DFD2] mt-1"
            aria-label="Back to rooms"
          >
            <ChevronLeft className="w-4 h-4" />
          </Link>
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="font-medium text-[#526B5C]">
                {property.genderType === 'boys' ? 'Boys PG' : property.genderType === 'girls' ? 'Girls PG' : 'Co-ed Living'}
              </span>
              {property.verified && (
                <span className="inline-flex items-center gap-1 text-[#253D35] font-medium">
                  · <ShieldCheck className="w-3.5 h-3.5" /> Verified listing
                </span>
              )}
            </div>
            <h1 className="font-serif text-3xl text-[#292C29] mt-0.5">{property.name}</h1>
            <p className="text-xs text-[#77766E] flex items-center gap-1.5 mt-1">
              <MapPin className="w-3.5 h-3.5 text-[#526B5C]" />
              <span>{property.address}, {property.locality}, {property.city}</span>
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => toggleCompareProperty(property.id)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-[10px] border text-xs font-medium ${
              isCompared
                ? 'bg-[#253D35] text-[#F5F1E8] border-[#253D35]'
                : 'bg-[#FAF7F0] text-[#292C29] border-[#D4CCB9] hover:bg-[#E5DFD2]'
            }`}
          >
            <Scale className="w-3.5 h-3.5" />
            <span>{isCompared ? 'In compare' : 'Compare'}</span>
          </button>

          <button
            type="button"
            onClick={() => toggleSaveProperty(property.id)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-[10px] border text-xs font-medium ${
              isSaved
                ? 'bg-[#F5E9E2] text-[#8E5236] border-[#C98260]'
                : 'bg-[#FAF7F0] text-[#292C29] border-[#D4CCB9] hover:bg-[#E5DFD2]'
            }`}
          >
            <Heart className={`w-3.5 h-3.5 ${isSaved ? 'fill-[#C98260] text-[#C98260]' : ''}`} />
            <span>{isSaved ? 'Saved' : 'Save'}</span>
          </button>

          <button
            type="button"
            onClick={() => setEnquiryModalOpen(true)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[10px] bg-[#253D35] hover:bg-[#192F28] text-[#F5F1E8] text-xs font-medium"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Enquire / Book visit</span>
          </button>
        </div>
      </div>

      {/* Photo Gallery */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 relative h-72 sm:h-[400px] rounded-[12px] overflow-hidden bg-[#E5DFD2] border border-[#E5DFD2]">
          <Image
            src={property.images[activeImageIndex] || property.images[0]}
            alt={property.name}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 66vw"
            className="object-cover"
          />
          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs pointer-events-none">
            <span className="bg-[#FAF7F0]/95 text-[#292C29] px-3 py-1 rounded-[8px] font-medium">
              Photo {activeImageIndex + 1} of {property.images.length}
            </span>
            <span className="bg-[#253D35] text-[#F5F1E8] px-3 py-1 rounded-[8px] font-medium">
              {property.availableBeds} beds open
            </span>
          </div>
        </div>

        <div className="grid grid-cols-3 lg:grid-cols-1 gap-3">
          {property.images.slice(0, 3).map((img, idx) => (
            <button
              type="button"
              key={idx}
              onClick={() => setActiveImageIndex(idx)}
              className={`relative h-24 sm:h-32 lg:h-[122px] rounded-[10px] overflow-hidden border-2 ${
                activeImageIndex === idx
                  ? 'border-[#253D35]'
                  : 'border-[#E5DFD2] opacity-80 hover:opacity-100'
              }`}
            >
              <Image
                src={img}
                alt={`${property.name} photo ${idx + 1}`}
                fill
                sizes="(max-width: 1024px) 33vw, 33vw"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 2 Columns */}
        <div className="lg:col-span-2 space-y-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-[#FAF7F0] p-5 rounded-[12px] border border-[#E5DFD2] text-xs">
            <div>
              <span className="text-[#77766E] block">Monthly rent</span>
              <strong className="text-lg font-semibold text-[#253D35]">
                {formatINR(property.monthlyRent)}
              </strong>
              <span className="text-[11px] text-[#77766E] block">per bed / month</span>
            </div>
            <div>
              <span className="text-[#77766E] block">Security deposit</span>
              <strong className="text-base font-semibold text-[#292C29]">
                {formatINR(property.securityDeposit)}
              </strong>
              <span className="text-[11px] text-[#526B5C] block">Refundable</span>
            </div>
            <div>
              <span className="text-[#77766E] block">Room types</span>
              <strong className="text-base font-semibold text-[#292C29] capitalize">
                {property.roomTypes.join(', ')}
              </strong>
              <span className="text-[11px] text-[#77766E] block">sharing</span>
            </div>
            <div>
              <span className="text-[#77766E] block">Available from</span>
              <strong className="text-base font-semibold text-[#292C29]">{property.availableFrom}</strong>
              <span className="text-[11px] text-[#526B5C] block">{property.availableBeds} beds vacant</span>
            </div>
          </div>

          <section className="bg-[#FAF7F0] p-6 rounded-[12px] border border-[#E5DFD2] space-y-2.5">
            <h2 className="font-serif text-2xl text-[#292C29]">About this residence</h2>
            <p className="text-sm text-[#77766E] leading-relaxed">{property.description}</p>
          </section>

          <section className="bg-[#FAF7F0] p-6 rounded-[12px] border border-[#E5DFD2] space-y-4">
            <h2 className="font-serif text-2xl text-[#292C29]">Facilities included</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {property.amenities.map((amenity) => {
                const isRequested = tenantProfile.essentialAmenities.some(
                  (a) => a.toLowerCase() === amenity.toLowerCase()
                );
                return (
                  <div
                    key={amenity}
                    className={`flex items-center justify-between gap-2 px-3 py-2.5 rounded-[10px] border text-xs ${
                      isRequested
                        ? 'border-[#526B5C] bg-[#E5DFD2]/65 text-[#292C29] font-medium'
                        : 'border-[#E5DFD2] bg-[#F5F1E8] text-[#292C29]'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-[#253D35] shrink-0" />
                      <span>{amenity}</span>
                    </span>
                    {isRequested && (
                      <span className="text-[10px] font-medium text-[#526B5C]">Requested</span>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          <section className="bg-[#FAF7F0] p-6 rounded-[12px] border border-[#E5DFD2] space-y-4">
            <h2 className="font-serif text-2xl text-[#292C29]">Distance from campus &amp; landmarks</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {property.distanceLandmarks.map((lm) => (
                <div
                  key={lm.landmark}
                  className="flex items-center justify-between p-3.5 rounded-[10px] bg-[#F5F1E8] border border-[#E5DFD2] text-xs"
                >
                  <span className="flex items-center gap-2 text-[#292C29] font-medium">
                    <MapPin className="w-3.5 h-3.5 text-[#526B5C]" />
                    <span>{lm.landmark}</span>
                  </span>
                  <strong className="text-[#253D35] font-semibold">{lm.distanceKm} km</strong>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-[#FAF7F0] p-6 rounded-[12px] border border-[#E5DFD2] space-y-4">
            <h2 className="font-serif text-2xl text-[#292C29]">House rules &amp; meals</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3.5 rounded-[10px] bg-[#F5F1E8] border border-[#E5DFD2] text-xs space-y-1">
                <span className="text-[#77766E] flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#526B5C]" /> Quiet hours
                </span>
                <p className="font-semibold text-[#292C29] text-sm">{property.quietHours}</p>
              </div>
              <div className="p-3.5 rounded-[10px] bg-[#F5F1E8] border border-[#E5DFD2] text-xs space-y-1">
                <span className="text-[#77766E] flex items-center gap-1.5">
                  <Utensils className="w-3.5 h-3.5 text-[#526B5C]" /> Meals &amp; kitchen
                </span>
                <p className="font-semibold text-[#292C29] text-sm capitalize">
                  {property.foodOptions.replace('-', ' ')} · {property.mealsIncluded ? 'Meals included' : 'Self-cooking / tiffin'}
                </p>
              </div>
            </div>
            <ul className="space-y-1.5 text-xs text-[#77766E] pt-1">
              {property.houseRules.map((rule, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-[#C98260]">•</span>
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </section>

          {currentOccupant && occupantMatch && (
            <section className="bg-[#FAF7F0] p-6 rounded-[12px] border border-[#E5DFD2] space-y-4">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#526B5C]">
                    Current resident
                  </p>
                  <h2 className="font-serif text-2xl text-[#292C29] mt-0.5">
                    Meet who already lives here
                  </h2>
                </div>
                <span className="px-3 py-1 rounded-[8px] bg-[#253D35] text-[#F5F1E8] text-xs font-semibold">
                  {occupantMatch.totalScore}% roommate fit
                </span>
              </div>

              <div className="flex items-start gap-4 bg-[#F5F1E8] p-4 rounded-[10px] border border-[#E5DFD2]">
                <div className="relative w-14 h-14 rounded-[10px] overflow-hidden bg-[#E5DFD2] shrink-0">
                  <Image
                    src={currentOccupant.photoUrl}
                    alt={currentOccupant.name}
                    fill
                    sizes="56px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0 space-y-1">
                  <p className="text-sm font-semibold text-[#292C29]">
                    {currentOccupant.name}, {currentOccupant.age} · {currentOccupant.occupation}
                  </p>
                  <p className="text-xs text-[#77766E] italic">&ldquo;{currentOccupant.bio}&rdquo;</p>
                  <p className="text-xs text-[#526B5C] capitalize pt-1">
                    {currentOccupant.sleepSchedule.replace('-', ' ')} · {currentOccupant.foodPreference} ·{' '}
                    {currentOccupant.cleanliness.replace('-', ' ')}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3.5 rounded-[10px] bg-[#F5F1E8] border border-[#E5DFD2] space-y-1.5">
                  <span className="font-semibold text-[#253D35] flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Why you&apos;d get along
                  </span>
                  <ul className="space-y-1 text-[#292C29]">
                    {occupantMatch.pros.slice(0, 3).map((p, i) => (
                      <li key={i}>• {p}</li>
                    ))}
                  </ul>
                </div>
                <div className="p-3.5 rounded-[10px] bg-[#F5F1E8] border border-[#E5DFD2] space-y-1.5">
                  <span className="font-semibold text-[#C98260] flex items-center gap-1.5">
                    <AlertTriangle className="w-3.5 h-3.5" /> Worth noting
                  </span>
                  <ul className="space-y-1 text-[#292C29]">
                    {occupantMatch.concerns.length > 0 ? (
                      occupantMatch.concerns.slice(0, 2).map((c, i) => <li key={i}>• {c}</li>)
                    ) : (
                      <li>• Similar quiet hours and tidiness habits</li>
                    )}
                  </ul>
                </div>
              </div>
            </section>
          )}
        </div>

        {/* Right Sticky Summary */}
        <div>
          <div className="bg-[#FAF7F0] rounded-[12px] border border-[#E5DFD2] p-6 space-y-5 lg:sticky lg:top-20">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#526B5C]">
                How this matches you
              </p>
              <h3 className="font-serif text-2xl text-[#292C29] mt-0.5">Fit overview</h3>
            </div>

            <div className={`p-4 rounded-[10px] border ${badgeStyle.border} ${badgeStyle.bg} flex items-center justify-between gap-3`}>
              <div>
                <div className="font-serif text-3xl">{match.totalScore}%</div>
                <div className="text-xs font-semibold">{badgeStyle.label}</div>
              </div>
              <p className="text-xs text-right max-w-[140px] opacity-90">
                Based on your budget &amp; campus preferences
              </p>
            </div>

            <div className="space-y-2.5 text-xs">
              {[
                ['Budget', match.budgetScore, 30],
                ['Campus distance', match.locationScore, 25],
                ['Room sharing', match.roomTypeScore, 15],
                ['Facilities', match.amenitiesScore, 15],
                ['Meals & rules', match.lifestyleScore, 10],
                ['Availability', match.availabilityScore, 5],
              ].map(([label, score, max]) => (
                <div key={label as string}>
                  <div className="flex justify-between text-[#292C29] font-medium mb-1">
                    <span>{label}</span>
                    <span>
                      {score}/{max}
                    </span>
                  </div>
                  <div className="w-full bg-[#E5DFD2] h-1.5 rounded-full overflow-hidden">
                    <div
                      className="bg-[#253D35] h-full rounded-full"
                      style={{ width: `${((score as number) / (max as number)) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="p-3.5 rounded-[10px] bg-[#F5F1E8] border border-[#E5DFD2] text-xs space-y-1.5">
              <span className="font-semibold text-[#253D35] block">Key reasons</span>
              {match.pros.map((pro, i) => (
                <div key={i} className="flex items-start gap-1.5 text-[#292C29]">
                  <Check className="w-3.5 h-3.5 text-[#526B5C] shrink-0 mt-0.5" />
                  <span>{pro}</span>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setEnquiryModalOpen(true)}
              className="w-full py-3 rounded-[10px] bg-[#253D35] hover:bg-[#192F28] text-[#F5F1E8] font-medium text-sm flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" />
              <span>Send enquiry to owner</span>
            </button>

            <div className="pt-4 border-t border-[#E5DFD2] flex items-center justify-between text-xs">
              <div>
                <span className="text-[#77766E] block">Property host</span>
                <strong className="text-[#292C29] text-sm font-semibold block">
                  {property.ownerName}
                </strong>
                <span className="inline-flex items-center gap-1 text-[#77766E] mt-0.5">
                  <Star className="w-3.5 h-3.5 fill-[#C98260] text-[#C98260]" />
                  <strong className="text-[#292C29]">{property.ownerRating}</strong> · Verified host
                </span>
              </div>
              <a
                href={`tel:${property.ownerPhone}`}
                className="p-2.5 rounded-[10px] border border-[#D4CCB9] bg-[#F5F1E8] hover:bg-[#E5DFD2] text-[#292C29]"
                title={`Call ${property.ownerPhone}`}
                aria-label={`Call ${property.ownerName}`}
              >
                <Phone className="w-4 h-4 text-[#526B5C]" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {enquiryModalOpen && (
        <SendEnquiryModal
          property={property}
          tenant={tenantProfile}
          onClose={() => setEnquiryModalOpen(false)}
        />
      )}
    </div>
  );
}

export default function RoomDetailsPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-sm text-[#77766E]">Loading property details…</div>}>
      <RoomDetailsContent />
    </Suspense>
  );
}
