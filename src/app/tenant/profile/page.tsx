'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useApp } from '@/context/AppContext';
import { formatINR } from '@/lib/utils';
import { Mail, Phone, GraduationCap, SlidersHorizontal, Calendar, CheckCircle2, Edit3, Save, X } from 'lucide-react';

export default function TenantProfilePage() {
  const { tenantProfile, updateTenantProfile } = useApp();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(tenantProfile.name);
  const [phone, setPhone] = useState(tenantProfile.phone);
  const [collegeOrWorkplace, setCollegeOrWorkplace] = useState(tenantProfile.collegeOrWorkplace);
  const [city, setCity] = useState(tenantProfile.city);
  const [bio, setBio] = useState(tenantProfile.bio);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateTenantProfile({ name: name.trim(), phone: phone.trim(), collegeOrWorkplace: collegeOrWorkplace.trim(), city: city.trim(), bio: bio.trim() });
    setEditing(false);
  };

  return (
    <div className="space-y-8 pb-16 max-w-4xl">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E5DFD2] pb-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#526B5C]">
            Profile &amp; settings
          </p>
          <h2 className="font-serif text-3xl text-[#292C29] mt-1">Your profile</h2>
          <p className="text-sm text-[#77766E] mt-1">
            Shown to PG owners when you enquire and to potential roommates.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => {
              setName(tenantProfile.name);
              setPhone(tenantProfile.phone);
              setCollegeOrWorkplace(tenantProfile.collegeOrWorkplace);
              setCity(tenantProfile.city);
              setBio(tenantProfile.bio);
              setEditing(!editing);
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[10px] border border-[#D4CCB9] bg-[#FAF7F0] hover:bg-[#E5DFD2] text-[#292C29] text-xs font-medium"
          >
            {editing ? <X className="w-3.5 h-3.5" /> : <Edit3 className="w-3.5 h-3.5 text-[#526B5C]" />}
            <span>{editing ? 'Cancel' : 'Edit details'}</span>
          </button>
          <Link
            href="/tenant/preferences"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[10px] bg-[#253D35] hover:bg-[#192F28] text-[#F5F1E8] text-xs font-medium"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Edit living preferences</span>
          </Link>
        </div>
      </div>

      <section className="bg-[#FAF7F0] rounded-[12px] p-6 sm:p-8 border border-[#E5DFD2] space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
          <div className="relative w-20 h-20 rounded-[12px] overflow-hidden bg-[#E5DFD2] border border-[#D4CCB9] shrink-0">
            <Image
              src={tenantProfile.photoUrl}
              alt={tenantProfile.name}
              fill
              sizes="80px"
              className="object-cover"
            />
          </div>
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-serif text-2xl text-[#292C29]">{tenantProfile.name}</h3>
              <span className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-0.5 rounded-[6px] bg-[#E5DFD2] text-[#253D35]">
                <CheckCircle2 className="w-3 h-3" />
                Verified profile
              </span>
            </div>
            <p className="text-sm text-[#77766E] flex items-center gap-1.5">
              <GraduationCap className="w-4 h-4 text-[#526B5C]" />
              <span>{tenantProfile.collegeOrWorkplace} · {tenantProfile.city}</span>
            </p>
            {tenantProfile.bio && (
              <p className="text-xs text-[#77766E] italic max-w-xl pt-1">
                &ldquo;{tenantProfile.bio}&rdquo;
              </p>
            )}
          </div>
        </div>

        {editing ? (
          <form onSubmit={handleSave} className="pt-4 border-t border-[#E5DFD2] space-y-4 text-sm">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#292C29] mb-1">Full name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-[10px] border border-[#D4CCB9] bg-[#F5F1E8]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#292C29] mb-1">Phone number</label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-[10px] border border-[#D4CCB9] bg-[#F5F1E8]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#292C29] mb-1">College or workplace</label>
                <input
                  type="text"
                  required
                  value={collegeOrWorkplace}
                  onChange={(e) => setCollegeOrWorkplace(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-[10px] border border-[#D4CCB9] bg-[#F5F1E8]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#292C29] mb-1">City</label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-[10px] border border-[#D4CCB9] bg-[#F5F1E8]"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#292C29] mb-1">Short introduction</label>
              <textarea
                rows={3}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="Tell prospective roommates a bit about your study routine and hobbies…"
                className="w-full px-3.5 py-2 rounded-[10px] border border-[#D4CCB9] bg-[#F5F1E8]"
              />
            </div>
            <div className="flex justify-end">
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[10px] bg-[#253D35] hover:bg-[#192F28] text-[#F5F1E8] text-xs font-medium"
              >
                <Save className="w-3.5 h-3.5" />
                <span>Save changes</span>
              </button>
            </div>
          </form>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-[#E5DFD2] text-xs">
            <div className="p-3.5 rounded-[10px] bg-[#F5F1E8] border border-[#E5DFD2] flex items-center gap-3">
              <Mail className="w-4 h-4 text-[#526B5C] shrink-0" />
              <div className="min-w-0">
                <span className="text-[#77766E] block">Email</span>
                <span className="font-medium text-[#292C29] truncate block">{tenantProfile.email}</span>
              </div>
            </div>

            <div className="p-3.5 rounded-[10px] bg-[#F5F1E8] border border-[#E5DFD2] flex items-center gap-3">
              <Phone className="w-4 h-4 text-[#526B5C] shrink-0" />
              <div className="min-w-0">
                <span className="text-[#77766E] block">Phone</span>
                <span className="font-medium text-[#292C29] truncate block">{tenantProfile.phone}</span>
              </div>
            </div>

            <div className="p-3.5 rounded-[10px] bg-[#F5F1E8] border border-[#E5DFD2] flex items-center gap-3">
              <Calendar className="w-4 h-4 text-[#526B5C] shrink-0" />
              <div className="min-w-0">
                <span className="text-[#77766E] block">Target move-in</span>
                <span className="font-medium text-[#292C29] truncate block">{tenantProfile.preferredMoveInDate}</span>
              </div>
            </div>
          </div>
        )}
      </section>

      <section className="bg-[#FAF7F0] rounded-[12px] p-6 sm:p-8 border border-[#E5DFD2] space-y-5">
        <div className="flex items-center justify-between border-b border-[#E5DFD2] pb-3">
          <h3 className="font-serif text-2xl text-[#292C29]">Your living preferences</h3>
          <Link href="/tenant/preferences" className="text-xs font-medium text-[#253D35] hover:underline">
            Adjust
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          {[
            ['Monthly budget', `${formatINR(tenantProfile.budgetMin)} – ${formatINR(tenantProfile.budgetMax)}`],
            ['Area', `${tenantProfile.preferredLocation} (≤${tenantProfile.maxDistanceKm} km)`],
            ['Room sharing', `${tenantProfile.sharingPreference} sharing`],
            ['Food habits', tenantProfile.foodPreference],
            ['Sleep schedule', tenantProfile.sleepSchedule.replace('-', ' ')],
            ['Cleanliness', tenantProfile.cleanliness.replace('-', ' ')],
            ['Study noise', tenantProfile.noiseTolerance],
            ['Smoking', tenantProfile.smokingPreference],
          ].map(([label, val]) => (
            <div key={label} className="p-3.5 rounded-[10px] bg-[#F5F1E8] border border-[#E5DFD2]">
              <span className="text-[#77766E] block">{label}</span>
              <strong className="text-[#292C29] font-semibold block mt-0.5 capitalize">{val}</strong>
            </div>
          ))}
        </div>

        <div>
          <span className="text-[#77766E] text-xs font-medium block mb-2">Essential facilities</span>
          <div className="flex flex-wrap gap-1.5">
            {tenantProfile.essentialAmenities.map((a) => (
              <span
                key={a}
                className="text-xs px-2.5 py-1 rounded-[8px] bg-[#F5F1E8] text-[#292C29] border border-[#E5DFD2]"
              >
                {a}
              </span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
