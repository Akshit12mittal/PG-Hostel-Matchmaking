'use client';

import React from 'react';
import { useManagerProperty } from '@/components/ops/useManagerProperty';
import AllocationPanel from '@/components/ops/AllocationPanel';

export default function ManagerAllocation() {
  const { property } = useManagerProperty();
  if (!property) return null;

  return (
    <div className="space-y-6 pb-16">
      <div className="border-b border-[#E5DFD2] pb-5">
        <h1 className="font-serif text-3xl text-[#292C29]">Roommate allocation</h1>
        <p className="text-sm text-[#77766E] mt-1">
          Open any vacant bed to see prospective residents ranked by sleep, cleanliness, food, and study noise compatibility with the current roommate.
        </p>
      </div>
      <AllocationPanel propertyId={property.id} />
    </div>
  );
}
