'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import ResidentNav from '@/components/ops/ResidentNav';
import NotResident from '@/components/ops/NotResident';
import StatusBadge from '@/components/ops/StatusBadge';
import PhotoPicker from '@/components/common/PhotoPicker';
import { CheckCircle2, RotateCcw } from 'lucide-react';

const CATS = [
  'Electrical',
  'Plumbing',
  'Internet',
  'Cleanliness',
  'Food & Mess',
  'Safety & Security',
  'Noise / Roommate',
  'Other',
];

export default function ResidentComplaints() {
  const { residents, complaints, currentAccount, addComplaint, updateComplaint, properties } = useApp();
  const me = residents.find((r) => r.tenantId === currentAccount?.id);
  const prop = properties.find((p) => p.id === me?.propertyId);
  const [cat, setCat] = useState(CATS[0]);
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [priority, setPriority] = useState<'low' | 'medium' | 'high'>('medium');
  const [photos, setPhotos] = useState<string[]>([]);

  if (!me || !prop) {
    return (
      <div>
        <ResidentNav />
        <NotResident />
      </div>
    );
  }
  const mine = complaints.filter((c) => c.tenantId === me.tenantId);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    addComplaint({
      propertyId: prop.id,
      propertyName: prop.name,
      tenantId: me.tenantId!,
      residentName: me.name,
      category: cat,
      title: title.trim(),
      description: desc.trim(),
      photos,
      priority,
    });
    setTitle('');
    setDesc('');
    setPhotos([]);
    setPriority('medium');
  };

  return (
    <div className="space-y-6 pb-16">
      <ResidentNav />

      <div className="border-b border-[#E5DFD2] pb-4">
        <h1 className="font-serif text-3xl text-[#292C29]">Maintenance &amp; complaints</h1>
        <p className="text-sm text-[#77766E] mt-1">
          Shared privately with your PG manager and owner. Follow progress and confirm once fixed.
        </p>
      </div>

      <form onSubmit={submit} className="bg-[#FAF7F0] border border-[#E5DFD2] rounded-[12px] p-5 sm:p-6 space-y-4">
        <h2 className="font-serif text-xl text-[#292C29]">Raise a request</h2>
        <div className="grid sm:grid-cols-3 gap-3">
          <select
            value={cat}
            onChange={(e) => setCat(e.target.value)}
            className="border border-[#D4CCB9] bg-[#F5F1E8] rounded-[10px] px-3 py-2 text-sm"
          >
            {CATS.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Short summary (e.g. Fan not working)"
            className="border border-[#D4CCB9] bg-[#F5F1E8] rounded-[10px] px-3 py-2 text-sm"
            required
          />
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value as 'low' | 'medium' | 'high')}
            className="border border-[#D4CCB9] bg-[#F5F1E8] rounded-[10px] px-3 py-2 text-sm"
          >
            <option value="low">Low priority</option>
            <option value="medium">Medium priority</option>
            <option value="high">High / urgent</option>
          </select>
        </div>
        <textarea
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          placeholder="Describe what needs attention"
          rows={3}
          className="w-full border border-[#D4CCB9] bg-[#F5F1E8] rounded-[10px] px-3 py-2 text-sm"
        />
        <PhotoPicker photos={photos} onChange={setPhotos} />
        <button
          type="submit"
          className="px-5 py-2.5 rounded-[10px] bg-[#253D35] hover:bg-[#192F28] text-[#F5F1E8] text-xs font-medium"
        >
          Submit request
        </button>
      </form>

      <div className="space-y-3">
        {mine.length === 0 && <p className="text-sm text-[#77766E]">No maintenance requests raised yet.</p>}
        {mine.map((c) => (
          <div key={c.id} className="bg-[#FAF7F0] border border-[#E5DFD2] rounded-[12px] p-5 space-y-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <strong className="text-sm text-[#292C29]">
                {c.id} · {c.title}
              </strong>
              <StatusBadge value={c.status} />
              <span className="text-xs text-[#77766E]">{c.category}</span>
            </div>
            {c.description && <p className="text-xs text-[#77766E]">{c.description}</p>}
            {c.photos.length > 0 && (
              <div className="flex gap-2">
                {c.photos.map((p, i) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img key={i} src={p} alt="Evidence" className="w-16 h-16 rounded-[8px] object-cover border border-[#E5DFD2]" />
                ))}
              </div>
            )}
            <ol className="text-xs text-[#77766E] border-l-2 border-[#E5DFD2] pl-3 space-y-1">
              {c.updates.map((u, i) => (
                <li key={i}>
                  <strong className="text-[#292C29]">{u.by}</strong> — {u.note}
                </li>
              ))}
            </ol>
            {c.status === 'resolved' && (
              <div className="flex flex-wrap gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => updateComplaint(c.id, { status: 'confirmed' }, 'Resident confirmed the fix', me.name)}
                  className="btn-mini bg-[#253D35] hover:bg-[#192F28] text-[#F5F1E8]"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" /> Confirm fixed
                </button>
                <button
                  type="button"
                  onClick={() => updateComplaint(c.id, { status: 'open' }, 'Resident says it is NOT fixed — reopened', me.name)}
                  className="btn-mini bg-[#C98260] hover:bg-[#B26E4D] text-[#F5F1E8]"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Not fixed, reopen
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
