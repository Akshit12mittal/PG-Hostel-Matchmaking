import { Property, TenantProfile, RoommateProfile, RoomScoreBreakdown, RoommateScoreBreakdown } from '@/types';

/**
 * Calculates transparent Room Compatibility Score (0 - 100)
 * Weighted criteria:
 * 1. Budget: 30%
 * 2. Location: 25%
 * 3. Room Type: 15%
 * 4. Amenities: 15%
 * 5. Lifestyle: 10%
 * 6. Availability: 5%
 */
export function calculateRoomMatch(property: Property, tenant: TenantProfile): RoomScoreBreakdown {
  const pros: string[] = [];
  const concerns: string[] = [];

  // 1. BUDGET COMPATIBILITY (30 points)
  let budgetScore = 0;
  const rent = property.monthlyRent;
  const maxB = tenant.budgetMax || 10000;
  const minB = tenant.budgetMin || 4000;

  if (rent >= minB && rent <= maxB) {
    budgetScore = 30;
    pros.push(`Fits within your monthly budget at ₹${rent.toLocaleString('en-IN')}`);
  } else if (rent < minB) {
    budgetScore = 28;
    pros.push(`₹${(minB - rent).toLocaleString('en-IN')} below your minimum budget range`);
  } else if (rent <= maxB * 1.1) {
    budgetScore = 22;
    concerns.push(`Slightly above your preferred budget (by ₹${(rent - maxB).toLocaleString('en-IN')}/mo)`);
  } else if (rent <= maxB * 1.25) {
    budgetScore = 14;
    concerns.push(`Exceeds your budget limit by ₹${(rent - maxB).toLocaleString('en-IN')}/mo`);
  } else {
    budgetScore = 5;
    concerns.push(`Well above your ₹${maxB.toLocaleString('en-IN')} monthly budget`);
  }

  // 2. LOCATION & DISTANCE COMPATIBILITY (25 points)
  let locationScore = 0;
  const matchedLandmark =
    property.distanceLandmarks.find(
      (l) =>
        l.landmark.toLowerCase().includes(tenant.collegeOrWorkplace.toLowerCase()) ||
        tenant.collegeOrWorkplace.toLowerCase().includes(l.landmark.toLowerCase())
    ) ||
    property.distanceLandmarks[0] || { landmark: 'Campus Hub', distanceKm: 2.5 };

  const distance = matchedLandmark.distanceKm;
  const maxDist = tenant.maxDistanceKm || 5;

  if (distance <= 1.2) {
    locationScore = 25;
    pros.push(`Within walking distance (${distance} km) of ${matchedLandmark.landmark}`);
  } else if (distance <= maxDist) {
    const fraction = (maxDist - distance) / maxDist;
    locationScore = Math.round(18 + fraction * 6);
    pros.push(`${distance} km from ${matchedLandmark.landmark} (within your ${maxDist} km radius)`);
  } else if (distance <= maxDist * 1.5) {
    locationScore = 12;
    concerns.push(`${distance} km away — slightly farther than your ${maxDist} km preference`);
  } else {
    locationScore = 6;
    concerns.push(`${distance} km from ${matchedLandmark.landmark} (commute needed)`);
  }

  if (tenant.preferredLocation && property.locality.toLowerCase().includes(tenant.preferredLocation.toLowerCase())) {
    locationScore = Math.min(25, locationScore + 2);
    pros.push(`Located in your preferred neighbourhood: ${property.locality}`);
  }

  // 3. ROOM TYPE COMPATIBILITY (15 points)
  let roomTypeScore = 0;
  if (tenant.sharingPreference === 'any') {
    roomTypeScore = 15;
    pros.push(`Offers ${property.roomTypes.map((r) => `${r} sharing`).join(', ')} rooms`);
  } else if (property.roomTypes.includes(tenant.sharingPreference)) {
    roomTypeScore = 15;
    pros.push(`Has your preferred ${tenant.sharingPreference}-sharing option`);
  } else {
    roomTypeScore = 7;
    concerns.push(`Offers ${property.roomTypes.join('/')} sharing instead of ${tenant.sharingPreference}`);
  }

  // 4. AMENITIES COMPATIBILITY (15 points)
  let amenitiesScore = 0;
  const essential = tenant.essentialAmenities || [];
  if (essential.length === 0) {
    amenitiesScore = 15;
  } else {
    const matchedAmenities = essential.filter((a) =>
      property.amenities.some((pa) => pa.toLowerCase() === a.toLowerCase())
    );
    const ratio = matchedAmenities.length / essential.length;
    amenitiesScore = Math.round(ratio * 15);

    if (matchedAmenities.length === essential.length) {
      pros.push(`Includes all ${essential.length} facilities on your checklist`);
    } else {
      const missing = essential.filter((a) => !matchedAmenities.includes(a));
      if (missing.length > 0) {
        concerns.push(`Does not include: ${missing.slice(0, 2).join(', ')}`);
      }
    }
  }

  // 5. LIFESTYLE & ENVIRONMENT COMPATIBILITY (10 points)
  let lifestyleScore = 0;
  if (tenant.foodPreference === 'vegetarian') {
    if (property.foodOptions === 'vegetarian') {
      lifestyleScore += 4;
      pros.push('Vegetarian-only kitchen aligns with your diet');
    } else if (property.foodOptions === 'both-allowed') {
      lifestyleScore += 3;
    } else {
      lifestyleScore += 1;
      concerns.push('Shared kitchen allows non-vegetarian cooking');
    }
  } else {
    lifestyleScore += 4;
  }

  if (tenant.noiseTolerance === 'quiet') {
    if (property.quietHours) {
      lifestyleScore += 3;
      pros.push(`Quiet study hours observed (${property.quietHours})`);
    } else {
      lifestyleScore += 2;
    }
  } else {
    lifestyleScore += 3;
  }

  if (tenant.gender === 'female' && property.genderType === 'girls') {
    lifestyleScore += 3;
    pros.push('Dedicated women-only residence with gated entry');
  } else if (tenant.gender === 'male' && property.genderType === 'boys') {
    lifestyleScore += 3;
  } else if (property.genderType === 'co-ed') {
    lifestyleScore += 3;
  } else {
    lifestyleScore += 1;
  }

  // 6. AVAILABILITY & TIMING (5 points)
  let availabilityScore = 0;
  if (property.availableBeds > 0) {
    availabilityScore += 3;
    pros.push(`${property.availableBeds} ${property.availableBeds === 1 ? 'bed' : 'beds'} currently open`);
  } else {
    concerns.push('Currently full — waitlist only');
  }

  if (tenant.preferredMoveInDate && property.availableFrom) {
    if (new Date(property.availableFrom) <= new Date(tenant.preferredMoveInDate)) {
      availabilityScore += 2;
      pros.push('Ready in time for your move-in date');
    } else {
      availabilityScore += 1;
      concerns.push(`Available from ${property.availableFrom}, slightly after your target date`);
    }
  } else {
    availabilityScore += 2;
  }

  const totalScore = Math.min(
    100,
    budgetScore + locationScore + roomTypeScore + amenitiesScore + lifestyleScore + availabilityScore
  );

  return {
    budgetScore,
    locationScore,
    roomTypeScore,
    amenitiesScore,
    lifestyleScore,
    availabilityScore,
    totalScore,
    pros: pros.slice(0, 4),
    concerns: concerns.slice(0, 3),
  };
}

/**
 * Calculates Roommate Compatibility Score (0 - 100)
 * Weighted criteria:
 * 1. Sleep Schedule: 20%
 * 2. Cleanliness: 20%
 * 3. Food Preference: 15%
 * 4. Noise Tolerance: 15%
 * 5. Social Lifestyle: 15%
 * 6. Budget Compatibility: 10%
 * 7. Smoking: 5%
 */
export function calculateRoommateMatch(
  roommate: RoommateProfile,
  tenant: TenantProfile
): RoommateScoreBreakdown {
  const pros: string[] = [];
  const concerns: string[] = [];

  // 1. SLEEP SCHEDULE (20 pts)
  let sleepScore = 0;
  if (roommate.sleepSchedule === tenant.sleepSchedule) {
    sleepScore = 20;
    pros.push('Both have similar sleeping schedules');
  } else if (roommate.sleepSchedule === 'flexible' || tenant.sleepSchedule === 'flexible') {
    sleepScore = 15;
    pros.push('Flexible sleep habits reduce late-night disturbance');
  } else {
    sleepScore = 6;
    concerns.push(`Different sleep schedules (${tenant.sleepSchedule.replace('-', ' ')} vs ${roommate.sleepSchedule.replace('-', ' ')})`);
  }

  // 2. CLEANLINESS (20 pts)
  let cleanlinessScore = 0;
  if (roommate.cleanliness === tenant.cleanliness) {
    cleanlinessScore = 20;
    pros.push(
      tenant.cleanliness === 'very-particular'
        ? 'Both prefer a clean, tidy living space'
        : 'Both share similar expectations on tidiness'
    );
  } else if (
    (roommate.cleanliness === 'moderately-particular' && tenant.cleanliness === 'very-particular') ||
    (tenant.cleanliness === 'moderately-particular' && roommate.cleanliness === 'very-particular')
  ) {
    cleanlinessScore = 15;
    pros.push('Compatible habits around keeping shared spaces neat');
  } else {
    cleanlinessScore = 8;
    concerns.push('Different habits around keeping shared spaces tidy');
  }

  // 3. FOOD PREFERENCE (15 pts)
  let foodScore = 0;
  if (roommate.foodPreference === tenant.foodPreference) {
    foodScore = 15;
    pros.push(`Both follow a ${tenant.foodPreference} diet`);
  } else if (
    tenant.foodPreference === 'no-preference' ||
    roommate.foodPreference === 'no-preference'
  ) {
    foodScore = 13;
    pros.push('Easy-going about shared kitchen and meal habits');
  } else {
    foodScore = 7;
    concerns.push(`Different food preferences (${tenant.foodPreference} vs ${roommate.foodPreference})`);
  }

  // 4. NOISE TOLERANCE (15 pts)
  let noiseScore = 0;
  if (roommate.noiseTolerance === tenant.noiseTolerance) {
    noiseScore = 15;
    pros.push(
      tenant.noiseTolerance === 'quiet'
        ? 'Both prefer a quiet study environment'
        : `Both enjoy a ${tenant.noiseTolerance} room atmosphere`
    );
  } else if (
    (roommate.noiseTolerance === 'moderate' && tenant.noiseTolerance === 'quiet') ||
    (tenant.noiseTolerance === 'moderate' && roommate.noiseTolerance === 'quiet')
  ) {
    noiseScore = 12;
    pros.push('Compatible daytime and study noise levels');
  } else {
    noiseScore = 5;
    concerns.push('Different preferences for room noise and music');
  }

  // 5. SOCIAL HABIT (15 pts)
  let socialScore = 0;
  if (roommate.socialHabit === tenant.socialHabit) {
    socialScore = 15;
    pros.push(`Similar social rhythm (${tenant.socialHabit})`);
  } else if (roommate.socialHabit === 'balanced' || tenant.socialHabit === 'balanced') {
    socialScore = 12;
    pros.push('Balanced mix of personal space and friendly conversation');
  } else {
    socialScore = 7;
    concerns.push(`Different social styles (${tenant.socialHabit} vs ${roommate.socialHabit})`);
  }

  // 6. BUDGET SIMILARITY (10 pts)
  let budgetScore = 0;
  const tenantMid = (tenant.budgetMin + tenant.budgetMax) / 2;
  const diff = Math.abs(roommate.budgetMonthly - tenantMid);
  if (diff <= 1500) {
    budgetScore = 10;
    pros.push('Both have similar budget expectations');
  } else if (diff <= 3500) {
    budgetScore = 7;
  } else {
    budgetScore = 4;
    concerns.push(`Monthly budget differs by ₹${diff.toLocaleString('en-IN')}`);
  }

  // 7. SMOKING PREFERENCE (5 pts)
  let smokingScore = 0;
  if (roommate.smokingPreference === tenant.smokingPreference) {
    smokingScore = 5;
    if (tenant.smokingPreference === 'non-smoking') {
      pros.push('Both prefer a smoke-free room');
    }
  } else {
    smokingScore = 2;
    concerns.push('Different smoking preferences');
  }

  const totalScore = Math.min(
    100,
    sleepScore + cleanlinessScore + foodScore + noiseScore + socialScore + budgetScore + smokingScore
  );

  return {
    sleepScore,
    cleanlinessScore,
    foodScore,
    noiseScore,
    socialScore,
    budgetScore,
    smokingScore,
    totalScore,
    pros: pros.slice(0, 4),
    concerns: concerns.slice(0, 3),
  };
}
