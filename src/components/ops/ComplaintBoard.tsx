'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { Complaint } from '@/types';
import StatusBadge from './StatusBadge';
import { UserCog, ArrowUpCircle, CheckCircle2, Wrench } from 'lucide-react';

const STAFF = [
  'Electrician (Ramesh)',
  'Plumber (Sunil)',
  'Cleaner (Geeta)',
  'Wi-Fi technician',
  'Cook / mess in-charge',
];

export default function ComplaintBoard({
  list,
  actor,
  mode,
}: {
  list: Complaint[];
  actor: string;
  mode: 'manager' | 'owner';
}) {
  const { updateComplaint, addToast } = useApp();
  const [open, setOpen] = useState<string | null>(null);
  const [note, setNote] = useState('');

  const act = (c: Complaint, patch: Partial<Complaint>, text: string) => {
    updateComplaint(c.id, patch, note.trim() ? `${text}: ${note.trim()}` : text, actor);
    setNote('');
    addToast('Complaint updated', `${c.id}: ${text}`, 'success');
  };

  if (!list.length) {
    return (
      <div className="bg-[#FAF7F0] border border-[#E5DFD2] rounded-[12px] p-8 text-center text-sm text-[#77766E]">
        No open maintenance complaints.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {list.map((c) => (
        <div
          key={c.id}
          className="bg-[#FAF7F0] border border-[#E5DFD2] rounded-[12px] p-4 sm:p-5 text-[#292C29]"
        >
          <div className="flex flex-wrap items-center gap-2 justify-between">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-semibold text-sm">{c.id}</span>
              <span className="font-medium text-sm">{c.title}</span>
              <StatusBadge value={c.status} />
              <StatusBadge value={c.priority} />
            </div>
            <button
              type="button"
              onClick={() => setOpen(open === c.id ? null : c.id)}
              className="text-xs font-medium text-[#253D35] hover:underline underline-offset-2"
            >
              {open === c.id ? 'Hide details' : 'Manage'}
            </button>
          </div>
          <p className="text-xs text-[#77766E] mt-1.5">
            {c.propertyName} · {c.residentName} · {c.category}
            {c.assignedTo ? ` · Assigned to ${c.assignedTo}` : ''}
          </p>

          {open === c.id && (
            <div className="mt-4 space-y-3 border-t border-[#E5DFD2] pt-3">
              <p className="text-xs text-[#292C29] leading-relaxed">{c.description}</p>
              {c.photos.length > 0 && (
                <div className="flex gap-2">
                  {c.photos.map((p, i) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      key={i}
                      src={p}
                      alt="Complaint evidence"
                      className="w-20 h-20 object-cover rounded-[8px] border border-[#E5DFD2]"
                    />
                  ))}
                </div>
              )}
              <ol className="text-xs text-[#77766E] space-y-1 border-l-2 border-[#E5DFD2] pl-3">
                {c.updates.map((u, i) => (
                  <li key={i}>
                    <strong className="text-[#292C29]">{u.by}</strong> — {u.note}{' '}
                    <span className="text-[#77766E]">
                      ({new Date(u.at).toLocaleDateString()})
                    </span>
                  </li>
                ))}
              </ol>

              <input
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Add a note for the resident (optional)"
                className="w-full text-xs border border-[#D4CCB9] bg-[#F5F1E8] rounded-[10px] px-3 py-2 focus:border-[#253D35] focus:outline-none"
              />

              <div className="flex flex-wrap gap-2 items-center">
                <select
                  defaultValue=""
                  onChange={(e) =>
                    e.target.value &&
                    act(c, { assignedTo: e.target.value, status: 'assigned' }, `Assigned to ${e.target.value}`)
                  }
                  className="text-xs border border-[#D4CCB9] bg-[#F5F1E8] rounded-[10px] px-2.5 py-1.5"
                >
                  <option value="">{mode === 'owner' ? 'Reassign staff…' : 'Assign staff…'}</option>
                  {STAFF.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
                {mode === 'manager' && (
                  <>
                    <button
                      type="button"
                      onClick={() => act(c, { status: 'in-progress' }, 'Work started')}
                      className="btn-mini bg-[#253D35] hover:bg-[#192F28] text-[#F5F1E8]"
                    >
                      <Wrench className="w-3 h-3" /> Start work
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        act(c, { status: 'resolved' }, 'Marked fixed — waiting for resident to confirm')
                      }
                      className="btn-mini bg-[#526B5C] hover:bg-[#253D35] text-[#F5F1E8]"
                    >
                      <CheckCircle2 className="w-3 h-3" /> Mark fixed
                    </button>
                  </>
                )}
                {c.status !== 'escalated' && c.status !== 'confirmed' && (
                  <button
                    type="button"
                    onClick={() => act(c, { status: 'escalated' }, `Escalated by ${mode}`)}
                    className="btn-mini bg-[#C98260] hover:bg-[#B26E4D] text-[#F5F1E8]"
                  >
                    <ArrowUpCircle className="w-3 h-3" /> Escalate
                  </button>
                )}
                {c.status === 'escalated' && mode === 'owner' && (
                  <button
                    type="button"
                    onClick={() => act(c, { status: 'in-progress' }, 'Owner took over, work restarted')}
                    className="btn-mini bg-[#253D35] hover:bg-[#192F28] text-[#F5F1E8]"
                  >
                    <UserCog className="w-3 h-3" /> Take over
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
