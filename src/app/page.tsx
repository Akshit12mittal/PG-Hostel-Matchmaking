'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Navbar from '@/components/common/Navbar';
import Footer from '@/components/common/Footer';
import { useApp } from '@/context/AppContext';
import { formatINR } from '@/lib/utils';
import { ArrowRight, Check, MapPin, BedDouble } from 'lucide-react';

const GUIDES = {
  Student: [
    ['Share your daily habits', 'Tell us your budget, preferred sector near campus, sleep routine, and study habits.'],
    ['Browse verified PGs', 'Compare real monthly rent, distance to university gates, meals, and open beds side by side.'],
    ['Meet compatible roommates', 'See plain reasons why you and a potential roommate would live well together before moving in.'],
    ['Book a visit', 'Send a message to the PG owner, confirm a walkthrough time, and move in settled.'],
  ],
  Resident: [
    ['Your stay at a glance', 'Check your room number, bed assignment, quiet hours, and roommate details in one place.'],
    ['Rent and documents', 'Upload monthly payment receipts and keep your rental agreement and ID paperwork organised.'],
    ['Maintenance requests', 'Raise repairs with photos, follow manager updates, and confirm when the work is done.'],
  ],
  Manager: [
    ['Track room and bed availability', 'Keep vacant, occupied, and notice-period beds accurate so listings stay honest.'],
    ['Place compatible roommates', 'Review suggested residents for open beds based on shared sleep, quiet hours, and habits.'],
    ['Handle repairs and rent', 'Verify resident rent receipts and move maintenance requests from open to resolved.'],
  ],
  Owner: [
    ['List your property', 'Add rooms, monthly rent, security deposit, house rules, meals, and real room photos.'],
    ['Respond to student enquiries', 'Review prospective students, schedule property visits, and track pipeline status.'],
    ['Coordinate your managers', 'Assign PG managers to specific properties and oversee escalated maintenance requests.'],
  ],
} as const;

type GuideRole = keyof typeof GUIDES;

export default function LandingPage() {
  const { properties, roommates } = useApp();
  const [role, setRole] = useState<GuideRole>('Student');
  const [activeStep, setActiveStep] = useState(0);

  const featuredProperties = properties.slice(0, 3);
  const sampleRoommate = roommates[0];

  return (
    <div className="flex min-h-screen flex-col bg-[#F5F1E8] text-[#292C29]">
      <Navbar />

      <main className="flex-1">
        {/* Editorial Hero */}
        <section className="max-w-7xl mx-auto px-4 sm:px-8 pt-10 pb-16 lg:pt-16 lg:pb-24">
          <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-14 items-center">
            <div className="space-y-6">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#526B5C]">
                Chandigarh · Mohali · Kharar
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[54px] leading-[1.08] text-[#292C29]">
                Find a place that feels right, and people you can live with.
              </h1>
              <p className="text-base sm:text-lg text-[#77766E] max-w-xl leading-relaxed">
                RoomSync helps students and young professionals discover verified PGs near campus, compare real room details, and match with roommates who share their daily rhythm.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="/tenant/rooms"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-[10px] bg-[#253D35] hover:bg-[#192F28] text-[#F5F1E8] text-sm font-medium"
                >
                  <span>Explore rooms near campus</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/onboarding"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-[10px] border border-[#D4CCB9] bg-[#FAF7F0] hover:bg-[#E5DFD2] text-[#292C29] text-sm font-medium"
                >
                  <span>Set living preferences</span>
                </Link>
              </div>

              <div className="pt-4 border-t border-[#E5DFD2] grid grid-cols-3 gap-4 max-w-lg text-sm">
                <div>
                  <span className="font-serif text-2xl text-[#292C29] block">{properties.length}</span>
                  <span className="text-xs text-[#77766E]">Listed PGs &amp; hostels</span>
                </div>
                <div>
                  <span className="font-serif text-2xl text-[#292C29] block">{roommates.length}</span>
                  <span className="text-xs text-[#77766E]">Active roommate profiles</span>
                </div>
                <div>
                  <span className="font-serif text-2xl text-[#292C29] block">7 habits</span>
                  <span className="text-xs text-[#77766E]">Checked for fit</span>
                </div>
              </div>
            </div>

            {/* Right: Grounded Photography Collage */}
            <div className="grid grid-cols-12 gap-4 items-stretch">
              <div className="col-span-12 sm:col-span-7 relative h-72 sm:h-[380px] rounded-[12px] overflow-hidden border border-[#E5DFD2]">
                <Image
                  src={featuredProperties[0]?.images[0] || 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1000&q=80'}
                  alt={featuredProperties[0]?.name || 'Student living room'}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 35vw"
                  className="object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-[#192F28]/90 text-[#F5F1E8] px-4 py-3">
                  <p className="text-xs text-[#E5DFD2]/80">{featuredProperties[0]?.locality}, {featuredProperties[0]?.city}</p>
                  <div className="flex items-center justify-between gap-2 mt-0.5">
                    <span className="text-sm font-medium">{featuredProperties[0]?.name}</span>
                    <span className="text-sm font-semibold">{formatINR(featuredProperties[0]?.monthlyRent || 8500)}/mo</span>
                  </div>
                </div>
              </div>

              <div className="col-span-12 sm:col-span-5 flex flex-col gap-4">
                <div className="relative h-44 sm:flex-1 rounded-[12px] overflow-hidden border border-[#E5DFD2]">
                  <Image
                    src={featuredProperties[1]?.images[0] || 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=1000&q=80'}
                    alt={featuredProperties[1]?.name || 'Furnished PG study room'}
                    fill
                    sizes="(max-width: 1024px) 100vw, 25vw"
                    className="object-cover"
                  />
                </div>
                {sampleRoommate && (
                  <div className="rounded-[12px] border border-[#E5DFD2] bg-[#FAF7F0] p-4 space-y-2.5">
                    <div className="flex items-center gap-3">
                      <div className="relative w-10 h-10 rounded-[10px] overflow-hidden border border-[#E5DFD2] shrink-0">
                        <Image
                          src={sampleRoommate.photoUrl}
                          alt={sampleRoommate.name}
                          fill
                          sizes="40px"
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#292C29] truncate">{sampleRoommate.name}</p>
                        <p className="text-xs text-[#77766E] truncate">{sampleRoommate.collegeOrWorkplace}</p>
                      </div>
                    </div>
                    <p className="text-xs text-[#526B5C] leading-relaxed">
                      Early sleeper, quiet study hours, vegetarian kitchen. Looking for double sharing near Sector 15.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Featured Properties Marketplace Strip */}
        <section className="border-t border-[#E5DFD2] bg-[#FAF7F0] py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C98260]">
                  Verified housing
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl text-[#292C29] mt-1">
                  Explore rooms near your campus
                </h2>
              </div>
              <Link
                href="/tenant/rooms"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#253D35] hover:text-[#192F28]"
              >
                <span>View all {properties.length} properties</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {featuredProperties.map((p) => {
                const landmark = p.distanceLandmarks[0];
                return (
                  <Link
                    key={p.id}
                    href={`/tenant/rooms/${p.id}`}
                    className="group rounded-[12px] border border-[#E5DFD2] bg-[#F5F1E8] overflow-hidden hover:border-[#526B5C] transition-colors flex flex-col"
                  >
                    <div className="relative h-56 w-full overflow-hidden bg-[#E5DFD2]">
                      <Image
                        src={p.images[0]}
                        alt={p.name}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover group-hover:scale-[1.02] transition-transform duration-300"
                      />
                      <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-[8px] bg-[#192F28]/90 text-[#F5F1E8] text-xs font-medium capitalize">
                        {p.genderType === 'boys' ? 'Boys PG' : p.genderType === 'girls' ? 'Girls PG' : 'Co-ed'}
                      </span>
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                      <div>
                        <div className="flex items-baseline justify-between gap-2">
                          <h3 className="text-lg font-semibold text-[#292C29] group-hover:text-[#253D35]">
                            {p.name}
                          </h3>
                          <span className="text-base font-semibold text-[#253D35] shrink-0">
                            {formatINR(p.monthlyRent)}<span className="text-xs font-normal text-[#77766E]">/mo</span>
                          </span>
                        </div>
                        <p className="text-xs text-[#77766E] mt-1 flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-[#526B5C] shrink-0" />
                          <span>{p.locality}{landmark ? ` · ${landmark.distanceKm} km from ${landmark.landmark}` : ''}</span>
                        </p>
                        <p className="text-sm text-[#77766E] mt-2.5 line-clamp-2 leading-relaxed">
                          {p.tagline}
                        </p>
                      </div>
                      <div className="pt-3 border-t border-[#E5DFD2] flex items-center justify-between text-xs text-[#292C29]">
                        <span className="flex items-center gap-1.5 text-[#526B5C] font-medium">
                          <BedDouble className="w-4 h-4" />
                          {p.availableBeds} beds open
                        </span>
                        <span className="text-[#77766E] capitalize">
                          {p.roomTypes.join(' / ')} sharing
                        </span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* Human-centered Roommate Matchmaking Section */}
        <section className="py-16 lg:py-20 bg-[#F5F1E8]">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#526B5C]">
                Roommate compatibility
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#292C29] leading-tight">
                Find your kind of roommate, without the guesswork.
              </h2>
              <p className="text-base text-[#77766E] leading-relaxed">
                Sharing a room goes smoothly when your daily routines line up. Instead of leaving you with an unexplained number, RoomSync shows you the specific habits you have in common—and where you might differ.
              </p>

              <ul className="space-y-3 pt-2 text-sm text-[#292C29]">
                {[
                  'Both prefer a clean living space',
                  'Both have similar sleeping schedules',
                  'Both prefer a quiet study environment',
                  'Both have similar budget expectations',
                ].map((reason) => (
                  <li key={reason} className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-[8px] bg-[#E5DFD2] text-[#253D35] flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5" />
                    </span>
                    <span>{reason}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-2">
                <Link
                  href="/tenant/roommates"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#253D35] hover:text-[#192F28] underline underline-offset-4"
                >
                  <span>Meet people with similar habits</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Grounded Two-Person Compatibility Preview */}
            <div className="rounded-[12px] border border-[#E5DFD2] bg-[#FAF7F0] p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between border-b border-[#E5DFD2] pb-4">
                <div>
                  <span className="text-xs text-[#77766E] uppercase tracking-wider font-medium">
                    Sample compatibility summary
                  </span>
                  <h3 className="text-lg font-semibold text-[#292C29] mt-0.5">
                    Rahul &amp; Devansh · Sector 15
                  </h3>
                </div>
                <span className="px-3 py-1 rounded-[10px] bg-[#253D35] text-[#F5F1E8] text-sm font-medium">
                  94% fit
                </span>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                {roommates.slice(0, 2).map((rm) => (
                  <div key={rm.id} className="rounded-[10px] border border-[#E5DFD2] bg-[#F5F1E8] p-4 space-y-2">
                    <div className="flex items-center gap-3">
                      <div className="relative w-11 h-11 rounded-[10px] overflow-hidden border border-[#E5DFD2] shrink-0">
                        <Image src={rm.photoUrl} alt={rm.name} fill sizes="44px" className="object-cover" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#292C29] truncate">{rm.name}</p>
                        <p className="text-xs text-[#77766E] truncate">{rm.collegeOrWorkplace}</p>
                      </div>
                    </div>
                    <p className="text-xs text-[#77766E] capitalize">
                      {rm.sleepSchedule.replace('-', ' ')} · {rm.foodPreference} · {formatINR(rm.budgetMonthly)}/mo
                    </p>
                  </div>
                ))}
              </div>

              <div className="rounded-[10px] bg-[#E5DFD2]/55 p-4 space-y-1.5 text-xs text-[#292C29]">
                <p className="font-semibold text-[#253D35]">Why they live well together</p>
                <p className="text-[#77766E]">
                  Both sleep around 10:30 PM, prefer a tidy room, follow a vegetarian diet, and keep weekday evenings quiet for studying.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works — Role Walkthrough */}
        <section id="how-it-works" className="scroll-mt-20 border-t border-[#E5DFD2] bg-[#E5DFD2]/45 py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#526B5C]">
                  Built for everyone in a PG
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl text-[#292C29] mt-1">
                  How RoomSync works
                </h2>
              </div>

              <div className="flex flex-wrap gap-2" role="group" aria-label="Choose your role">
                {(['Student', 'Resident', 'Manager', 'Owner'] as const).map((r) => (
                  <button
                    key={r}
                    type="button"
                    aria-pressed={role === r}
                    onClick={() => {
                      setRole(r);
                      setActiveStep(0);
                    }}
                    className={`px-4 py-2 rounded-[10px] text-sm font-medium border ${
                      role === r
                        ? 'bg-[#253D35] text-[#F5F1E8] border-[#253D35]'
                        : 'bg-[#FAF7F0] text-[#292C29] border-[#D4CCB9] hover:bg-[#E5DFD2]'
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid lg:grid-cols-[1fr_1fr] gap-8 items-start">
              <div className="space-y-3">
                {GUIDES[role].map(([title, desc], idx) => (
                  <button
                    key={title}
                    type="button"
                    onClick={() => setActiveStep(idx)}
                    className={`w-full text-left p-5 rounded-[12px] border transition-colors ${
                      activeStep === idx
                        ? 'bg-[#FAF7F0] border-[#253D35]'
                        : 'bg-[#F5F1E8] border-[#E5DFD2] hover:border-[#C8C0AF]'
                    }`}
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="text-xs font-semibold text-[#C98260]">0{idx + 1}</span>
                      <div>
                        <h3 className="text-base font-semibold text-[#292C29]">{title}</h3>
                        <p className="text-sm text-[#77766E] mt-1 leading-relaxed">{desc}</p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>

              <div className="rounded-[12px] border border-[#E5DFD2] bg-[#FAF7F0] overflow-hidden">
                <div className="relative h-64 sm:h-72 w-full bg-[#E5DFD2]">
                  <Image
                    src={properties[(activeStep + (role === 'Owner' ? 2 : 0)) % properties.length]?.images[0] || ''}
                    alt="PG accommodation interior"
                    fill
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-6 space-y-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#526B5C]">
                    {role} journey · Step 0{activeStep + 1}
                  </span>
                  <h3 className="font-serif text-2xl text-[#292C29]">
                    {GUIDES[role][activeStep][0]}
                  </h3>
                  <p className="text-sm text-[#77766E] leading-relaxed">
                    {GUIDES[role][activeStep][1]}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Closing Editorial CTA Band */}
        <section className="bg-[#253D35] text-[#F5F1E8] py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-8 text-center space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C98260]">
              Start your search
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#F5F1E8]">
              A calmer way to settle into your next semester.
            </h2>
            <p className="text-sm sm:text-base text-[#E5DFD2]/85 max-w-lg mx-auto leading-relaxed">
              Create your profile in a couple of minutes, compare verified rooms near your campus, and connect directly with PG owners.
            </p>
            <div className="pt-2 flex flex-wrap justify-center gap-3">
              <Link
                href="/register"
                className="px-6 py-3 rounded-[10px] bg-[#F5F1E8] hover:bg-[#E5DFD2] text-[#292C29] text-sm font-medium"
              >
                Create an account
              </Link>
              <Link
                href="/login"
                className="px-6 py-3 rounded-[10px] border border-[#526B5C] hover:bg-[#192F28] text-[#F5F1E8] text-sm font-medium"
              >
                Sign in
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
