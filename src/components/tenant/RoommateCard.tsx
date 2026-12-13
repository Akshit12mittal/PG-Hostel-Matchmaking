'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { RoommateProfile } from '@/types';
import { useApp } from '@/context/AppContext';
import { calculateRoommateMatch } from '@/lib/matchingEngine';
import { formatINR, getScoreBadgeColor } from '@/lib/utils';
import {
  MapPin,
  Heart,
  UserPlus,
  Check,
  CheckCircle2,
  X,
  AlertCircle,
  Building,
} from 'lucide-react';

interface RoommateCardProps {
  roommate: RoommateProfile;
}

export default function RoommateCard({ roommate }: RoommateCardProps) {
  const {
    tenantProfile,
    shortlistRoommateIds,
    toggleShortlistRoommate,
    connectedRoommateIds,
    connectRoommate,
  } = useApp();

  const [modalOpen, setModalOpen] = useState(false);
  const match = calculateRoommateMatch(roommate, tenantProfile);
  const badgeStyle = getScoreBadgeColor(match.totalScore);
  const isShortlisted = shortlistRoommateIds.includes(roommate.id);
  const isConnected = connectedRoommateIds.includes(roommate.id);

  return (
    <>
      <article className="bg-[#FAF7F0] rounded-[12px] border border-[#E5DFD2] hover:border-[#526B5C] transition-colors flex flex-col justify-between overflow-hidden">
        <div className="p-5 space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="relative w-14 h-14 rounded-[10px] overflow-hidden bg-[#E5DFD2] border border-[#D4CCB9] shrink-0">
                <Image
                  src={roommate.photoUrl}
                  alt={roommate.name}
                  fill
                  sizes="56px"
                  className="object-cover"
                />
              </div>
              <div className="min-w-0">
                <h4 className="font-semibold text-base text-[#292C29] truncate">
                  {roommate.name}, {roommate.age}
                </h4>
                <p className="text-xs text-[#77766E] truncate">
                  {roommate.occupation} · {roommate.collegeOrWorkplace}
                </p>
                <p className="flex items-center gap-1 text-xs text-[#77766E] mt-0.5 truncate">
                  <MapPin className="w-3 h-3 text-[#526B5C] shrink-0" />
                  <span className="truncate">{roommate.location}</span>
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className={`px-2.5 py-1 rounded-[8px] text-xs font-semibold shrink-0 ${badgeStyle.bg}`}
              title="See why you'd live well together"
            >
              {match.totalScore}% fit
            </button>
          </div>

          <p className="text-xs text-[#292C29] leading-relaxed line-clamp-2">
            &ldquo;{roommate.bio}&rdquo;
          </p>

          {roommate.currentPropertyName && (
            <div className="flex items-center gap-1.5 text-xs text-[#253D35] bg-[#E5DFD2]/60 px-3 py-1.5 rounded-[8px]">
              <Building className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">
                Living at <strong>{roommate.currentPropertyName}</strong>
              </span>
            </div>
          )}

          {/* Living habits summary in plain text */}
          <dl className="grid grid-cols-2 gap-x-4 gap-y-2 py-3 border-y border-[#E5DFD2] text-xs">
            <div>
              <dt className="text-[#77766E]">Sleep routine</dt>
              <dd className="font-medium text-[#292C29] capitalize">
                {roommate.sleepSchedule.replace('-', ' ')}
              </dd>
            </div>
            <div>
              <dt className="text-[#77766E]">Food preference</dt>
              <dd className="font-medium text-[#292C29] capitalize">{roommate.foodPreference}</dd>
            </div>
            <div>
              <dt className="text-[#77766E]">Study noise</dt>
              <dd className="font-medium text-[#292C29] capitalize">{roommate.noiseTolerance}</dd>
            </div>
            <div>
              <dt className="text-[#77766E]">Target rent</dt>
              <dd className="font-medium text-[#292C29]">{formatINR(roommate.budgetMonthly)}/mo</dd>
            </div>
          </dl>

          {/* Human compatibility explanation */}
          <div className="space-y-1.5 text-xs">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-[#526B5C]">What you share</span>
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="text-[#253D35] font-medium hover:underline underline-offset-2"
              >
                Full breakdown
              </button>
            </div>
            {match.pros.slice(0, 2).map((pro, i) => (
              <div key={i} className="flex items-start gap-1.5 text-[#292C29]">
                <Check className="w-3.5 h-3.5 text-[#526B5C] shrink-0 mt-0.5" />
                <span className="line-clamp-1">{pro}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="px-5 py-3.5 bg-[#F5F1E8] border-t border-[#E5DFD2] flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => toggleShortlistRoommate(roommate.id)}
            className={`px-3 py-2 rounded-[10px] border text-xs font-medium inline-flex items-center gap-1.5 ${
              isShortlisted
                ? 'border-[#C98260] bg-[#F5E9E2] text-[#8E5236]'
                : 'border-[#D4CCB9] bg-[#FAF7F0] text-[#292C29] hover:bg-[#E5DFD2]'
            }`}
          >
            <Heart className={`w-3.5 h-3.5 ${isShortlisted ? 'fill-[#C98260] text-[#C98260]' : ''}`} />
            <span>{isShortlisted ? 'Shortlisted' : 'Shortlist'}</span>
          </button>

          <button
            type="button"
            onClick={() => connectRoommate(roommate.id)}
            disabled={isConnected}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-[10px] text-xs font-medium ${
              isConnected
                ? 'bg-[#E5DFD2] text-[#253D35] cursor-default'
                : 'bg-[#253D35] hover:bg-[#192F28] text-[#F5F1E8]'
            }`}
          >
            {isConnected ? (
              <>
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Request sent</span>
              </>
            ) : (
              <>
                <UserPlus className="w-3.5 h-3.5" />
                <span>Say hello</span>
              </>
            )}
          </button>
        </div>
      </article>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#192F28]/50">
          <div className="bg-[#FAF7F0] rounded-[12px] max-w-xl w-full p-5 sm:p-7 border border-[#E5DFD2] max-h-[90vh] overflow-y-auto space-y-5">
            <div className="flex items-start justify-between gap-4 border-b border-[#E5DFD2] pb-4">
              <div className="flex items-center gap-3">
                <div className="relative w-12 h-12 rounded-[10px] overflow-hidden bg-[#E5DFD2] shrink-0">
                  <Image
                    src={roommate.photoUrl}
                    alt={roommate.name}
                    fill
                    sizes="48px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <h3 className="font-serif text-xl text-[#292C29]">
                    {roommate.name} &amp; {tenantProfile.name.split(' ')[0]}
                  </h3>
                  <p className="text-xs text-[#77766E]">Roommate compatibility overview</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1.5 rounded-[8px] text-[#77766E] hover:text-[#292C29] hover:bg-[#E5DFD2]"
                aria-label="Close compatibility modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className={`p-4 rounded-[10px] border ${badgeStyle.border} ${badgeStyle.bg} flex items-center justify-between gap-4`}>
              <div>
                <span className="text-xs font-medium opacity-80">Overall compatibility</span>
                <div className="font-serif text-3xl mt-0.5">{match.totalScore}%</div>
                <div className="text-xs font-semibold mt-0.5">{badgeStyle.label}</div>
              </div>
              <p className="text-xs max-w-[220px] text-right opacity-90 leading-relaxed">
                Based on sleep routine, tidiness, meals, quiet study hours, social habits, and rent budget.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-4 rounded-[10px] bg-[#F5F1E8] border border-[#E5DFD2] space-y-2">
                <h5 className="flex items-center gap-1.5 text-xs font-semibold text-[#253D35]">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Why you&apos;d get along</span>
                </h5>
                <ul className="space-y-1.5 text-xs text-[#292C29]">
                  {match.pros.map((p, i) => (
                    <li key={i}>• {p}</li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded-[10px] bg-[#F5F1E8] border border-[#E5DFD2] space-y-2">
                <h5 className="flex items-center gap-1.5 text-xs font-semibold text-[#C98260]">
                  <AlertCircle className="w-4 h-4" />
                  <span>Worth discussing</span>
                </h5>
                {match.concerns.length > 0 ? (
                  <ul className="space-y-1.5 text-xs text-[#292C29]">
                    {match.concerns.map((c, i) => (
                      <li key={i}>• {c}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-xs text-[#77766E]">
                    No major habit differences spotted.
                  </p>
                )}
              </div>
            </div>

            <div className="space-y-2.5">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#77766E]">
                Habit comparison
              </h4>
              {[
                { label: 'Sleep schedule', score: match.sleepScore, max: 20, desc: `${tenantProfile.sleepSchedule.replace('-', ' ')} vs ${roommate.sleepSchedule.replace('-', ' ')}` },
                { label: 'Cleanliness', score: match.cleanlinessScore, max: 20, desc: `${tenantProfile.cleanliness.replace('-', ' ')} vs ${roommate.cleanliness.replace('-', ' ')}` },
                { label: 'Food habits', score: match.foodScore, max: 15, desc: `${tenantProfile.foodPreference} vs ${roommate.foodPreference}` },
                { label: 'Study noise level', score: match.noiseScore, max: 15, desc: `${tenantProfile.noiseTolerance} vs ${roommate.noiseTolerance}` },
                { label: 'Social energy', score: match.socialScore, max: 15, desc: `${tenantProfile.socialHabit} vs ${roommate.socialHabit}` },
                { label: 'Budget alignment', score: match.budgetScore, max: 10, desc: `${formatINR(roommate.budgetMonthly)}/mo target` },
                { label: 'Smoking policy', score: match.smokingScore, max: 5, desc: `${tenantProfile.smokingPreference} vs ${roommate.smokingPreference}` },
              ].map((f) => (
                <div key={f.label} className="p-3 rounded-[10px] bg-[#F5F1E8] border border-[#E5DFD2] text-xs">
                  <div className="flex items-center justify-between font-medium text-[#292C29] mb-1">
                    <span>{f.label}</span>
                    <span>{f.score} / {f.max}</span>
                  </div>
                  <div className="w-full bg-[#E5DFD2] h-1.5 rounded-full overflow-hidden mb-1">
                    <div
                      className="bg-[#253D35] h-full rounded-full"
                      style={{ width: `${(f.score / f.max) * 100}%` }}
                    />
                  </div>
                  <p className="text-[11px] text-[#77766E] capitalize">{f.desc}</p>
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-[#E5DFD2] flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="px-4 py-2 rounded-[10px] text-xs font-medium text-[#77766E] hover:text-[#292C29] hover:bg-[#E5DFD2]"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  connectRoommate(roommate.id);
                  setModalOpen(false);
                }}
                disabled={isConnected}
                className="px-4 py-2 rounded-[10px] text-xs font-medium bg-[#253D35] hover:bg-[#192F28] text-[#F5F1E8] disabled:opacity-50"
              >
                {isConnected ? 'Request sent' : 'Send introduction'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
