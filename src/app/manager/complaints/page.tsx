'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import { useManagerProperty } from '@/components/ops/useManagerProperty';
import ComplaintBoard from '@/components/ops/ComplaintBoard';

export default function ManagerComplaints() {
  const { property, manager } = useManagerProperty();
  const { complaints } = useApp();
  if (!property) return null;
  const mine = complaints.filter((c) => c.propertyId === property.id);

  return (
    <div className="space-y-6 pb-16">
      <div className="border-b border-[#E5DFD2] pb-5">
        <h1 className="font-serif text-3xl text-[#292C29]">Complaints &amp; maintenance</h1>
        <p className="text-sm text-[#77766E] mt-1">
          Assign staff, update repair progress, and mark resolved once fixed.
        </p>
      </div>
      <ComplaintBoard list={mine} actor={manager?.name || 'Manager'} mode="manager" />
    </div>
  );
}
