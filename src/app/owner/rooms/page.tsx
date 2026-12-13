'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useApp } from '@/context/AppContext';
import { Property } from '@/types';
import { formatINR } from '@/lib/utils';
import { Bed, Plus, Trash2, Edit3, MapPin, ExternalLink, X, Save } from 'lucide-react';

export default function OwnerRoomsPage() {
  const { properties, updateProperty, deleteProperty, currentAccount, activePropertyId } = useApp();
  const [editingProp, setEditingProp] = useState<Property | null>(null);

  const ownerProperties = properties.filter(
    (p) => p.ownerId === currentAccount?.id && (activePropertyId === 'all' || p.id === activePropertyId)
  );

  const handleQuickBedChange = (property: Property, delta: number) => {
    const newAvailable = Math.max(0, Math.min(property.totalBeds, property.availableBeds + delta));
    updateProperty(property.id, { availableBeds: newAvailable });
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProp) return;
    updateProperty(editingProp.id, {
      name: editingProp.name,
      monthlyRent: Number(editingProp.monthlyRent),
      securityDeposit: Number(editingProp.securityDeposit),
      totalBeds: Number(editingProp.totalBeds),
      availableBeds: Number(editingProp.availableBeds),
      address: editingProp.address,
      description: editingProp.description,
    });
    setEditingProp(null);
  };

  return (
    <div className="space-y-6 pb-16">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E5DFD2] pb-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#526B5C]">
            Property portfolio · {ownerProperties.length} listings
          </p>
          <h2 className="font-serif text-3xl text-[#292C29] mt-1">My properties</h2>
          <p className="text-sm text-[#77766E] mt-1">
            Rent and open-bed updates appear immediately for students browsing PGs.
          </p>
        </div>

        <Link
          href="/owner/rooms/add"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[10px] bg-[#253D35] hover:bg-[#192F28] text-[#F5F1E8] font-medium text-xs self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add new property</span>
        </Link>
      </div>

      {ownerProperties.length === 0 ? (
        <div className="bg-[#FAF7F0] rounded-[12px] border border-[#E5DFD2] p-12 text-center space-y-3">
          <h3 className="font-serif text-2xl text-[#292C29]">No properties listed yet</h3>
          <p className="text-sm text-[#77766E]">Add your first PG accommodation to receive student enquiries.</p>
          <Link
            href="/owner/rooms/add"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[10px] bg-[#253D35] text-[#F5F1E8] text-xs font-medium"
          >
            <Plus className="w-4 h-4" />
            <span>List a property</span>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {ownerProperties.map((property) => {
            const occupied = property.totalBeds - property.availableBeds;
            const occPct = property.totalBeds > 0 ? Math.round((occupied / property.totalBeds) * 100) : 0;

            return (
              <div
                key={property.id}
                className="bg-[#FAF7F0] rounded-[12px] border border-[#E5DFD2] overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-52 w-full bg-[#E5DFD2]">
                    <Image
                      src={
                        property.images[0] ||
                        'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80'
                      }
                      alt={property.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                    />
                    <div className="absolute top-3 left-3 flex items-center gap-2">
                      <span className="px-2.5 py-1 rounded-[8px] bg-[#192F28]/90 text-[#F5F1E8] text-xs font-medium capitalize">
                        {property.genderType === 'boys' ? 'Boys PG' : property.genderType === 'girls' ? 'Girls PG' : 'Co-ed'}
                      </span>
                      {property.verified && (
                        <span className="px-2.5 py-1 rounded-[8px] bg-[#FAF7F0]/95 text-[#253D35] text-xs font-medium">
                          Verified
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="p-5 space-y-4">
                    <div className="flex items-baseline justify-between gap-2">
                      <div>
                        <h3 className="font-semibold text-lg text-[#292C29]">{property.name}</h3>
                        <p className="text-xs text-[#77766E] flex items-center gap-1 mt-0.5">
                          <MapPin className="w-3.5 h-3.5 text-[#526B5C]" />
                          <span>{property.address}</span>
                        </p>
                      </div>
                      <strong className="text-base font-semibold text-[#253D35] shrink-0">
                        {formatINR(property.monthlyRent)}/mo
                      </strong>
                    </div>

                    <div className="p-3.5 rounded-[10px] bg-[#F5F1E8] border border-[#E5DFD2] space-y-2 text-xs">
                      <div className="flex items-center justify-between font-medium">
                        <span className="text-[#77766E] flex items-center gap-1.5">
                          <Bed className="w-4 h-4 text-[#526B5C]" />
                          Occupancy
                        </span>
                        <span className="text-[#292C29] font-semibold">
                          {property.availableBeds} vacant / {property.totalBeds} total ({occPct}%)
                        </span>
                      </div>
                      <div className="w-full bg-[#E5DFD2] h-1.5 rounded-full overflow-hidden">
                        <div className="bg-[#253D35] h-full rounded-full" style={{ width: `${occPct}%` }} />
                      </div>
                      <div className="flex items-center justify-between pt-1 text-[11px] text-[#77766E]">
                        <span>Quick vacancy adjustment</span>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => handleQuickBedChange(property, -1)}
                            disabled={property.availableBeds <= 0}
                            className="px-2.5 py-1 rounded-[6px] border border-[#D4CCB9] bg-[#FAF7F0] hover:bg-[#E5DFD2] text-[#292C29] font-medium disabled:opacity-40"
                          >
                            -1 vacant
                          </button>
                          <button
                            type="button"
                            onClick={() => handleQuickBedChange(property, 1)}
                            disabled={property.availableBeds >= property.totalBeds}
                            className="px-2.5 py-1 rounded-[6px] border border-[#D4CCB9] bg-[#FAF7F0] hover:bg-[#E5DFD2] text-[#253D35] font-medium disabled:opacity-40"
                          >
                            +1 vacant
                          </button>
                        </div>
                      </div>
                    </div>

                    <p className="text-xs text-[#77766E]">
                      {property.amenities.slice(0, 5).join(' · ')}
                      {property.amenities.length > 5 ? ` · +${property.amenities.length - 5} more` : ''}
                    </p>
                  </div>
                </div>

                <div className="px-5 py-3.5 bg-[#F5F1E8] border-t border-[#E5DFD2] flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2">
                    <Link
                      href={`/owner/property/${property.id}`}
                      className="inline-flex items-center gap-1.5 rounded-[8px] bg-[#253D35] hover:bg-[#192F28] px-3 py-1.5 font-medium text-[#F5F1E8]"
                    >
                      <Bed className="h-3.5 w-3.5" />
                      <span>Manage rooms</span>
                    </Link>
                    <button
                      type="button"
                      onClick={() => setEditingProp(property)}
                      className="inline-flex items-center gap-1 text-[#292C29] px-3 py-1.5 rounded-[8px] border border-[#D4CCB9] bg-[#FAF7F0] hover:bg-[#E5DFD2] font-medium"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Edit</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (window.confirm(`Remove ${property.name} from RoomSync listings?`)) {
                          deleteProperty(property.id);
                        }
                      }}
                      className="p-1.5 rounded-[8px] text-[#77766E] hover:text-[#7E3122] hover:bg-[#F5E9E2]"
                      title="Remove listing"
                      aria-label={`Remove ${property.name}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <Link
                    href={`/tenant/rooms/${property.id}`}
                    className="inline-flex items-center gap-1 text-[#526B5C] hover:text-[#253D35] font-medium"
                    target="_blank"
                  >
                    <span>Preview</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {editingProp && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#192F28]/50">
          <div className="bg-[#FAF7F0] rounded-[12px] max-w-lg w-full p-6 border border-[#E5DFD2] space-y-5 text-[#292C29] max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-[#E5DFD2] pb-3">
              <h3 className="font-serif text-2xl text-[#292C29]">Edit {editingProp.name}</h3>
              <button
                type="button"
                onClick={() => setEditingProp(null)}
                className="p-1.5 rounded-[8px] text-[#77766E] hover:text-[#292C29] hover:bg-[#E5DFD2]"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveEdit} className="space-y-4 text-xs">
              <div>
                <label className="block text-[#292C29] mb-1 font-semibold">Property name</label>
                <input
                  type="text"
                  required
                  value={editingProp.name}
                  onChange={(e) => setEditingProp({ ...editingProp, name: e.target.value })}
                  className="w-full p-2.5 rounded-[10px] border border-[#D4CCB9] bg-[#F5F1E8]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#292C29] mb-1 font-semibold">Monthly rent (₹)</label>
                  <input
                    type="number"
                    required
                    value={editingProp.monthlyRent}
                    onChange={(e) =>
                      setEditingProp({ ...editingProp, monthlyRent: Number(e.target.value) })
                    }
                    className="w-full p-2.5 rounded-[10px] border border-[#D4CCB9] bg-[#F5F1E8]"
                  />
                </div>
                <div>
                  <label className="block text-[#292C29] mb-1 font-semibold">Security deposit (₹)</label>
                  <input
                    type="number"
                    required
                    value={editingProp.securityDeposit}
                    onChange={(e) =>
                      setEditingProp({ ...editingProp, securityDeposit: Number(e.target.value) })
                    }
                    className="w-full p-2.5 rounded-[10px] border border-[#D4CCB9] bg-[#F5F1E8]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#292C29] mb-1 font-semibold">Total beds</label>
                  <input
                    type="number"
                    required
                    value={editingProp.totalBeds}
                    onChange={(e) =>
                      setEditingProp({ ...editingProp, totalBeds: Number(e.target.value) })
                    }
                    className="w-full p-2.5 rounded-[10px] border border-[#D4CCB9] bg-[#F5F1E8]"
                  />
                </div>
                <div>
                  <label className="block text-[#292C29] mb-1 font-semibold">Vacant beds</label>
                  <input
                    type="number"
                    required
                    value={editingProp.availableBeds}
                    onChange={(e) =>
                      setEditingProp({ ...editingProp, availableBeds: Number(e.target.value) })
                    }
                    className="w-full p-2.5 rounded-[10px] border border-[#D4CCB9] bg-[#F5F1E8]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[#292C29] mb-1 font-semibold">Street address</label>
                <input
                  type="text"
                  required
                  value={editingProp.address}
                  onChange={(e) => setEditingProp({ ...editingProp, address: e.target.value })}
                  className="w-full p-2.5 rounded-[10px] border border-[#D4CCB9] bg-[#F5F1E8]"
                />
              </div>

              <div>
                <label className="block text-[#292C29] mb-1 font-semibold">Description</label>
                <textarea
                  rows={3}
                  value={editingProp.description}
                  onChange={(e) => setEditingProp({ ...editingProp, description: e.target.value })}
                  className="w-full p-2.5 rounded-[10px] border border-[#D4CCB9] bg-[#F5F1E8]"
                />
              </div>

              <div className="pt-3 flex items-center justify-end gap-3 border-t border-[#E5DFD2]">
                <button
                  type="button"
                  onClick={() => setEditingProp(null)}
                  className="px-4 py-2 rounded-[10px] text-[#77766E] hover:text-[#292C29]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-5 py-2 rounded-[10px] bg-[#253D35] hover:bg-[#192F28] text-[#F5F1E8] font-medium"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Save changes</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
