'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import {
  SharingType,
  FoodPreference,
  SleepSchedule,
  CleanlinessLevel,
  NoiseTolerance,
  SmokingPreference,
  SocialHabit,
} from '@/types';
import { formatINR } from '@/lib/utils';
import { Save, RotateCcw, Check } from 'lucide-react';

export default function TenantPreferencesPage() {
  const router = useRouter();
  const { tenantProfile, updateTenantProfile } = useApp();

  const [budgetMin, setBudgetMin] = useState(tenantProfile.budgetMin);
  const [budgetMax, setBudgetMax] = useState(tenantProfile.budgetMax);
  const [preferredLocation, setPreferredLocation] = useState(tenantProfile.preferredLocation);
  const [maxDistanceKm, setMaxDistanceKm] = useState(tenantProfile.maxDistanceKm);
  const [sharingPreference, setSharingPreference] = useState<SharingType>(tenantProfile.sharingPreference);
  const [essentialAmenities, setEssentialAmenities] = useState<string[]>(tenantProfile.essentialAmenities);
  const [foodPreference, setFoodPreference] = useState<FoodPreference>(tenantProfile.foodPreference);
  const [sleepSchedule, setSleepSchedule] = useState<SleepSchedule>(tenantProfile.sleepSchedule);
  const [cleanliness, setCleanliness] = useState<CleanlinessLevel>(tenantProfile.cleanliness);
  const [noiseTolerance, setNoiseTolerance] = useState<NoiseTolerance>(tenantProfile.noiseTolerance);
  const [smokingPreference, setSmokingPreference] = useState<SmokingPreference>(tenantProfile.smokingPreference);
  const [socialHabit, setSocialHabit] = useState<SocialHabit>(tenantProfile.socialHabit);

  const amenityOptions = [
    'Wi-Fi',
    'Air conditioning',
    'Attached bathroom',
    'Laundry',
    'Washing machine',
    'Power backup',
    'CCTV',
    'Housekeeping',
    'Study area',
    'Parking',
    'Gym',
    'RO Water',
  ];

  const toggleAmenity = (amenity: string) => {
    setEssentialAmenities((prev) =>
      prev.includes(amenity) ? prev.filter((a) => a !== amenity) : [...prev, amenity]
    );
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateTenantProfile({
      budgetMin,
      budgetMax,
      preferredLocation,
      maxDistanceKm,
      sharingPreference,
      essentialAmenities,
      foodPreference,
      sleepSchedule,
      cleanliness,
      noiseTolerance,
      smokingPreference,
      socialHabit,
    });
    router.push('/tenant/dashboard');
  };

  const handleReset = () => {
    setBudgetMin(tenantProfile.budgetMin);
    setBudgetMax(tenantProfile.budgetMax);
    setPreferredLocation(tenantProfile.preferredLocation);
    setMaxDistanceKm(tenantProfile.maxDistanceKm);
    setSharingPreference(tenantProfile.sharingPreference);
    setEssentialAmenities(tenantProfile.essentialAmenities);
    setFoodPreference(tenantProfile.foodPreference);
    setSleepSchedule(tenantProfile.sleepSchedule);
    setCleanliness(tenantProfile.cleanliness);
    setNoiseTolerance(tenantProfile.noiseTolerance);
    setSmokingPreference(tenantProfile.smokingPreference);
    setSocialHabit(tenantProfile.socialHabit);
  };

  return (
    <form onSubmit={handleSave} className="space-y-6 pb-16 max-w-4xl">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E5DFD2] pb-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#526B5C]">
            Your living preferences
          </p>
          <h2 className="font-serif text-3xl text-[#292C29] mt-1">
            Budget, commute &amp; daily habits
          </h2>
          <p className="text-sm text-[#77766E] mt-1">
            Updating these preferences immediately updates your room and roommate recommendations.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[10px] border border-[#D4CCB9] bg-[#FAF7F0] hover:bg-[#E5DFD2] text-xs font-medium text-[#292C29]"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-5 py-2 rounded-[10px] bg-[#253D35] hover:bg-[#192F28] text-[#F5F1E8] text-xs font-medium"
          >
            <Save className="w-3.5 h-3.5" />
            <span>Save preferences</span>
          </button>
        </div>
      </div>

      {/* Section 1 */}
      <section className="bg-[#FAF7F0] rounded-[12px] p-6 border border-[#E5DFD2] space-y-5">
        <div className="border-b border-[#E5DFD2] pb-3">
          <h3 className="font-serif text-xl text-[#292C29]">Budget &amp; location</h3>
          <p className="text-xs text-[#77766E] mt-0.5">
            Monthly rent range and acceptable distance from {tenantProfile.collegeOrWorkplace}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <div className="flex justify-between text-xs mb-2">
              <span className="font-semibold text-[#292C29]">Minimum monthly rent</span>
              <strong className="text-[#253D35]">{formatINR(budgetMin)}</strong>
            </div>
            <input
              type="range"
              min={3000}
              max={10000}
              step={500}
              value={budgetMin}
              onChange={(e) => setBudgetMin(Number(e.target.value))}
              className="w-full accent-[#253D35] cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs mb-2">
              <span className="font-semibold text-[#292C29]">Maximum monthly rent</span>
              <strong className="text-[#253D35]">{formatINR(budgetMax)}</strong>
            </div>
            <input
              type="range"
              min={6000}
              max={20000}
              step={500}
              value={budgetMax}
              onChange={(e) => setBudgetMax(Number(e.target.value))}
              className="w-full accent-[#253D35] cursor-pointer"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-semibold text-[#292C29] mb-1.5">Preferred neighbourhood</label>
            <input
              type="text"
              value={preferredLocation}
              onChange={(e) => setPreferredLocation(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-[10px] border border-[#D4CCB9] bg-[#F5F1E8] text-sm focus:border-[#253D35] focus:outline-none"
              placeholder="e.g. Sector 15, Chandigarh"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs mb-2">
              <span className="font-semibold text-[#292C29]">Max campus distance</span>
              <strong className="text-[#253D35]">{maxDistanceKm} km</strong>
            </div>
            <input
              type="range"
              min={1}
              max={10}
              step={0.5}
              value={maxDistanceKm}
              onChange={(e) => setMaxDistanceKm(Number(e.target.value))}
              className="w-full accent-[#253D35] cursor-pointer"
            />
          </div>
        </div>
      </section>

      {/* Section 2 */}
      <section className="bg-[#FAF7F0] rounded-[12px] p-6 border border-[#E5DFD2] space-y-5">
        <div className="border-b border-[#E5DFD2] pb-3">
          <h3 className="font-serif text-xl text-[#292C29]">Room type &amp; facilities</h3>
          <p className="text-xs text-[#77766E] mt-0.5">
            Preferred sharing arrangement and facilities you need in the PG
          </p>
        </div>

        <div>
          <span className="block text-xs font-semibold text-[#292C29] mb-2">Sharing configuration</span>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-xs">
            {[
              { label: 'Single', val: 'single' },
              { label: 'Double', val: 'double' },
              { label: 'Triple', val: 'triple' },
              { label: 'Four', val: 'four' },
              { label: 'Flexible', val: 'any' },
            ].map((t) => (
              <button
                type="button"
                key={t.val}
                onClick={() => setSharingPreference(t.val as SharingType)}
                className={`py-2.5 px-3 rounded-[10px] border font-medium ${
                  sharingPreference === t.val
                    ? 'bg-[#253D35] text-[#F5F1E8] border-[#253D35]'
                    : 'bg-[#F5F1E8] border-[#D4CCB9] text-[#292C29] hover:bg-[#E5DFD2]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <span className="block text-xs font-semibold text-[#292C29] mb-2">Essential facilities</span>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {amenityOptions.map((amenity) => {
              const checked = essentialAmenities.includes(amenity);
              return (
                <button
                  type="button"
                  key={amenity}
                  onClick={() => toggleAmenity(amenity)}
                  className={`flex items-center justify-between px-3 py-2.5 rounded-[10px] border text-xs font-medium ${
                    checked
                      ? 'border-[#253D35] bg-[#E5DFD2]/70 text-[#292C29]'
                      : 'border-[#E5DFD2] bg-[#F5F1E8] text-[#77766E] hover:border-[#D4CCB9]'
                  }`}
                >
                  <span>{amenity}</span>
                  {checked && <Check className="w-3.5 h-3.5 text-[#253D35]" />}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 3 */}
      <section className="bg-[#FAF7F0] rounded-[12px] p-6 border border-[#E5DFD2] space-y-5">
        <div className="border-b border-[#E5DFD2] pb-3">
          <h3 className="font-serif text-xl text-[#292C29]">Daily habits &amp; roommate fit</h3>
          <p className="text-xs text-[#77766E] mt-0.5">
            Helps match you with people whose day-to-day rhythm fits yours
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
          <div>
            <label className="block text-xs font-semibold text-[#292C29] mb-1.5">Food preference</label>
            <select
              value={foodPreference}
              onChange={(e) => setFoodPreference(e.target.value as FoodPreference)}
              className="w-full p-2.5 rounded-[10px] border border-[#D4CCB9] bg-[#F5F1E8] text-xs font-medium"
            >
              <option value="vegetarian">Vegetarian</option>
              <option value="non-vegetarian">Non-vegetarian</option>
              <option value="vegan">Vegan</option>
              <option value="no-preference">No preference</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#292C29] mb-1.5">Sleep routine</label>
            <select
              value={sleepSchedule}
              onChange={(e) => setSleepSchedule(e.target.value as SleepSchedule)}
              className="w-full p-2.5 rounded-[10px] border border-[#D4CCB9] bg-[#F5F1E8] text-xs font-medium"
            >
              <option value="early-sleeper">Early sleeper (~10:30 PM)</option>
              <option value="night-owl">Night owl (past 1:00 AM)</option>
              <option value="flexible">Flexible</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#292C29] mb-1.5">Cleanliness</label>
            <select
              value={cleanliness}
              onChange={(e) => setCleanliness(e.target.value as CleanlinessLevel)}
              className="w-full p-2.5 rounded-[10px] border border-[#D4CCB9] bg-[#F5F1E8] text-xs font-medium"
            >
              <option value="very-particular">Very tidy (daily tidiness)</option>
              <option value="moderately-particular">Moderately tidy</option>
              <option value="flexible">Flexible</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#292C29] mb-1.5">Study noise level</label>
            <select
              value={noiseTolerance}
              onChange={(e) => setNoiseTolerance(e.target.value as NoiseTolerance)}
              className="w-full p-2.5 rounded-[10px] border border-[#D4CCB9] bg-[#F5F1E8] text-xs font-medium"
            >
              <option value="quiet">Quiet study environment</option>
              <option value="moderate">Moderate background noise</option>
              <option value="social">Social / lively</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#292C29] mb-1.5">Smoking policy</label>
            <select
              value={smokingPreference}
              onChange={(e) => setSmokingPreference(e.target.value as SmokingPreference)}
              className="w-full p-2.5 rounded-[10px] border border-[#D4CCB9] bg-[#F5F1E8] text-xs font-medium"
            >
              <option value="non-smoking">Non-smoking room</option>
              <option value="no-preference">No preference</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#292C29] mb-1.5">Social energy</label>
            <select
              value={socialHabit}
              onChange={(e) => setSocialHabit(e.target.value as SocialHabit)}
              className="w-full p-2.5 rounded-[10px] border border-[#D4CCB9] bg-[#F5F1E8] text-xs font-medium"
            >
              <option value="introverted">Introverted (values quiet time)</option>
              <option value="balanced">Balanced (friendly &amp; respectful)</option>
              <option value="extroverted">Extroverted (enjoys group hangouts)</option>
            </select>
          </div>
        </div>
      </section>

      <div className="flex justify-end">
        <button
          type="submit"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-[10px] bg-[#253D35] hover:bg-[#192F28] text-[#F5F1E8] text-xs font-medium"
        >
          <Save className="w-4 h-4" />
          <span>Save &amp; return to overview</span>
        </button>
      </div>
    </form>
  );
}
