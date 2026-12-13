import React from 'react';

const MAP: Record<string, string> = {
  open: 'bg-[#F5E9E2] text-[#8E5236] border border-[#C98260]/40',
  assigned: 'bg-[#E5DFD2] text-[#292C29] border border-[#D4CCB9]',
  'in-progress': 'bg-[#E9ECE6] text-[#253D35] border border-[#526B5C]/40',
  resolved: 'bg-[#E9ECE6] text-[#526B5C] border border-[#526B5C]/40',
  confirmed: 'bg-[#253D35] text-[#F5F1E8] border border-[#253D35]',
  escalated: 'bg-[#F5E9E2] text-[#7E3122] border border-[#A64B3A]/40',
  high: 'bg-[#F5E9E2] text-[#7E3122] border border-[#A64B3A]/40',
  medium: 'bg-[#F5E9E2] text-[#8E5236] border border-[#C98260]/40',
  low: 'bg-[#E5DFD2] text-[#77766E] border border-[#D4CCB9]',
  paid: 'bg-[#253D35] text-[#F5F1E8] border border-[#253D35]',
  partial: 'bg-[#F5E9E2] text-[#8E5236] border border-[#C98260]/40',
  due: 'bg-[#F5E9E2] text-[#7E3122] border border-[#A64B3A]/40',
  active: 'bg-[#E9ECE6] text-[#253D35] border border-[#526B5C]/40',
  suspended: 'bg-[#F5E9E2] text-[#7E3122] border border-[#A64B3A]/40',
};

export default function StatusBadge({ value }: { value: string }) {
  return (
    <span
      className={`inline-block text-[11px] font-medium capitalize px-2.5 py-0.5 rounded-[6px] ${
        MAP[value] || 'bg-[#E5DFD2] text-[#292C29] border border-[#D4CCB9]'
      }`}
    >
      {value.replace('-', ' ')}
    </span>
  );
}
