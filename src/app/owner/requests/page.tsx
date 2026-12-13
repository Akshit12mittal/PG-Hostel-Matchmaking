'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useApp } from '@/context/AppContext';
import { Enquiry } from '@/types';
import { formatDate } from '@/lib/utils';
import { CheckCircle2, XCircle, Calendar, Phone, GraduationCap, X } from 'lucide-react';

export default function OwnerRequestsPage() {
  const { enquiries, updateEnquiryStatus, properties, currentAccount } = useApp();
  const ownedPropertyIds = new Set(
    properties.filter((p) => p.ownerId === currentAccount?.id).map((p) => p.id)
  );
  const ownerEnquiries = enquiries.filter((enquiry) => ownedPropertyIds.has(enquiry.propertyId));

  const [schedulingEnquiry, setSchedulingEnquiry] = useState<Enquiry | null>(null);
  const [visitDate, setVisitDate] = useState('2026-11-02 11:30 AM');

  const handleScheduleVisit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!schedulingEnquiry) return;
    updateEnquiryStatus(schedulingEnquiry.id, 'visit-scheduled', visitDate);
    setSchedulingEnquiry(null);
  };

  return (
    <div className="space-y-6 pb-16">
      <div className="border-b border-[#E5DFD2] pb-5">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#526B5C]">
          Enquiries &amp; visits · {ownerEnquiries.length} requests
        </p>
        <h2 className="font-serif text-3xl text-[#292C29] mt-1">Student enquiries</h2>
        <p className="text-sm text-[#77766E] mt-1">
          Accepting requests or scheduling property walkthroughs updates the student&apos;s portal immediately.
        </p>
      </div>

      <div className="space-y-4">
        {ownerEnquiries.length === 0 && (
          <div className="rounded-[12px] border border-[#E5DFD2] bg-[#FAF7F0] p-8 text-center text-sm text-[#77766E]">
            No enquiries for your properties yet.
          </div>
        )}

        {ownerEnquiries.map((enquiry) => {
          let statusBadgeClass = 'bg-[#F5E9E2] text-[#8E5236] border-[#C98260]/40';
          let statusLabel = 'Pending review';

          if (enquiry.status === 'accepted') {
            statusBadgeClass = 'bg-[#253D35] text-[#F5F1E8] border-[#253D35]';
            statusLabel = 'Accepted';
          } else if (enquiry.status === 'visit-scheduled') {
            statusBadgeClass = 'bg-[#E5DFD2] text-[#253D35] border-[#526B5C]/40';
            statusLabel = 'Visit scheduled';
          } else if (enquiry.status === 'rejected') {
            statusBadgeClass = 'bg-[#F5E9E2] text-[#7E3122] border-[#A64B3A]/40';
            statusLabel = 'Declined';
          } else if (enquiry.status === 'completed') {
            statusBadgeClass = 'bg-[#526B5C] text-[#F5F1E8] border-[#526B5C]';
            statusLabel = 'Bed allocated';
          }

          return (
            <div
              key={enquiry.id}
              className="bg-[#FAF7F0] rounded-[12px] border border-[#E5DFD2] p-5 sm:p-6 space-y-4"
            >
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="relative w-16 h-16 rounded-[10px] overflow-hidden bg-[#E5DFD2] shrink-0">
                    <Image
                      src={enquiry.propertyImage}
                      alt={enquiry.propertyName}
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className={`text-[11px] font-medium px-2.5 py-0.5 rounded-[6px] border ${statusBadgeClass}`}>
                        {statusLabel}
                      </span>
                      <span className="text-xs text-[#77766E]">
                        Received {formatDate(enquiry.createdAt)}
                      </span>
                    </div>
                    <h3 className="font-semibold text-base text-[#292C29]">
                      {enquiry.tenantName} → {enquiry.propertyName}
                    </h3>
                    <div className="flex flex-wrap items-center gap-3 text-xs text-[#77766E] mt-1">
                      <span className="flex items-center gap-1">
                        <GraduationCap className="w-3.5 h-3.5 text-[#526B5C]" />
                        {enquiry.tenantCollege}
                      </span>
                      <span className="flex items-center gap-1">
                        <Phone className="w-3.5 h-3.5 text-[#526B5C]" />
                        {enquiry.tenantPhone}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 text-xs">
                  {enquiry.status === 'pending' && (
                    <>
                      <button
                        type="button"
                        onClick={() => setSchedulingEnquiry(enquiry)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[10px] bg-[#253D35] hover:bg-[#192F28] text-[#F5F1E8] font-medium"
                      >
                        <Calendar className="w-3.5 h-3.5" />
                        <span>Schedule visit</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => updateEnquiryStatus(enquiry.id, 'accepted')}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[10px] bg-[#526B5C] hover:bg-[#253D35] text-[#F5F1E8] font-medium"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Accept</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => updateEnquiryStatus(enquiry.id, 'rejected')}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[10px] bg-[#F5F1E8] hover:bg-[#F5E9E2] text-[#7E3122] border border-[#D4CCB9] font-medium"
                      >
                        <XCircle className="w-3.5 h-3.5" />
                        <span>Decline</span>
                      </button>
                    </>
                  )}

                  {enquiry.status === 'visit-scheduled' && (
                    <>
                      <button
                        type="button"
                        onClick={() => updateEnquiryStatus(enquiry.id, 'completed')}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[10px] bg-[#253D35] hover:bg-[#192F28] text-[#F5F1E8] font-medium"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Confirm bed allocation</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setSchedulingEnquiry(enquiry)}
                        className="px-3.5 py-2 rounded-[10px] border border-[#D4CCB9] bg-[#F5F1E8] hover:bg-[#E5DFD2] text-[#292C29] font-medium"
                      >
                        Reschedule
                      </button>
                    </>
                  )}

                  {enquiry.status === 'accepted' && (
                    <button
                      type="button"
                      onClick={() => setSchedulingEnquiry(enquiry)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[10px] bg-[#253D35] hover:bg-[#192F28] text-[#F5F1E8] font-medium"
                    >
                      <Calendar className="w-3.5 h-3.5" />
                      <span>Book visit</span>
                    </button>
                  )}
                </div>
              </div>

              <div className="bg-[#F5F1E8] p-3.5 rounded-[10px] border border-[#E5DFD2] text-xs text-[#292C29] space-y-1.5">
                <div className="flex flex-wrap items-center justify-between text-[11px] text-[#77766E]">
                  <span>Student message</span>
                  <span>Target move-in: {enquiry.preferredMoveInDate}</span>
                </div>
                <p className="italic text-[#292C29] leading-relaxed">&ldquo;{enquiry.message}&rdquo;</p>
                {enquiry.visitDate && (
                  <p className="pt-2 border-t border-[#E5DFD2] text-[#253D35] font-semibold flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#C98260]" />
                    <span>Visit slot: {enquiry.visitDate}</span>
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {schedulingEnquiry && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#192F28]/50">
          <div className="bg-[#FAF7F0] rounded-[12px] max-w-md w-full p-6 border border-[#E5DFD2] space-y-4 text-[#292C29]">
            <div className="flex items-center justify-between border-b border-[#E5DFD2] pb-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#526B5C]">
                  Property visit
                </p>
                <h3 className="font-serif text-xl text-[#292C29] mt-0.5">
                  Schedule visit with {schedulingEnquiry.tenantName}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSchedulingEnquiry(null)}
                className="p-1.5 rounded-[8px] text-[#77766E] hover:text-[#292C29] hover:bg-[#E5DFD2]"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleScheduleVisit} className="space-y-4 text-xs">
              <p className="text-[#77766E]">
                Choose a date and time for the student to tour <strong>{schedulingEnquiry.propertyName}</strong>.
              </p>
              <div>
                <label className="block text-[#292C29] mb-1 font-semibold">Date &amp; time slot</label>
                <input
                  type="text"
                  required
                  value={visitDate}
                  onChange={(e) => setVisitDate(e.target.value)}
                  placeholder="e.g. 2026-11-02 11:30 AM"
                  className="w-full p-2.5 rounded-[10px] border border-[#D4CCB9] bg-[#F5F1E8]"
                />
              </div>
              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setSchedulingEnquiry(null)}
                  className="px-4 py-2 rounded-[10px] text-[#77766E] hover:text-[#292C29]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-5 py-2 rounded-[10px] bg-[#253D35] hover:bg-[#192F28] text-[#F5F1E8] font-medium"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Confirm slot</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
