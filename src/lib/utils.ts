import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(dateString: string): string {
  if (!dateString) return '';
  const date = new Date(dateString);
  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function getScoreBadgeColor(score: number): {
  bg: string;
  text: string;
  border: string;
  fill: string;
  label: string;
} {
  if (score >= 90) {
    return {
      bg: 'bg-[#253D35] text-[#F5F1E8]',
      text: 'text-[#253D35]',
      border: 'border-[#253D35]',
      fill: '#253D35',
      label: 'Great Fit',
    };
  }
  if (score >= 80) {
    return {
      bg: 'bg-[#E9ECE6] text-[#253D35]',
      text: 'text-[#253D35]',
      border: 'border-[#526B5C]/40',
      fill: '#526B5C',
      label: 'Strong Fit',
    };
  }
  if (score >= 70) {
    return {
      bg: 'bg-[#EFECE4] text-[#526B5C]',
      text: 'text-[#526B5C]',
      border: 'border-[#526B5C]/30',
      fill: '#526B5C',
      label: 'Good Fit',
    };
  }
  if (score >= 60) {
    return {
      bg: 'bg-[#F5E9E2] text-[#8E5236]',
      text: 'text-[#8E5236]',
      border: 'border-[#C98260]/40',
      fill: '#C98260',
      label: 'Moderate Fit',
    };
  }
  return {
    bg: 'bg-[#E5DFD2] text-[#77766E]',
    text: 'text-[#77766E]',
    border: 'border-[#D4CCB9]',
    fill: '#77766E',
    label: 'Partial Fit',
  };
}
