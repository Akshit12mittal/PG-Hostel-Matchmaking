'use client';

import React, { useState, useMemo } from 'react';
import { useApp } from '@/context/AppContext';
import { calculateRoommateMatch } from '@/lib/matchingEngine';
import RoommateCard from '@/components/tenant/RoommateCard';
import { Users, Search, Heart, RotateCcw } from 'lucide-react';

type RoommateSort = 'match' | 'budget-asc' | 'budget-desc';

export default function RoommateMatchingPage() {
  const { roommates, tenantProfile, shortlistRoommateIds } = useApp();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSleep, setSelectedSleep] = useState<string>('all');
  const [selectedFood, setSelectedFood] = useState<string>('all');
  const [selectedCleanliness, setSelectedCleanliness] = useState<string>('all');
  const [selectedNoise, setSelectedNoise] = useState<string>('all');
  const [onlyShortlisted, setOnlyShortlisted] = useState(false);
  const [sortBy, setSortBy] = useState<RoommateSort>('match');

  const resetFilters = () => {
    setSearchTerm('');
    setSelectedSleep('all');
    setSelectedFood('all');
    setSelectedCleanliness('all');
    setSelectedNoise('all');
    setOnlyShortlisted(false);
    setSortBy('match');
  };

  const filteredRoommates = useMemo(() => {
    return roommates
      .map((rm) => ({
        roommate: rm,
        match: calculateRoommateMatch(rm, tenantProfile),
      }))
      .filter(({ roommate }) => {
        if (onlyShortlisted && !shortlistRoommateIds.includes(roommate.id)) return false;

        if (searchTerm) {
          const q = searchTerm.toLowerCase();
          const hit =
            roommate.name.toLowerCase().includes(q) ||
            roommate.collegeOrWorkplace.toLowerCase().includes(q) ||
            roommate.occupation.toLowerCase().includes(q) ||
            roommate.location.toLowerCase().includes(q);
          if (!hit) return false;
        }

        if (selectedSleep !== 'all' && roommate.sleepSchedule !== selectedSleep) return false;
        if (selectedFood !== 'all' && roommate.foodPreference !== selectedFood) return false;
        if (selectedCleanliness !== 'all' && roommate.cleanliness !== selectedCleanliness) return false;
        if (selectedNoise !== 'all' && roommate.noiseTolerance !== selectedNoise) return false;

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'match') return b.match.totalScore - a.match.totalScore;
        if (sortBy === 'budget-asc') return a.roommate.budgetMonthly - b.roommate.budgetMonthly;
        if (sortBy === 'budget-desc') return b.roommate.budgetMonthly - a.roommate.budgetMonthly;
        return 0;
      });
  }, [
    roommates,
    tenantProfile,
    shortlistRoommateIds,
    onlyShortlisted,
    searchTerm,
    selectedSleep,
    selectedFood,
    selectedCleanliness,
    selectedNoise,
    sortBy,
  ]);

  return (
    <div className="space-y-6 pb-12">
      <section className="bg-[#253D35] text-[#F5F1E8] rounded-[12px] p-6 sm:p-8">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C98260]">
            Roommate compatibility
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#F5F1E8]">
            Find your kind of roommate
          </h2>
          <p className="text-sm text-[#E5DFD2]/85 leading-relaxed">
            Meet students and young professionals with similar sleeping hours, tidiness standards, food habits, and study noise preferences.
          </p>
        </div>
      </section>

      <div className="bg-[#FAF7F0] p-4 sm:p-5 rounded-[12px] border border-[#E5DFD2] space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#77766E] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by name, college, course, or sector…"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 rounded-[10px] border border-[#D4CCB9] bg-[#F5F1E8] text-sm focus:outline-none focus:border-[#253D35]"
            />
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <button
              type="button"
              onClick={() => setOnlyShortlisted(!onlyShortlisted)}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-[10px] border text-xs font-medium ${
                onlyShortlisted
                  ? 'bg-[#F5E9E2] border-[#C98260] text-[#8E5236]'
                  : 'bg-[#F5F1E8] border-[#D4CCB9] text-[#292C29] hover:bg-[#E5DFD2]'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${onlyShortlisted ? 'fill-[#C98260] text-[#C98260]' : ''}`} />
              <span>Shortlisted ({shortlistRoommateIds.length})</span>
            </button>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as RoommateSort)}
              className="text-xs font-medium bg-[#F5F1E8] border border-[#D4CCB9] rounded-[10px] px-3 py-2 text-[#292C29]"
            >
              <option value="match">Sort: Best fit</option>
              <option value="budget-asc">Budget: Low to High</option>
              <option value="budget-desc">Budget: High to Low</option>
            </select>

            <button
              type="button"
              onClick={resetFilters}
              className="p-2 rounded-[10px] border border-[#E5DFD2] text-[#77766E] hover:text-[#292C29] hover:bg-[#E5DFD2]"
              title="Reset filters"
              aria-label="Reset filters"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 border-t border-[#E5DFD2] text-xs">
          <div>
            <label className="block text-[11px] font-medium text-[#77766E] mb-1">Sleep routine</label>
            <select
              value={selectedSleep}
              onChange={(e) => setSelectedSleep(e.target.value)}
              className="w-full p-2 rounded-[8px] border border-[#D4CCB9] bg-[#F5F1E8] text-[#292C29]"
            >
              <option value="all">Any sleep schedule</option>
              <option value="early-sleeper">Early sleeper</option>
              <option value="night-owl">Night owl</option>
              <option value="flexible">Flexible</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-medium text-[#77766E] mb-1">Food habits</label>
            <select
              value={selectedFood}
              onChange={(e) => setSelectedFood(e.target.value)}
              className="w-full p-2 rounded-[8px] border border-[#D4CCB9] bg-[#F5F1E8] text-[#292C29]"
            >
              <option value="all">Any diet</option>
              <option value="vegetarian">Vegetarian</option>
              <option value="non-vegetarian">Non-vegetarian</option>
              <option value="vegan">Vegan</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-medium text-[#77766E] mb-1">Cleanliness</label>
            <select
              value={selectedCleanliness}
              onChange={(e) => setSelectedCleanliness(e.target.value)}
              className="w-full p-2 rounded-[8px] border border-[#D4CCB9] bg-[#F5F1E8] text-[#292C29]"
            >
              <option value="all">Any tidiness level</option>
              <option value="very-particular">Very tidy</option>
              <option value="moderately-particular">Moderately tidy</option>
              <option value="flexible">Flexible</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-medium text-[#77766E] mb-1">Study noise</label>
            <select
              value={selectedNoise}
              onChange={(e) => setSelectedNoise(e.target.value)}
              className="w-full p-2 rounded-[8px] border border-[#D4CCB9] bg-[#F5F1E8] text-[#292C29]"
            >
              <option value="all">Any noise level</option>
              <option value="quiet">Quiet study environment</option>
              <option value="moderate">Moderate noise</option>
              <option value="social">Social / lively</option>
            </select>
          </div>
        </div>
      </div>

      {filteredRoommates.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRoommates.map(({ roommate }) => (
            <RoommateCard key={roommate.id} roommate={roommate} />
          ))}
        </div>
      ) : (
        <div className="bg-[#FAF7F0] rounded-[12px] border border-[#E5DFD2] p-12 text-center space-y-3">
          <Users className="w-7 h-7 text-[#526B5C] mx-auto" />
          <h3 className="font-serif text-2xl text-[#292C29]">No roommates match those filters</h3>
          <p className="text-sm text-[#77766E] max-w-sm mx-auto">
            Try clearing one or more habit filters to see more people.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="px-4 py-2 rounded-[10px] bg-[#253D35] hover:bg-[#192F28] text-[#F5F1E8] text-xs font-medium"
          >
            Reset filters
          </button>
        </div>
      )}
    </div>
  );
}
