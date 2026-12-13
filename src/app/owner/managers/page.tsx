'use client';

import React, { useState } from 'react';
import { UserPlus, Trash2 } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import StatusBadge from '@/components/ops/StatusBadge';

export default function OwnerManagers() {
  const {
    accounts,
    properties,
    complaints,
    currentAccount,
    addManager,
    assignManagerProperty,
    removeAccount,
  } = useApp();
  const myProps = properties.filter((p) => p.ownerId === currentAccount?.id);
  const mgrs = accounts.filter((a) => a.role === 'manager' && a.ownerId === currentAccount?.id);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    propertyId: myProps[0]?.id || '',
  });
  const [confirmId, setConfirmId] = useState<string | null>(null);

  return (
    <div className="space-y-6 pb-16 text-[#292C29]">
      <div className="border-b border-[#E5DFD2] pb-5">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#526B5C]">
          Property team
        </p>
        <h1 className="font-serif text-3xl text-[#292C29] mt-1">PG managers</h1>
        <p className="text-sm text-[#77766E] mt-1">
          Add managers and assign them to one or more of your properties.
        </p>
      </div>

      <div className="bg-[#FAF7F0] border border-[#E5DFD2] rounded-[12px] overflow-x-auto">
        <table className="w-full text-xs text-left">
          <thead className="bg-[#F5F1E8] text-[#77766E] uppercase text-[11px] border-b border-[#E5DFD2]">
            <tr>
              {['Manager', 'Contact', 'Assigned properties', 'Open issues', 'Status', 'Actions'].map((h) => (
                <th key={h} className="px-4 py-3 font-semibold">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {mgrs.map((m) => {
              const assigned = m.propertyIds || [];
              const open = complaints.filter(
                (c) => assigned.includes(c.propertyId) && ['open', 'escalated'].includes(c.status)
              ).length;
              return (
                <tr key={m.id} className="border-t border-[#E5DFD2]">
                  <td className="px-4 py-3 font-semibold text-[#292C29]">
                    {m.name}
                    <span className="block font-normal text-[#77766E]">{m.email}</span>
                  </td>
                  <td className="px-4 text-[#77766E]">{m.phone}</td>
                  <td className="px-4 py-3">
                    <div className="min-w-44 space-y-1">
                      {myProps.map((p) => (
                        <label key={p.id} className="flex items-center gap-2 whitespace-nowrap text-[#292C29]">
                          <input
                            type="checkbox"
                            checked={assigned.includes(p.id)}
                            onChange={() => assignManagerProperty(m.id, p.id)}
                            className="accent-[#253D35]"
                          />
                          <span>{p.name}</span>
                        </label>
                      ))}
                      <span className="block text-[11px] text-[#77766E]">{assigned.length} assigned</span>
                    </div>
                  </td>
                  <td className="px-4 font-semibold">{open}</td>
                  <td className="px-4">
                    <StatusBadge value={m.status} />
                  </td>
                  <td className="px-4">
                    {confirmId === m.id ? (
                      <span className="inline-flex gap-1.5">
                        <button
                          type="button"
                          className="btn-mini bg-[#7E3122] text-[#F5F1E8]"
                          onClick={() => {
                            removeAccount(m.id);
                            setConfirmId(null);
                          }}
                        >
                          Confirm
                        </button>
                        <button
                          type="button"
                          className="btn-mini bg-[#E5DFD2] text-[#292C29]"
                          onClick={() => setConfirmId(null)}
                        >
                          Cancel
                        </button>
                      </span>
                    ) : (
                      <button
                        type="button"
                        className="btn-mini bg-[#F5E9E2] text-[#7E3122] hover:bg-[#E5DFD2]"
                        onClick={() => setConfirmId(m.id)}
                      >
                        <Trash2 className="w-3 h-3" /> Remove
                      </button>
                    )}
                  </td>
                </tr>
              );
            })}
            {mgrs.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-[#77766E]">
                  No managers added yet. Use the form below to invite one.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          const selectedPropertyId = form.propertyId || myProps[0]?.id || '';
          if (selectedPropertyId && addManager(currentAccount!.id, { ...form, propertyId: selectedPropertyId })) {
            setForm({ name: '', email: '', phone: '', password: '', propertyId: selectedPropertyId });
          }
        }}
        className="bg-[#FAF7F0] border border-[#E5DFD2] rounded-[12px] p-5 sm:p-6 space-y-4 text-xs"
      >
        <h2 className="font-serif text-xl text-[#292C29]">Add a PG manager</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <input
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Manager name"
            className="bg-[#F5F1E8] border border-[#D4CCB9] rounded-[10px] px-3 py-2.5"
          />
          <input
            required
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="Login email"
            className="bg-[#F5F1E8] border border-[#D4CCB9] rounded-[10px] px-3 py-2.5"
          />
          <input
            required
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="Phone number"
            className="bg-[#F5F1E8] border border-[#D4CCB9] rounded-[10px] px-3 py-2.5"
          />
          <input
            required
            type="password"
            minLength={6}
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            placeholder="Initial password (min 6 chars)"
            className="bg-[#F5F1E8] border border-[#D4CCB9] rounded-[10px] px-3 py-2.5"
          />
          <select
            required
            value={form.propertyId || myProps[0]?.id || ''}
            onChange={(e) => setForm({ ...form, propertyId: e.target.value })}
            className="bg-[#F5F1E8] border border-[#D4CCB9] rounded-[10px] px-3 py-2.5"
          >
            {myProps.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </div>
        <button
          type="submit"
          className="inline-flex items-center gap-2 bg-[#253D35] hover:bg-[#192F28] text-[#F5F1E8] font-medium rounded-[10px] px-5 py-2.5"
        >
          <UserPlus className="w-4 h-4" />
          <span>Add manager</span>
        </button>
      </form>
    </div>
  );
}
