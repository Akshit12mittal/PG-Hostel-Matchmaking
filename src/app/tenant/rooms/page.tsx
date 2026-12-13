'use client';

import React, { useState, useMemo, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import { calculateRoomMatch } from '@/lib/matchingEngine';
import PropertyCard from '@/components/tenant/PropertyCard';
import { formatINR } from '@/lib/utils';
import { GenderType, SharingType } from '@/types';
import { Search, SlidersHorizontal, RotateCcw, Heart, Check, X } from 'lucide-react';

type SortOption = 'recommended' | 'price-asc' | 'price-desc' | 'distance';

function RoomsDiscoveryContent() {
  const { properties, tenantProfile, savedPropertyIds } = useApp();
  const searchParams = useSearchParams();
  const initialFilter = searchParams.get('filter');

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLocality, setSelectedLocality] = useState<string>('all');
  const [maxBudget, setMaxBudget] = useState<number>(15000);
  const [selectedRoomType, setSelectedRoomType] = useState<'all' | SharingType>('all');
  const [selectedFood, setSelectedFood] = useState<string>('all');
  const [selectedGender, setSelectedGender] = useState<'all' | GenderType>('all');
  const [maxDistance, setMaxDistance] = useState<number>(15);
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<SortOption>('recommended');
  const [onlySaved, setOnlySaved] = useState<boolean>(initialFilter === 'saved');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const localities = [
    { label: 'All areas', value: 'all' },
    { label: 'Sector 15, Chandigarh', value: 'Sector 15' },
    { label: 'Sector 22, Chandigarh', value: 'Sector 22' },
    { label: 'Sector 11, Chandigarh', value: 'Sector 11' },
    { label: 'Sector 35, Chandigarh', value: 'Sector 35' },
    { label: 'Sector 8, Chandigarh', value: 'Sector 8' },
    { label: 'Sector 10, Chandigarh', value: 'Sector 10' },
    { label: 'Mohali', value: 'Mohali' },
    { label: 'Kharar (CU Area)', value: 'Kharar' },
  ];

  const amenityOptions = [
    'Wi-Fi',
    'Air conditioning',
    'Attached bathroom',
    'Power backup',
    'Housekeeping',
    'Washing machine',
    'CCTV',
    'Study area',
    'Gym',
    'Parking',
  ];

  const toggleAmenity = (amenity: string) => {
    setSelectedAmenities((prev) =>
      prev.includes(amenity) ? prev.filter((a) => a !== amenity) : [...prev, amenity]
    );
  };

  const resetFilters = () => {
    setSearchTerm('');
    setSelectedLocality('all');
    setMaxBudget(15000);
    setSelectedRoomType('all');
    setSelectedFood('all');
    setSelectedGender('all');
    setMaxDistance(15);
    setSelectedAmenities([]);
    setSortBy('recommended');
    setOnlySaved(false);
  };

  const filteredProperties = useMemo(() => {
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
      .filter(({ property, distanceKm }) => {
        if (onlySaved && !savedPropertyIds.includes(property.id)) return false;

        if (searchTerm) {
          const query = searchTerm.toLowerCase();
          const hit =
            property.name.toLowerCase().includes(query) ||
            property.locality.toLowerCase().includes(query) ||
            property.description.toLowerCase().includes(query) ||
            property.address.toLowerCase().includes(query);
          if (!hit) return false;
        }

        if (selectedLocality !== 'all' && property.locality !== selectedLocality) return false;
        if (property.monthlyRent > maxBudget) return false;
        if (selectedRoomType !== 'all' && !property.roomTypes.includes(selectedRoomType)) return false;
        if (selectedFood !== 'all' && property.foodOptions !== selectedFood) return false;
        if (selectedGender !== 'all' && property.genderType !== selectedGender) return false;
        if (distanceKm > maxDistance) return false;

        if (
          selectedAmenities.length > 0 &&
          !selectedAmenities.every((amenity) =>
            property.amenities.some((a) => a.toLowerCase() === amenity.toLowerCase())
          )
        ) {
          return false;
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'recommended') return b.match.totalScore - a.match.totalScore;
        if (sortBy === 'price-asc') return a.property.monthlyRent - b.property.monthlyRent;
        if (sortBy === 'price-desc') return b.property.monthlyRent - a.property.monthlyRent;
        if (sortBy === 'distance') return a.distanceKm - b.distanceKm;
        return 0;
      });
  }, [
    properties,
    tenantProfile,
    savedPropertyIds,
    onlySaved,
    searchTerm,
    selectedLocality,
    maxBudget,
    selectedRoomType,
    selectedFood,
    selectedGender,
    maxDistance,
    selectedAmenities,
    sortBy,
  ]);

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E5DFD2] pb-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#526B5C]">
            Student housing marketplace
          </p>
          <h2 className="font-serif text-3xl text-[#292C29] mt-1">
            Explore rooms near your campus
          </h2>
          <p className="text-sm text-[#77766E] mt-1">
            Verified PGs and hostels across Chandigarh, Mohali, and Kharar.
          </p>
        </div>

        <div className="flex items-center gap-2 w-full md:max-w-md">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#77766E] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search PG name, sector, or landmark…"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 rounded-[10px] border border-[#D4CCB9] text-sm bg-[#FAF7F0] focus:outline-none focus:border-[#253D35]"
            />
          </div>
          <button
            type="button"
            onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
            className="lg:hidden inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-[10px] border border-[#D4CCB9] bg-[#FAF7F0] text-xs font-medium text-[#292C29]"
          >
            <SlidersHorizontal className="w-4 h-4 text-[#526B5C]" />
            <span>Filters</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
        {/* Filters Panel */}
        <aside
          className={`${
            mobileFilterOpen ? 'block' : 'hidden'
          } lg:block lg:col-span-1 bg-[#FAF7F0] rounded-[12px] border border-[#E5DFD2] p-5 space-y-5 lg:sticky lg:top-20 lg:max-h-[calc(100vh-105px)] lg:overflow-y-auto`}
        >
          <div className="flex items-center justify-between border-b border-[#E5DFD2] pb-3">
            <span className="font-semibold text-sm text-[#292C29]">Filters</span>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={resetFilters}
                className="text-xs font-medium text-[#526B5C] hover:text-[#253D35] inline-flex items-center gap-1"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset</span>
              </button>
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                className="lg:hidden text-[#77766E] hover:text-[#292C29]"
                aria-label="Close filters"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setOnlySaved(!onlySaved)}
            className={`w-full flex items-center justify-between px-3 py-2.5 rounded-[10px] border text-xs font-medium ${
              onlySaved
                ? 'bg-[#F5E9E2] border-[#C98260] text-[#8E5236]'
                : 'bg-[#F5F1E8] border-[#E5DFD2] text-[#292C29] hover:border-[#D4CCB9]'
            }`}
          >
            <span className="flex items-center gap-1.5">
              <Heart className={`w-3.5 h-3.5 ${onlySaved ? 'fill-[#C98260] text-[#C98260]' : ''}`} />
              <span>Saved only</span>
            </span>
            <span className="text-[11px] font-semibold">{savedPropertyIds.length}</span>
          </button>

          <div>
            <label className="block text-xs font-semibold text-[#292C29] mb-1.5">Neighbourhood</label>
            <select
              value={selectedLocality}
              onChange={(e) => setSelectedLocality(e.target.value)}
              className="w-full px-3 py-2 rounded-[10px] border border-[#D4CCB9] text-xs bg-[#F5F1E8]"
            >
              {localities.map((loc) => (
                <option key={loc.value} value={loc.value}>
                  {loc.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="font-semibold text-[#292C29]">Max monthly rent</span>
              <span className="font-semibold text-[#253D35]">{formatINR(maxBudget)}</span>
            </div>
            <input
              type="range"
              min={5000}
              max={15000}
              step={500}
              value={maxBudget}
              onChange={(e) => setMaxBudget(Number(e.target.value))}
              className="w-full accent-[#253D35] cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-[#77766E] mt-1">
              <span>₹5,000</span>
              <span>₹15,000</span>
            </div>
          </div>

          <div>
            <span className="block text-xs font-semibold text-[#292C29] mb-1.5">Room sharing</span>
            <div className="grid grid-cols-2 gap-1.5 text-xs">
              {(
                [
                  { label: 'All', value: 'all' },
                  { label: 'Single', value: 'single' },
                  { label: 'Double', value: 'double' },
                  { label: 'Triple', value: 'triple' },
                ] as const
              ).map((rt) => (
                <button
                  type="button"
                  key={rt.value}
                  onClick={() => setSelectedRoomType(rt.value)}
                  className={`py-2 px-2 rounded-[8px] border text-center font-medium ${
                    selectedRoomType === rt.value
                      ? 'bg-[#253D35] text-[#F5F1E8] border-[#253D35]'
                      : 'bg-[#F5F1E8] border-[#E5DFD2] text-[#292C29] hover:border-[#D4CCB9]'
                  }`}
                >
                  {rt.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="block text-xs font-semibold text-[#292C29] mb-1.5">Residence type</span>
            <div className="grid grid-cols-2 gap-1.5 text-xs">
              {(
                [
                  { label: 'All', value: 'all' },
                  { label: 'Boys PG', value: 'boys' },
                  { label: 'Girls PG', value: 'girls' },
                  { label: 'Co-ed', value: 'co-ed' },
                ] as const
              ).map((g) => (
                <button
                  type="button"
                  key={g.value}
                  onClick={() => setSelectedGender(g.value)}
                  className={`py-2 px-2 rounded-[8px] border text-center font-medium ${
                    selectedGender === g.value
                      ? 'bg-[#253D35] text-[#F5F1E8] border-[#253D35]'
                      : 'bg-[#F5F1E8] border-[#E5DFD2] text-[#292C29] hover:border-[#D4CCB9]'
                  }`}
                >
                  {g.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#292C29] mb-1.5">Food policy</label>
            <select
              value={selectedFood}
              onChange={(e) => setSelectedFood(e.target.value)}
              className="w-full px-3 py-2 rounded-[10px] border border-[#D4CCB9] text-xs bg-[#F5F1E8]"
            >
              <option value="all">Any food policy</option>
              <option value="vegetarian">Vegetarian only</option>
              <option value="both-allowed">Veg &amp; non-veg allowed</option>
            </select>
          </div>

          <div>
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="font-semibold text-[#292C29]">Max distance</span>
              <span className="font-semibold text-[#253D35]">≤ {maxDistance} km</span>
            </div>
            <input
              type="range"
              min={1}
              max={15}
              step={1}
              value={maxDistance}
              onChange={(e) => setMaxDistance(Number(e.target.value))}
              className="w-full accent-[#253D35] cursor-pointer"
            />
          </div>

          <div>
            <span className="block text-xs font-semibold text-[#292C29] mb-1.5">Facilities</span>
            <div className="space-y-1">
              {amenityOptions.map((amenity) => {
                const checked = selectedAmenities.includes(amenity);
                return (
                  <button
                    type="button"
                    key={amenity}
                    onClick={() => toggleAmenity(amenity)}
                    className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-[8px] border text-xs text-left ${
                      checked
                        ? 'border-[#253D35] bg-[#E5DFD2]/70 text-[#292C29] font-medium'
                        : 'border-transparent text-[#77766E] hover:bg-[#F5F1E8]'
                    }`}
                  >
                    <span>{amenity}</span>
                    {checked && <Check className="w-3.5 h-3.5 text-[#253D35]" />}
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        {/* Results */}
        <div className="lg:col-span-3 space-y-5">
          <div className="bg-[#FAF7F0] px-4 py-3 rounded-[12px] border border-[#E5DFD2] flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-[#77766E]">
              Showing <strong className="text-[#292C29] font-semibold">{filteredProperties.length}</strong>{' '}
              {filteredProperties.length === 1 ? 'property' : 'properties'}
              {onlySaved ? ' in your saved list' : ''}
            </p>

            <div className="flex items-center gap-2">
              <label htmlFor="sort-rooms" className="text-xs text-[#77766E]">
                Sort:
              </label>
              <select
                id="sort-rooms"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="text-xs font-medium bg-[#F5F1E8] border border-[#D4CCB9] rounded-[10px] px-3 py-1.5 text-[#292C29]"
              >
                <option value="recommended">Best fit first</option>
                <option value="price-asc">Rent: Low to High</option>
                <option value="price-desc">Rent: High to Low</option>
                <option value="distance">Nearest to campus</option>
              </select>
            </div>
          </div>

          {filteredProperties.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredProperties.map(({ property }) => (
                <PropertyCard key={property.id} property={property} tenant={tenantProfile} />
              ))}
            </div>
          ) : (
            <div className="bg-[#FAF7F0] rounded-[12px] border border-[#E5DFD2] p-12 text-center space-y-3">
              <h3 className="font-serif text-2xl text-[#292C29]">No properties match those filters</h3>
              <p className="text-sm text-[#77766E] max-w-sm mx-auto">
                Try widening your rent budget, distance slider, or clearing some facility filters.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="px-4 py-2 rounded-[10px] bg-[#253D35] hover:bg-[#192F28] text-[#F5F1E8] text-xs font-medium"
              >
                Reset all filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function RoomsDiscoveryPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-sm text-[#77766E]">Loading rooms…</div>}>
      <RoomsDiscoveryContent />
    </Suspense>
  );
}
