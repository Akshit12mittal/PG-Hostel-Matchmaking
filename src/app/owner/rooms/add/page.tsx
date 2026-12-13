'use client';

import PhotoPicker from '@/components/common/PhotoPicker';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import { GenderType, SharingType } from '@/types';
import { ArrowLeft, Check } from 'lucide-react';

export default function AddPropertyPage() {
  const router = useRouter();
  const { addProperty, currentAccount } = useApp();

  const [name, setName] = useState('');
  const [tagline, setTagline] = useState('');
  const [address, setAddress] = useState('');
  const [locality, setLocality] = useState('Sector 15');
  const [city] = useState('Chandigarh');
  const [genderType, setGenderType] = useState<GenderType>('boys');
  const [monthlyRent, setMonthlyRent] = useState(8500);
  const [securityDeposit, setSecurityDeposit] = useState(8500);
  const [selectedRoomTypes, setSelectedRoomTypes] = useState<SharingType[]>(['double', 'single']);
  const [totalBeds, setTotalBeds] = useState(16);
  const [availableBeds, setAvailableBeds] = useState(4);
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([
    'Wi-Fi',
    'Air conditioning',
    'Attached bathroom',
    'Power backup',
    'Housekeeping',
  ]);
  const [foodOptions, setFoodOptions] = useState<'vegetarian' | 'non-vegetarian' | 'both-allowed' | 'self-cooking'>('vegetarian');
  const [mealsIncluded, setMealsIncluded] = useState(true);
  const [description, setDescription] = useState('');
  const [ownerPhone, setOwnerPhone] = useState(currentAccount?.phone || '+91 98140 11223');
  const [quietHours, setQuietHours] = useState('10:00 PM - 7:00 AM');
  const [photos, setPhotos] = useState<string[]>([]);

  const amenityList = [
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

  const toggleRoomType = (type: SharingType) => {
    setSelectedRoomTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  const toggleAmenity = (amenity: string) => {
    setSelectedAmenities((prev) =>
      prev.includes(amenity) ? prev.filter((a) => a !== amenity) : [...prev, amenity]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    addProperty({
      name,
      tagline: tagline || 'Clean, verified student accommodation',
      address,
      locality,
      city,
      genderType,
      monthlyRent: Number(monthlyRent),
      securityDeposit: Number(securityDeposit),
      roomTypes: selectedRoomTypes.length > 0 ? selectedRoomTypes : ['double'],
      totalBeds: Number(totalBeds),
      availableBeds: Number(availableBeds),
      amenities: selectedAmenities,
      foodOptions,
      mealsIncluded,
      houseRules: [
        `Quiet hours: ${quietHours}`,
        'Main gate closes at 10:30 PM',
        'Visitor sign-in at reception',
      ],
      distanceLandmarks: [
        { landmark: 'Panjab University (PU)', distanceKm: 1.5 },
        { landmark: 'PEC Sector 12', distanceKm: 2.2 },
      ],
      images: [
        ...(photos.length
          ? photos
          : [
              'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1000&q=80',
              'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=1000&q=80',
            ]),
      ],
      ownerId: currentAccount?.id || 'owner-rajesh',
      ownerName: currentAccount?.name || 'Property Owner',
      ownerPhone,
      ownerRating: 4.8,
      verified: true,
      description:
        description ||
        `${name} offers furnished rooms with study desks and reliable internet in ${locality}, ${city}.`,
      availableFrom: '2026-11-01',
      quietHours,
    });

    router.push('/owner/rooms');
  };

  return (
    <div className="space-y-6 pb-16 max-w-4xl">
      <div className="flex items-center gap-3 border-b border-[#E5DFD2] pb-5">
        <Link
          href="/owner/rooms"
          className="p-2 rounded-[10px] bg-[#FAF7F0] border border-[#D4CCB9] text-[#292C29] hover:bg-[#E5DFD2]"
          aria-label="Back to properties"
        >
          <ArrowLeft className="w-4 h-4" />
        </Link>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#526B5C]">
            New listing
          </p>
          <h2 className="font-serif text-3xl text-[#292C29]">Add a PG property</h2>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6 text-xs">
        <section className="bg-[#FAF7F0] rounded-[12px] p-6 border border-[#E5DFD2] space-y-4">
          <h3 className="font-serif text-xl text-[#292C29] border-b border-[#E5DFD2] pb-2">
            1. Property details &amp; location
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[#292C29] mb-1 font-semibold">Property name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Royal Crown Student Residency"
                className="w-full p-2.5 rounded-[10px] border border-[#D4CCB9] bg-[#F5F1E8]"
              />
            </div>
            <div>
              <label className="block text-[#292C29] mb-1 font-semibold">Short tagline</label>
              <input
                type="text"
                value={tagline}
                onChange={(e) => setTagline(e.target.value)}
                placeholder="e.g. Quiet study residence with home-cooked meals"
                className="w-full p-2.5 rounded-[10px] border border-[#D4CCB9] bg-[#F5F1E8]"
              />
            </div>
            <div>
              <label className="block text-[#292C29] mb-1 font-semibold">Locality / Sector</label>
              <select
                value={locality}
                onChange={(e) => setLocality(e.target.value)}
                className="w-full p-2.5 rounded-[10px] border border-[#D4CCB9] bg-[#F5F1E8]"
              >
                <option value="Sector 15">Sector 15, Chandigarh</option>
                <option value="Sector 22">Sector 22, Chandigarh</option>
                <option value="Sector 11">Sector 11, Chandigarh</option>
                <option value="Sector 35">Sector 35, Chandigarh</option>
                <option value="Sector 8">Sector 8, Chandigarh</option>
                <option value="Mohali">Mohali (Phase 7 / Sec 70)</option>
                <option value="Kharar">Kharar (CU Area)</option>
              </select>
            </div>
            <div>
              <label className="block text-[#292C29] mb-1 font-semibold">Full street address</label>
              <input
                type="text"
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="e.g. House #1890, Sector 15-D"
                className="w-full p-2.5 rounded-[10px] border border-[#D4CCB9] bg-[#F5F1E8]"
              />
            </div>
            <div>
              <label className="block text-[#292C29] mb-1 font-semibold">Contact phone</label>
              <input
                type="tel"
                required
                value={ownerPhone}
                onChange={(e) => setOwnerPhone(e.target.value)}
                className="w-full p-2.5 rounded-[10px] border border-[#D4CCB9] bg-[#F5F1E8]"
              />
            </div>
            <div>
              <label className="block text-[#292C29] mb-1 font-semibold">Quiet hours</label>
              <input
                type="text"
                value={quietHours}
                onChange={(e) => setQuietHours(e.target.value)}
                className="w-full p-2.5 rounded-[10px] border border-[#D4CCB9] bg-[#F5F1E8]"
              />
            </div>
          </div>
        </section>

        <section className="bg-[#FAF7F0] rounded-[12px] p-6 border border-[#E5DFD2] space-y-4">
          <h3 className="font-serif text-xl text-[#292C29] border-b border-[#E5DFD2] pb-2">
            2. Rent, sharing &amp; capacity
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div>
              <label className="block text-[#292C29] mb-1 font-semibold">Monthly rent (₹)</label>
              <input
                type="number"
                required
                min={3000}
                max={25000}
                value={monthlyRent}
                onChange={(e) => setMonthlyRent(Number(e.target.value))}
                className="w-full p-2.5 rounded-[10px] border border-[#D4CCB9] bg-[#F5F1E8]"
              />
            </div>
            <div>
              <label className="block text-[#292C29] mb-1 font-semibold">Security deposit (₹)</label>
              <input
                type="number"
                required
                value={securityDeposit}
                onChange={(e) => setSecurityDeposit(Number(e.target.value))}
                className="w-full p-2.5 rounded-[10px] border border-[#D4CCB9] bg-[#F5F1E8]"
              />
            </div>
            <div>
              <label className="block text-[#292C29] mb-1 font-semibold">Total beds</label>
              <input
                type="number"
                required
                value={totalBeds}
                onChange={(e) => setTotalBeds(Number(e.target.value))}
                className="w-full p-2.5 rounded-[10px] border border-[#D4CCB9] bg-[#F5F1E8]"
              />
            </div>
            <div>
              <label className="block text-[#292C29] mb-1 font-semibold">Vacant beds</label>
              <input
                type="number"
                required
                value={availableBeds}
                onChange={(e) => setAvailableBeds(Number(e.target.value))}
                className="w-full p-2.5 rounded-[10px] border border-[#D4CCB9] bg-[#F5F1E8]"
              />
            </div>
          </div>

          <div>
            <span className="block text-[#292C29] mb-1.5 font-semibold">Room sharing options</span>
            <div className="flex flex-wrap gap-2">
              {(['single', 'double', 'triple', 'four'] as SharingType[]).map((rt) => {
                const active = selectedRoomTypes.includes(rt);
                return (
                  <button
                    key={rt}
                    type="button"
                    onClick={() => toggleRoomType(rt)}
                    className={`px-3.5 py-2 rounded-[8px] border capitalize font-medium ${
                      active
                        ? 'bg-[#253D35] text-[#F5F1E8] border-[#253D35]'
                        : 'bg-[#F5F1E8] text-[#292C29] border-[#D4CCB9]'
                    }`}
                  >
                    {rt} sharing
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
            <div>
              <label className="block text-[#292C29] mb-1 font-semibold">Residence policy</label>
              <select
                value={genderType}
                onChange={(e) => setGenderType(e.target.value as GenderType)}
                className="w-full p-2.5 rounded-[10px] border border-[#D4CCB9] bg-[#F5F1E8]"
              >
                <option value="boys">Boys PG only</option>
                <option value="girls">Girls PG only</option>
                <option value="co-ed">Co-ed living</option>
              </select>
            </div>
            <div>
              <label className="block text-[#292C29] mb-1 font-semibold">Food policy</label>
              <select
                value={foodOptions}
                onChange={(e) => {
                  const val = e.target.value as 'vegetarian' | 'non-vegetarian' | 'both-allowed' | 'self-cooking';
                  setFoodOptions(val);
                  setMealsIncluded(val === 'vegetarian');
                }}
                className="w-full p-2.5 rounded-[10px] border border-[#D4CCB9] bg-[#F5F1E8]"
              >
                <option value="vegetarian">Vegetarian meals included</option>
                <option value="both-allowed">Both veg &amp; non-veg allowed</option>
                <option value="self-cooking">Self-cooking kitchen</option>
              </select>
            </div>
          </div>
        </section>

        <section className="bg-[#FAF7F0] rounded-[12px] p-6 border border-[#E5DFD2] space-y-4">
          <h3 className="font-serif text-xl text-[#292C29] border-b border-[#E5DFD2] pb-2">
            3. Facilities included
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {amenityList.map((a) => {
              const active = selectedAmenities.includes(a);
              return (
                <button
                  type="button"
                  key={a}
                  onClick={() => toggleAmenity(a)}
                  className={`p-2.5 rounded-[10px] border text-left font-medium flex items-center justify-between ${
                    active
                      ? 'bg-[#E5DFD2]/70 border-[#253D35] text-[#292C29]'
                      : 'bg-[#F5F1E8] border-[#E5DFD2] text-[#77766E]'
                  }`}
                >
                  <span>{a}</span>
                  {active && <Check className="w-3.5 h-3.5 text-[#253D35]" />}
                </button>
              );
            })}
          </div>
        </section>

        <section className="bg-[#FAF7F0] rounded-[12px] p-6 border border-[#E5DFD2] space-y-4">
          <h3 className="font-serif text-xl text-[#292C29] border-b border-[#E5DFD2] pb-2">
            4. Description &amp; photos
          </h3>
          <div>
            <label className="block text-[#292C29] mb-1 font-semibold">Property overview</label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe proximity to campus, study environment, and meal quality…"
              className="w-full p-2.5 rounded-[10px] border border-[#D4CCB9] bg-[#F5F1E8]"
            />
          </div>
          <div>
            <label className="block text-[#292C29] mb-1.5 font-semibold">
              Room photos &amp; ownership proof
            </label>
            <PhotoPicker photos={photos} onChange={setPhotos} max={6} />
          </div>
        </section>

        <div className="flex justify-end gap-3">
          <Link
            href="/owner/rooms"
            className="px-5 py-2.5 rounded-[10px] border border-[#D4CCB9] bg-[#FAF7F0] text-[#292C29] font-medium"
          >
            Cancel
          </Link>
          <button
            type="submit"
            className="px-6 py-2.5 rounded-[10px] bg-[#253D35] hover:bg-[#192F28] text-[#F5F1E8] font-medium"
          >
            Publish property
          </button>
        </div>
      </form>
    </div>
  );
}
