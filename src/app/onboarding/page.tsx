'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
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
import { ROLE_HOME, validatePasswordForRegistration } from '@/lib/auth';
import { ArrowRight, ArrowLeft, Check, AlertCircle } from 'lucide-react';

export default function OnboardingPage() {
  const router = useRouter();
  const { tenantProfile, updateTenantProfile, currentAccount, registerAccount } = useApp();

  const [step, setStep] = useState(1);

  const [name, setName] = useState(currentAccount?.name || tenantProfile.name);
  const [age, setAge] = useState(tenantProfile.age);
  const [gender, setGender] = useState<'male' | 'female' | 'other'>(tenantProfile.gender);
  const [occupation, setOccupation] = useState<'student' | 'working-professional' | 'intern'>(
    tenantProfile.occupation
  );
  const [collegeOrWorkplace, setCollegeOrWorkplace] = useState(tenantProfile.collegeOrWorkplace);
  const [city, setCity] = useState(tenantProfile.city);

  const [budgetMin, setBudgetMin] = useState(tenantProfile.budgetMin);
  const [budgetMax, setBudgetMax] = useState(tenantProfile.budgetMax);
  const [preferredLocation, setPreferredLocation] = useState(tenantProfile.preferredLocation);
  const [maxDistanceKm, setMaxDistanceKm] = useState(tenantProfile.maxDistanceKm);
  const [preferredMoveInDate, setPreferredMoveInDate] = useState(tenantProfile.preferredMoveInDate);
  const [stayDurationMonths, setStayDurationMonths] = useState(tenantProfile.stayDurationMonths);

  const [sharingPreference, setSharingPreference] = useState<SharingType>(tenantProfile.sharingPreference);
  const [essentialAmenities, setEssentialAmenities] = useState<string[]>(tenantProfile.essentialAmenities);

  const [foodPreference, setFoodPreference] = useState<FoodPreference>(tenantProfile.foodPreference);
  const [sleepSchedule, setSleepSchedule] = useState<SleepSchedule>(tenantProfile.sleepSchedule);
  const [cleanliness, setCleanliness] = useState<CleanlinessLevel>(tenantProfile.cleanliness);
  const [noiseTolerance, setNoiseTolerance] = useState<NoiseTolerance>(tenantProfile.noiseTolerance);
  const [smokingPreference, setSmokingPreference] = useState<SmokingPreference>(tenantProfile.smokingPreference);
  const [socialHabit, setSocialHabit] = useState<SocialHabit>(tenantProfile.socialHabit);

  // Account fields shown on Step 5 when the visitor is not yet signed in
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');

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

  const preferenceUpdates = {
    name,
    age,
    gender,
    occupation,
    collegeOrWorkplace,
    city,
    budgetMin,
    budgetMax,
    preferredLocation,
    maxDistanceKm,
    preferredMoveInDate,
    stayDurationMonths,
    sharingPreference,
    essentialAmenities,
    foodPreference,
    sleepSchedule,
    cleanliness,
    noiseTolerance,
    smokingPreference,
    socialHabit,
  };

  const handleFinish = () => {
    setError('');

    if (currentAccount) {
      if (currentAccount.role === 'tenant') {
        updateTenantProfile(preferenceUpdates, currentAccount);
        router.push('/tenant/dashboard');
      } else {
        router.push(ROLE_HOME[currentAccount.role]);
      }
      return;
    }

    const passErr = validatePasswordForRegistration(password);
    if (passErr) {
      setError(passErr);
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    const res = registerAccount({
      role: 'tenant',
      name,
      email,
      phone,
      password,
      collegeOrWorkplace,
      city,
    });

    if (!res.ok) {
      setError(res.error);
      return;
    }

    updateTenantProfile(preferenceUpdates, res.account);
    router.push('/tenant/dashboard');
  };

  const stepTitles = [
    { num: 1, label: 'About you' },
    { num: 2, label: 'Budget & area' },
    { num: 3, label: 'Facilities' },
    { num: 4, label: 'Daily habits' },
    { num: 5, label: 'Review' },
  ];

  return (
    <div className="min-h-screen bg-[#F5F1E8] text-[#292C29] flex flex-col">
      <header className="max-w-5xl w-full mx-auto px-4 sm:px-6 h-16 flex items-center justify-between border-b border-[#E5DFD2]">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-[10px] overflow-hidden border border-[#E5DFD2] bg-[#FAF7F0]">
            <Image src="/roomsync-logo.webp" alt="RoomSync" width={72} height={72} className="w-full h-full object-contain" />
          </div>
          <span className="font-serif text-xl text-[#292C29]">RoomSync</span>
        </Link>
        <Link
          href={currentAccount ? ROLE_HOME[currentAccount.role] : '/login'}
          className="text-sm text-[#526B5C] hover:text-[#253D35] font-medium"
        >
          {currentAccount ? 'Back to dashboard' : 'Already have an account? Sign in'}
        </Link>
      </header>

      <main className="flex-1 py-8 sm:py-12 px-4 sm:px-6">
        <div className="max-w-3xl w-full mx-auto space-y-6">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#526B5C]">
              Your living preferences · Step {step} of 5
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl text-[#292C29]">
              Find a place that feels right
            </h1>
            <p className="text-sm text-[#77766E]">
              Share your budget, campus commute, and daily habits so we can highlight compatible PGs and roommates.
            </p>
          </div>

          {/* Stepper */}
          <div className="grid grid-cols-5 gap-2">
            {stepTitles.map((st) => (
              <button
                key={st.num}
                type="button"
                onClick={() => setStep(st.num)}
                className={`flex items-center gap-2 px-3 py-2.5 rounded-[10px] border text-xs font-medium text-left ${
                  step === st.num
                    ? 'bg-[#253D35] text-[#F5F1E8] border-[#253D35]'
                    : step > st.num
                    ? 'bg-[#E5DFD2] text-[#292C29] border-[#D4CCB9]'
                    : 'bg-[#FAF7F0] text-[#77766E] border-[#E5DFD2]'
                }`}
              >
                <span className="font-semibold shrink-0">{step > st.num ? '✓' : `0${st.num}`}</span>
                <span className="hidden sm:inline truncate">{st.label}</span>
              </button>
            ))}
          </div>

          <div className="bg-[#FAF7F0] rounded-[12px] p-6 sm:p-8 border border-[#E5DFD2]">
            {step === 1 && (
              <div className="space-y-6">
                <div className="border-b border-[#E5DFD2] pb-4">
                  <h2 className="font-serif text-2xl text-[#292C29]">About you</h2>
                  <p className="text-xs text-[#77766E] mt-1">
                    Basic details for your accommodation profile
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div>
                    <label className="block text-xs font-semibold text-[#292C29] mb-1.5">Full name</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-[10px] border border-[#D4CCB9] bg-[#F5F1E8] text-sm focus:border-[#253D35] focus:outline-none"
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#292C29] mb-1.5">Age</label>
                    <input
                      type="number"
                      min={17}
                      max={40}
                      value={age}
                      onChange={(e) => setAge(Number(e.target.value))}
                      className="w-full px-3.5 py-2.5 rounded-[10px] border border-[#D4CCB9] bg-[#F5F1E8] text-sm focus:border-[#253D35] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#292C29] mb-1.5">Accommodation preference</label>
                    <select
                      value={gender}
                      onChange={(e) => setGender(e.target.value as 'male' | 'female' | 'other')}
                      className="w-full px-3.5 py-2.5 rounded-[10px] border border-[#D4CCB9] bg-[#F5F1E8] text-sm focus:border-[#253D35] focus:outline-none"
                    >
                      <option value="male">Male (Boys PG)</option>
                      <option value="female">Female (Girls PG)</option>
                      <option value="other">Co-ed / Flexible</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#292C29] mb-1.5">Occupation</label>
                    <select
                      value={occupation}
                      onChange={(e) =>
                        setOccupation(e.target.value as 'student' | 'working-professional' | 'intern')
                      }
                      className="w-full px-3.5 py-2.5 rounded-[10px] border border-[#D4CCB9] bg-[#F5F1E8] text-sm focus:border-[#253D35] focus:outline-none"
                    >
                      <option value="student">University student</option>
                      <option value="intern">Intern / Trainee</option>
                      <option value="working-professional">Working professional</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#292C29] mb-1.5">College or workplace</label>
                    <input
                      type="text"
                      required
                      value={collegeOrWorkplace}
                      onChange={(e) => setCollegeOrWorkplace(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-[10px] border border-[#D4CCB9] bg-[#F5F1E8] text-sm focus:border-[#253D35] focus:outline-none"
                      placeholder="e.g. Panjab University (PU)"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#292C29] mb-1.5">City</label>
                    <input
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-[10px] border border-[#D4CCB9] bg-[#F5F1E8] text-sm focus:border-[#253D35] focus:outline-none"
                      placeholder="e.g. Chandigarh"
                    />
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6">
                <div className="border-b border-[#E5DFD2] pb-4">
                  <h2 className="font-serif text-2xl text-[#292C29]">Budget &amp; neighbourhood</h2>
                  <p className="text-xs text-[#77766E] mt-1">
                    Helps prioritise rooms within your monthly range and commute radius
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

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div>
                    <label className="block text-xs font-semibold text-[#292C29] mb-1.5">Preferred sector or area</label>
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
                      <span className="font-semibold text-[#292C29]">Max distance from campus</span>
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
                  <div>
                    <label className="block text-xs font-semibold text-[#292C29] mb-1.5">Move-in date</label>
                    <input
                      type="date"
                      value={preferredMoveInDate}
                      onChange={(e) => setPreferredMoveInDate(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-[10px] border border-[#D4CCB9] bg-[#F5F1E8] text-sm focus:border-[#253D35] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#292C29] mb-1.5">Expected stay duration</label>
                    <select
                      value={stayDurationMonths}
                      onChange={(e) => setStayDurationMonths(Number(e.target.value))}
                      className="w-full px-3.5 py-2.5 rounded-[10px] border border-[#D4CCB9] bg-[#F5F1E8] text-sm focus:border-[#253D35] focus:outline-none"
                    >
                      <option value={6}>6 Months (Semester)</option>
                      <option value={10}>10–12 Months (Academic year)</option>
                      <option value={24}>2+ Years (Long term)</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-6">
                <div className="border-b border-[#E5DFD2] pb-4">
                  <h2 className="font-serif text-2xl text-[#292C29]">Room type &amp; facilities</h2>
                  <p className="text-xs text-[#77766E] mt-1">
                    Choose your preferred room sharing arrangement and essential amenities
                  </p>
                </div>

                <div>
                  <span className="block text-xs font-semibold text-[#292C29] mb-2">Room sharing</span>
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
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {amenityOptions.map((amenity) => {
                      const checked = essentialAmenities.includes(amenity);
                      return (
                        <button
                          type="button"
                          key={amenity}
                          onClick={() => toggleAmenity(amenity)}
                          className={`flex items-center justify-between px-3.5 py-2.5 rounded-[10px] border text-xs font-medium ${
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
              </div>
            )}

            {step === 4 && (
              <div className="space-y-6">
                <div className="border-b border-[#E5DFD2] pb-4">
                  <h2 className="font-serif text-2xl text-[#292C29]">Daily habits &amp; routine</h2>
                  <p className="text-xs text-[#77766E] mt-1">
                    Used to find roommates with compatible sleep, cleanliness, and study habits
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div>
                    <label className="block text-xs font-semibold text-[#292C29] mb-1.5">Food preference</label>
                    <select
                      value={foodPreference}
                      onChange={(e) => setFoodPreference(e.target.value as FoodPreference)}
                      className="w-full px-3.5 py-2.5 rounded-[10px] border border-[#D4CCB9] bg-[#F5F1E8] text-sm"
                    >
                      <option value="vegetarian">Vegetarian</option>
                      <option value="non-vegetarian">Non-vegetarian</option>
                      <option value="vegan">Vegan</option>
                      <option value="no-preference">No preference</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#292C29] mb-1.5">Sleeping schedule</label>
                    <select
                      value={sleepSchedule}
                      onChange={(e) => setSleepSchedule(e.target.value as SleepSchedule)}
                      className="w-full px-3.5 py-2.5 rounded-[10px] border border-[#D4CCB9] bg-[#F5F1E8] text-sm"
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
                      className="w-full px-3.5 py-2.5 rounded-[10px] border border-[#D4CCB9] bg-[#F5F1E8] text-sm"
                    >
                      <option value="very-particular">Very tidy (clean desk &amp; room daily)</option>
                      <option value="moderately-particular">Moderately tidy</option>
                      <option value="flexible">Flexible</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#292C29] mb-1.5">Study noise preference</label>
                    <select
                      value={noiseTolerance}
                      onChange={(e) => setNoiseTolerance(e.target.value as NoiseTolerance)}
                      className="w-full px-3.5 py-2.5 rounded-[10px] border border-[#D4CCB9] bg-[#F5F1E8] text-sm"
                    >
                      <option value="quiet">Quiet study environment</option>
                      <option value="moderate">Moderate background noise</option>
                      <option value="social">Social / music-friendly</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#292C29] mb-1.5">Smoking preference</label>
                    <select
                      value={smokingPreference}
                      onChange={(e) => setSmokingPreference(e.target.value as SmokingPreference)}
                      className="w-full px-3.5 py-2.5 rounded-[10px] border border-[#D4CCB9] bg-[#F5F1E8] text-sm"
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
                      className="w-full px-3.5 py-2.5 rounded-[10px] border border-[#D4CCB9] bg-[#F5F1E8] text-sm"
                    >
                      <option value="introverted">Introverted (values quiet time)</option>
                      <option value="balanced">Balanced (friendly &amp; respectful)</option>
                      <option value="extroverted">Extroverted (enjoys group hangouts)</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {step === 5 && (
              <div className="space-y-6">
                <div className="border-b border-[#E5DFD2] pb-4">
                  <h2 className="font-serif text-2xl text-[#292C29]">Review your preferences</h2>
                  <p className="text-xs text-[#77766E] mt-1">
                    Confirm your details before viewing your recommended PGs and roommates
                  </p>
                </div>

                <div className="bg-[#F5F1E8] p-5 rounded-[10px] border border-[#E5DFD2] space-y-4 text-xs">
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    <div>
                      <span className="text-[#77766E] block">Name</span>
                      <strong className="text-[#292C29] text-sm font-semibold">{name} ({age}y)</strong>
                    </div>
                    <div>
                      <span className="text-[#77766E] block">Campus / Work</span>
                      <strong className="text-[#292C29] font-semibold">{collegeOrWorkplace}</strong>
                    </div>
                    <div>
                      <span className="text-[#77766E] block">Monthly budget</span>
                      <strong className="text-[#253D35] font-semibold">
                        {formatINR(budgetMin)} – {formatINR(budgetMax)}
                      </strong>
                    </div>
                    <div>
                      <span className="text-[#77766E] block">Preferred area</span>
                      <strong className="text-[#292C29] font-semibold">
                        {preferredLocation} (≤{maxDistanceKm} km)
                      </strong>
                    </div>
                    <div>
                      <span className="text-[#77766E] block">Sharing</span>
                      <strong className="text-[#292C29] font-semibold capitalize">{sharingPreference} sharing</strong>
                    </div>
                    <div>
                      <span className="text-[#77766E] block">Habits</span>
                      <strong className="text-[#292C29] font-semibold capitalize">
                        {foodPreference} · {sleepSchedule.replace('-', ' ')}
                      </strong>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[#E5DFD2]">
                    <span className="text-[#77766E] block mb-1.5">
                      Selected facilities ({essentialAmenities.length})
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {essentialAmenities.map((a) => (
                        <span
                          key={a}
                          className="bg-[#FAF7F0] px-2.5 py-1 rounded-[8px] border border-[#E5DFD2] text-[#292C29]"
                        >
                          {a}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {!currentAccount && (
                  <div className="rounded-[10px] border border-[#D4CCB9] bg-[#F5F1E8] p-5 space-y-4">
                    <div>
                      <h3 className="text-sm font-semibold text-[#292C29]">
                        Create your student account to save these preferences
                      </h3>
                      <p className="text-xs text-[#77766E] mt-0.5">
                        Already registered?{' '}
                        <Link href="/login?redirect=/onboarding" className="text-[#253D35] font-semibold underline">
                          Sign in first
                        </Link>
                        .
                      </p>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-3 text-sm">
                      <div>
                        <label className="block text-xs font-medium text-[#292C29] mb-1">Email address</label>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            if (error) setError('');
                          }}
                          placeholder="you@example.com"
                          className="w-full px-3 py-2 rounded-[10px] border border-[#D4CCB9] bg-[#FAF7F0] text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-[#292C29] mb-1">Phone number</label>
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => {
                            setPhone(e.target.value);
                            if (error) setError('');
                          }}
                          placeholder="+91 98765 43210"
                          className="w-full px-3 py-2 rounded-[10px] border border-[#D4CCB9] bg-[#FAF7F0] text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-[#292C29] mb-1">Password</label>
                        <input
                          type="password"
                          required
                          minLength={6}
                          value={password}
                          onChange={(e) => {
                            setPassword(e.target.value);
                            if (error) setError('');
                          }}
                          placeholder="At least 6 characters"
                          className="w-full px-3 py-2 rounded-[10px] border border-[#D4CCB9] bg-[#FAF7F0] text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-[#292C29] mb-1">Confirm password</label>
                        <input
                          type="password"
                          required
                          value={confirmPassword}
                          onChange={(e) => {
                            setConfirmPassword(e.target.value);
                            if (error) setError('');
                          }}
                          placeholder="Repeat password"
                          className="w-full px-3 py-2 rounded-[10px] border border-[#D4CCB9] bg-[#FAF7F0] text-sm"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {error && (
                  <div
                    role="alert"
                    className="flex items-start gap-2 rounded-[10px] border border-[#A64B3A]/40 bg-[#F5E9E2] px-3.5 py-2.5 text-sm text-[#7E3122]"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{error}</span>
                  </div>
                )}
              </div>
            )}

            <div className="flex items-center justify-between pt-6 border-t border-[#E5DFD2] mt-6">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={() => setStep(step - 1)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-[10px] border border-[#D4CCB9] bg-[#F5F1E8] hover:bg-[#E5DFD2] text-xs font-medium text-[#292C29]"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Previous</span>
                </button>
              ) : (
                <div />
              )}

              {step < 5 ? (
                <button
                  type="button"
                  onClick={() => setStep(step + 1)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[10px] bg-[#253D35] hover:bg-[#192F28] text-[#F5F1E8] text-xs font-medium"
                >
                  <span>Continue</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleFinish}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-[10px] bg-[#253D35] hover:bg-[#192F28] text-[#F5F1E8] text-xs font-medium"
                >
                  <span>{currentAccount ? 'Save preferences' : 'Create account & continue'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
