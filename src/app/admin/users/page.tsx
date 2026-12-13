'use client';

import React, { useState } from 'react';
import { Search, ShieldAlert, Lock } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import StatusBadge from '@/components/ops/StatusBadge';

export default function AdminUsersPage() {
  const { accounts, properties, residents, toggleSuspend, removeAccount } = useApp();
  const [q, setQ] = useState('');
  const [role, setRole] = useState<'all' | 'owner' | 'manager'>('all');
  const [confirm, setConfirm] = useState<string | null>(null);

  const staff = accounts.filter(
    (a) =>
      (a.role === 'owner' || a.role === 'manager') &&
      (role === 'all' || a.role === role) &&
      (a.name + a.email).toLowerCase().includes(q.toLowerCase())
  );
  const target = accounts.find((a) => a.id === confirm);

  return (
    <div className="space-y-6 pb-16 text-[#292C29]">
      <div className="border-b border-[#E5DFD2] pb-5">
        <h2 className="font-serif text-3xl text-[#292C29]">Owners &amp; managers</h2>
        <p className="text-sm text-[#77766E] mt-1">
          Suspend or remove PG owner and manager accounts.
        </p>
      </div>

      <div className="flex items-start gap-2.5 bg-[#FAF7F0] border border-[#E5DFD2] rounded-[10px] p-3.5 text-xs text-[#77766E]">
        <Lock className="w-4 h-4 text-[#526B5C] shrink-0 mt-0.5" />
        <span>
          Student and resident personal profiles stay hidden from admins for privacy. Platform total: {residents.length} residents across {properties.length} properties.
        </span>
      </div>

      <div className="flex flex-wrap gap-2 items-center">
        <div className="relative">
          <Search className="w-4 h-4 text-[#77766E] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search name or email"
            className="pl-9 pr-3 py-2 rounded-[10px] border border-[#D4CCB9] bg-[#FAF7F0] text-xs text-[#292C29]"
          />
        </div>
        {(['all', 'owner', 'manager'] as const).map((r) => (
          <button
            type="button"
            key={r}
            onClick={() => setRole(r)}
            className={`px-3.5 py-2 rounded-[10px] text-xs font-medium capitalize border ${
              role === r
                ? 'bg-[#253D35] text-[#F5F1E8] border-[#253D35]'
                : 'bg-[#FAF7F0] text-[#292C29] border-[#E5DFD2] hover:bg-[#E5DFD2]'
            }`}
          >
            {r === 'all' ? 'All roles' : `${r}s`}
          </button>
        ))}
      </div>

      <div className="bg-[#FAF7F0] border border-[#E5DFD2] rounded-[12px] overflow-x-auto">
        <table className="w-full text-xs text-left">
          <thead className="bg-[#F5F1E8] text-[#77766E] uppercase text-[11px] border-b border-[#E5DFD2]">
            <tr>
              {['Name', 'Role', 'Email', 'Property access', 'Status', 'Actions'].map((h) => (
                <th key={h} className="px-4 py-3 font-semibold">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {staff.map((a) => {
              const props =
                a.role === 'owner'
                  ? properties.filter((p) => p.ownerId === a.id)
                  : properties.filter((p) => a.propertyIds?.includes(p.id));
              return (
                <tr key={a.id} className="border-t border-[#E5DFD2]">
                  <td className="px-4 py-3 font-semibold text-[#292C29]">{a.name}</td>
                  <td className="px-4 capitalize text-[#77766E]">
                    {a.role === 'manager' ? 'PG manager' : 'PG owner'}
                  </td>
                  <td className="px-4 text-[#77766E]">{a.email}</td>
                  <td className="px-4 text-[#292C29]">
                    {props.length
                      ? props
                          .map((p) => p.name)
                          .slice(0, 2)
                          .join(', ') + (props.length > 2 ? ` +${props.length - 2}` : '')
                      : 'None'}
                  </td>
                  <td className="px-4">
                    <StatusBadge value={a.status} />
                  </td>
                  <td className="px-4 space-x-1.5 whitespace-nowrap">
                    <button
                      type="button"
                      className="btn-mini bg-[#E5DFD2] hover:bg-[#D4CCB9] text-[#292C29]"
                      onClick={() => toggleSuspend(a.id)}
                    >
                      {a.status === 'active' ? 'Suspend' : 'Reactivate'}
                    </button>
                    <button
                      type="button"
                      className="btn-mini bg-[#F5E9E2] hover:bg-[#E5DFD2] text-[#7E3122]"
                      onClick={() => setConfirm(a.id)}
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {target && (
        <div className="fixed inset-0 z-50 bg-[#192F28]/50 flex items-center justify-center p-4">
          <div className="bg-[#FAF7F0] border border-[#E5DFD2] rounded-[12px] p-6 max-w-sm w-full space-y-4">
            <ShieldAlert className="w-7 h-7 text-[#7E3122]" />
            <h3 className="font-serif text-2xl text-[#292C29]">Remove {target.name}?</h3>
            <p className="text-xs text-[#77766E] leading-relaxed">
              {target.role === 'owner'
                ? 'Their manager accounts will also lose access. '
                : 'Their property access will be removed. '}
              This cannot be undone.
            </p>
            <div className="flex gap-2 justify-end">
              <button
                type="button"
                className="px-4 py-2 rounded-[10px] border border-[#D4CCB9] bg-[#F5F1E8] text-[#292C29] text-xs font-medium"
                onClick={() => setConfirm(null)}
              >
                Cancel
              </button>
              <button
                type="button"
                className="px-4 py-2 rounded-[10px] bg-[#7E3122] text-[#F5F1E8] text-xs font-medium"
                onClick={() => {
                  removeAccount(target.id);
                  setConfirm(null);
                }}
              >
                Confirm remove
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
