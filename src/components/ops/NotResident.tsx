import React from 'react';
import Link from 'next/link';

export default function NotResident() {
  return (
    <div className="bg-[#FAF7F0] border border-[#E5DFD2] rounded-[12px] p-8 text-center space-y-3 max-w-xl">
      <h2 className="font-serif text-2xl text-[#292C29]">You are not checked into a PG yet</h2>
      <p className="text-sm text-[#77766E]">
        Resident tools unlock once a PG manager allocates a bed to your account. Explore available rooms near your campus to get started.
      </p>
      <Link
        href="/tenant/rooms"
        className="inline-block px-5 py-2.5 rounded-[10px] bg-[#253D35] hover:bg-[#192F28] text-[#F5F1E8] text-xs font-medium"
      >
        Explore rooms
      </Link>
    </div>
  );
}
