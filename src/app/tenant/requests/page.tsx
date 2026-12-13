'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useApp } from '@/context/AppContext';
import { EnquiryStatus } from '@/types';
import { formatINR, formatDate } from '@/lib/utils';
import { Send, Clock, CheckCircle2, XCircle, Calendar, ArrowRight, Trash2 } from 'lucide-react';

export default function TenantRequestsPage() {
  const { enquiries, cancelEnquiry, tenantProfile, currentAccount } = useApp();

  const activeId = currentAccount?.id || tenantProfile.id;
  const tenantEnquiries = enquiries.filter(
    (e) => e.tenantId === activeId || e.tenantEmail === tenantProfile.email
  );

  const getStatusBadge = (status: EnquiryStatus) => {
    switch (status) {
      case 'visit-scheduled':
        return {
          bg: 'bg-[#E5DFD2] text-[#253D35] border-[#526B5C]/40',
          icon: Calendar,
          label: 'Visit scheduled',
        };
      case 'accepted':
        return {
          bg: 'bg-[#253D35] text-[#F5F1E8] border-[#253D35]',
          icon: CheckCircle2,
          label: 'Owner accepted',
        };
      case 'rejected':
        return {
          bg: 'bg-[#F5E9E2] text-[#7E3122] border-[#C98260]/50',
          icon: XCircle,
          label: 'Declined',
        };
      case 'completed':
        return {
          bg: 'bg-[#526B5C] text-[#F5F1E8] border-[#526B5C]',
          icon: CheckCircle2,
          label: 'Bed allocated',
        };
      default:
        return {
          bg: 'bg-[#F5E9E2] text-[#8E5236] border-[#C98260]/40',
          icon: Clock,
          label: 'Awaiting reply',
        };
    }
  };

  return (
    <div className="space-y-6 pb-16">
      <div className="border-b border-[#E5DFD2] pb-5">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#526B5C]">
          Enquiries &amp; visits · {tenantEnquiries.length} total
        </p>
        <h2 className="font-serif text-3xl text-[#292C29] mt-1">My accommodation enquiries</h2>
        <p className="text-sm text-[#77766E] mt-1">
          Follow owner replies, scheduled walkthrough times, and room confirmation updates.
        </p>
      </div>

      {tenantEnquiries.length === 0 ? (
        <div className="bg-[#FAF7F0] rounded-[12px] border border-[#E5DFD2] p-12 text-center space-y-4">
          <Send className="w-7 h-7 text-[#526B5C] mx-auto" />
          <h3 className="font-serif text-2xl text-[#292C29]">No enquiries sent yet</h3>
          <p className="text-sm text-[#77766E] max-w-sm mx-auto">
            Explore PGs near your campus and send a message directly to the property owner to book a visit.
          </p>
          <Link
            href="/tenant/rooms"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[10px] bg-[#253D35] hover:bg-[#192F28] text-[#F5F1E8] text-xs font-medium"
          >
            Browse PGs
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {tenantEnquiries.map((enquiry) => {
            const statusInfo = getStatusBadge(enquiry.status);
            const StatusIcon = statusInfo.icon;

            return (
              <div
                key={enquiry.id}
                className="bg-[#FAF7F0] rounded-[12px] border border-[#E5DFD2] p-5 sm:p-6 space-y-4"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="relative w-20 h-20 rounded-[10px] overflow-hidden bg-[#E5DFD2] shrink-0">
                      <Image
                        src={enquiry.propertyImage}
                        alt={enquiry.propertyName}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1.5">
                        <span
                          className={`text-[11px] font-medium px-2.5 py-0.5 rounded-[6px] border inline-flex items-center gap-1 ${statusInfo.bg}`}
                        >
                          <StatusIcon className="w-3 h-3" />
                          <span>{statusInfo.label}</span>
                        </span>
                        <span className="text-xs text-[#77766E]">
                          Sent {formatDate(enquiry.createdAt)}
                        </span>
                      </div>

                      <h3 className="font-semibold text-base text-[#292C29]">{enquiry.propertyName}</h3>
                      <p className="text-xs text-[#77766E] mt-0.5">
                        {enquiry.propertyLocality} · Host: <strong className="text-[#292C29]">{enquiry.ownerName}</strong>
                      </p>
                      <p className="text-xs font-semibold text-[#253D35] mt-1">
                        {formatINR(enquiry.monthlyRent)}/mo
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col md:items-end gap-3 text-xs border-t md:border-t-0 pt-3 md:pt-0 border-[#E5DFD2]">
                    <div className="bg-[#F5F1E8] px-3.5 py-2.5 rounded-[10px] border border-[#E5DFD2] space-y-1 md:text-right">
                      <div>
                        <span className="text-[#77766E]">Move-in target: </span>
                        <strong className="text-[#292C29]">{enquiry.preferredMoveInDate}</strong>
                      </div>
                      {enquiry.visitDate && (
                        <div className="text-[#253D35] font-semibold flex items-center gap-1 md:justify-end">
                          <Calendar className="w-3.5 h-3.5 text-[#C98260]" />
                          <span>Visit: {enquiry.visitDate}</span>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      {enquiry.status === 'pending' && (
                        <button
                          type="button"
                          onClick={() => {
                            if (window.confirm('Cancel this enquiry?')) {
                              cancelEnquiry(enquiry.id);
                            }
                          }}
                          className="inline-flex items-center gap-1 text-[#7E3122] hover:bg-[#F5E9E2] px-3 py-1.5 rounded-[8px]"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Cancel</span>
                        </button>
                      )}
                      <Link
                        href={`/tenant/rooms/${enquiry.propertyId}`}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[10px] bg-[#253D35] hover:bg-[#192F28] text-[#F5F1E8] font-medium"
                      >
                        <span>View property</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>

                <div className="bg-[#F5F1E8] px-4 py-3 rounded-[10px] border border-[#E5DFD2] text-xs text-[#77766E] italic">
                  &ldquo;{enquiry.message}&rdquo;
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
