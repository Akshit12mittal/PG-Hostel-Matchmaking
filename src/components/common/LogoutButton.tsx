'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { LogOut } from 'lucide-react';
import { useApp } from '@/context/AppContext';

export default function LogoutButton() {
  const { logout, currentAccount } = useApp();
  const router = useRouter();
  return (
    <button
      type="button"
      onClick={() => {
        logout();
        router.replace('/login');
      }}
      title={currentAccount ? `Signed in as ${currentAccount.email}` : 'Sign out'}
      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[10px] text-xs font-medium text-[#292C29] bg-[#E5DFD2] hover:bg-[#D8D0C0] border border-[#D4CCB9] transition-colors"
    >
      <LogOut className="w-3.5 h-3.5 text-[#526B5C]" />
      <span>Sign out</span>
    </button>
  );
}
