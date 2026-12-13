'use client';

import React, { useState } from 'react';
import { Property, TenantProfile } from '@/types';
import { useApp } from '@/context/AppContext';
import { formatINR } from '@/lib/utils';
import { X, Send, CheckCircle2 } from 'lucide-react';

interface SendEnquiryModalProps {
  property: Property;
  tenant: TenantProfile;
  onClose: () => void;
  onSuccess?: () => void;
}

export default function SendEnquiryModal({
  property,
  tenant,
  onClose,
  onSuccess,
}: SendEnquiryModalProps) {
  const { addEnquiry } = useApp();
  const [moveInDate, setMoveInDate] = useState(tenant.preferredMoveInDate || '2026-11-01');
  const [message, setMessage] = useState(
    `Hello ${property.ownerName}, I am at ${tenant.collegeOrWorkplace} and would like to enquire about bed availability and schedule a visit.`
  );
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    setTimeout(() => {
      addEnquiry({
        propertyId: property.id,
        propertyName: property.name,
        propertyImage: property.images[0] || '',
        propertyLocality: `${property.locality}, ${property.city}`,
        monthlyRent: property.monthlyRent,
        tenantId: tenant.id,
        tenantName: tenant.name,
        tenantEmail: tenant.email,
        tenantPhone: tenant.phone,
        tenantCollege: tenant.collegeOrWorkplace,
        ownerId: property.ownerId,
        ownerName: property.ownerName,
        message,
        preferredMoveInDate: moveInDate,
      });

      setSubmitting(false);
      setSubmitted(true);

      setTimeout(() => {
        if (onSuccess) onSuccess();
        onClose();
      }, 900);
    }, 250);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#192F28]/50">
      <div className="bg-[#FAF7F0] rounded-[12px] max-w-lg w-full p-5 sm:p-7 border border-[#E5DFD2] max-h-[90vh] overflow-y-auto">
        {submitted ? (
          <div className="py-8 text-center space-y-3">
            <div className="w-12 h-12 rounded-[10px] bg-[#E5DFD2] text-[#253D35] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-2xl text-[#292C29]">Enquiry sent</h3>
            <p className="text-sm text-[#77766E] max-w-sm mx-auto">
              {property.ownerName} has received your request. You can track replies and visit dates in My Enquiries.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex items-start justify-between gap-3 border-b border-[#E5DFD2] pb-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#526B5C]">
                  Message owner
                </p>
                <h3 className="font-serif text-2xl text-[#292C29] mt-0.5">
                  Enquire about {property.name}
                </h3>
                <p className="text-xs text-[#77766E]">
                  {property.locality}, {property.city} · {formatINR(property.monthlyRent)}/mo
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-1.5 rounded-[8px] text-[#77766E] hover:text-[#292C29] hover:bg-[#E5DFD2]"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-[#F5F1E8] p-3.5 rounded-[10px] border border-[#E5DFD2] text-xs space-y-1.5">
              <div className="flex justify-between">
                <span className="text-[#77766E]">Your name</span>
                <strong className="font-medium text-[#292C29]">{tenant.name}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-[#77766E]">Campus / Workplace</span>
                <span className="font-medium text-[#292C29]">{tenant.collegeOrWorkplace}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#77766E]">Phone</span>
                <span className="font-medium text-[#292C29]">{tenant.phone}</span>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#292C29] mb-1.5">
                Preferred move-in date
              </label>
              <input
                type="date"
                required
                value={moveInDate}
                onChange={(e) => setMoveInDate(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-[10px] border border-[#D4CCB9] bg-[#F5F1E8] text-sm focus:border-[#253D35] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#292C29] mb-1.5">
                Message to {property.ownerName}
              </label>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-[10px] border border-[#D4CCB9] bg-[#F5F1E8] text-sm focus:border-[#253D35] focus:outline-none leading-relaxed"
                placeholder="Share your course, move-in timing, or questions about the room..."
              />
            </div>

            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-[10px] text-xs font-medium text-[#77766E] hover:text-[#292C29] hover:bg-[#E5DFD2]"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[10px] bg-[#253D35] hover:bg-[#192F28] text-[#F5F1E8] text-xs font-medium disabled:opacity-60"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{submitting ? 'Sending…' : 'Send enquiry'}</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
