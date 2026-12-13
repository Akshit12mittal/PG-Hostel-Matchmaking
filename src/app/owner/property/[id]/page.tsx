'use client';

import React from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import { BedDouble, Users, ArrowLeft, MapPin } from 'lucide-react';
import { formatINR } from '@/lib/utils';

export default function OwnerPropertyWorkspace() {
  const params = useParams<{ id: string }>();
  const { currentAccount, properties, rooms, residents, complaints, enquiries } = useApp();
  const property = properties.find((p) => p.id === params.id && p.ownerId === currentAccount?.id);

  if (!property) {
    return (
      <div className="rounded-[12px] border border-[#A64B3A]/40 bg-[#FAF7F0] p-8 text-[#292C29] space-y-3">
        <h1 className="font-serif text-2xl">Property unavailable</h1>
        <p className="text-sm text-[#77766E]">
          This property does not belong to the signed-in owner, or it no longer exists.
        </p>
        <Link className="inline-block text-sm font-medium text-[#253D35] underline" href="/owner/rooms">
          Back to My Properties
        </Link>
      </div>
    );
  }

  const propertyRooms = rooms.filter((r) => r.propertyId === property.id);
  const propertyResidents = residents.filter((r) => r.propertyId === property.id);
  const beds = propertyRooms.flatMap((r) => r.beds);
  const occupied = beds.filter((b) => b.status !== 'vacant').length;

  return (
    <div className="space-y-6 pb-16 text-[#292C29]">
      <Link href="/owner/rooms" className="inline-flex items-center gap-2 text-xs font-medium text-[#526B5C] hover:text-[#253D35]">
        <ArrowLeft className="h-4 w-4" />
        <span>Back to my properties</span>
      </Link>

      <header className="rounded-[12px] bg-[#253D35] p-6 sm:p-8 text-[#F5F1E8]">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C98260]">Property workspace</p>
        <h1 className="mt-1 font-serif text-3xl text-[#F5F1E8]">{property.name}</h1>
        <p className="mt-2 flex items-center gap-2 text-sm text-[#E5DFD2]/85">
          <MapPin className="h-4 w-4 shrink-0" />
          <span>{property.address}, {property.locality}, {property.city}</span>
        </p>
        <div className="mt-5 flex flex-wrap gap-2.5 text-xs">
          {[
            `${propertyRooms.length} rooms`,
            `${beds.length} beds`,
            `${occupied} occupied`,
            `${beds.length - occupied} vacant`,
            `${propertyResidents.length} residents`,
          ].map((stat) => (
            <span key={stat} className="rounded-[8px] bg-[#192F28] px-3 py-1.5 text-[#E5DFD2]">
              {stat}
            </span>
          ))}
        </div>
      </header>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-[12px] border border-[#E5DFD2] bg-[#FAF7F0] p-4">
          <p className="text-xs text-[#77766E]">Monthly rent</p>
          <p className="mt-1 font-serif text-2xl text-[#292C29]">{formatINR(property.monthlyRent)}</p>
        </div>
        <div className="rounded-[12px] border border-[#E5DFD2] bg-[#FAF7F0] p-4">
          <p className="text-xs text-[#77766E]">Enquiries</p>
          <p className="mt-1 font-serif text-2xl text-[#292C29]">
            {enquiries.filter((e) => e.propertyId === property.id).length}
          </p>
        </div>
        <div className="rounded-[12px] border border-[#E5DFD2] bg-[#FAF7F0] p-4">
          <p className="text-xs text-[#77766E]">Open complaints</p>
          <p className="mt-1 font-serif text-2xl text-[#292C29]">
            {complaints.filter((c) => c.propertyId === property.id && !['resolved', 'confirmed'].includes(c.status)).length}
          </p>
        </div>
      </div>

      <section className="space-y-4">
        <h2 className="font-serif text-2xl text-[#292C29]">Rooms &amp; bed occupancy</h2>
        {propertyRooms.map((room) => (
          <article key={room.id} className="rounded-[12px] border border-[#E5DFD2] bg-[#FAF7F0] p-5">
            <h3 className="flex items-center gap-2 font-semibold text-sm text-[#292C29]">
              <BedDouble className="h-4 w-4 text-[#526B5C]" />
              <span>Room {room.roomNo}</span>
              <span className="text-xs font-normal text-[#77766E]">({room.beds.length} beds)</span>
            </h3>
            <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {room.beds.map((bed) => {
                const resident = propertyResidents.find((r) => r.id === bed.residentId);
                return (
                  <div key={bed.label} className="rounded-[10px] border border-[#E5DFD2] bg-[#F5F1E8] p-3.5 text-sm">
                    <div className="flex items-center justify-between">
                      <strong className="text-xs font-semibold">Bed {bed.label}</strong>
                      <span
                        className={`text-xs capitalize font-medium ${
                          bed.status === 'vacant' ? 'text-[#253D35]' : 'text-[#C98260]'
                        }`}
                      >
                        {bed.status}
                      </span>
                    </div>
                    {resident ? (
                      <div className="mt-2 text-xs text-[#292C29]">
                        <p className="flex items-center gap-1.5 font-medium">
                          <Users className="h-3.5 w-3.5 text-[#526B5C]" />
                          <span>{resident.name}</span>
                        </p>
                        <p className="mt-1 text-[#77766E]">
                          {resident.occupation} · {formatINR(resident.rent)}/mo
                        </p>
                      </div>
                    ) : (
                      <p className="mt-2 text-xs text-[#77766E]">Available for allocation</p>
                    )}
                  </div>
                );
              })}
            </div>
          </article>
        ))}
        {!propertyRooms.length && (
          <p className="rounded-[12px] border border-[#E5DFD2] bg-[#FAF7F0] p-5 text-sm text-[#77766E]">
            No rooms have been created for this property yet.
          </p>
        )}
      </section>
    </div>
  );
}
