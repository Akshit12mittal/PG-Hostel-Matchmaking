import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="bg-[#192F28] text-[#F5F1E8] border-t border-[#253D35]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-12">
        <div className="grid gap-8 md:grid-cols-[1.3fr_1fr_1fr]">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-[10px] overflow-hidden bg-[#F5F1E8] p-0.5">
                <Image
                  src="/roomsync-logo.webp"
                  alt="RoomSync"
                  width={64}
                  height={64}
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="font-serif text-2xl text-[#F5F1E8]">RoomSync</span>
            </div>
            <p className="text-sm text-[#E5DFD2]/80 max-w-sm leading-relaxed">
              A calmer way for students to find verified PGs near campus and meet people with compatible daily habits.
            </p>
          </div>

          <div className="space-y-2.5 text-sm">
            <p className="text-xs uppercase tracking-wider text-[#C98260] font-semibold">For students</p>
            <ul className="space-y-2 text-[#E5DFD2]/90">
              <li><Link href="/tenant/rooms" className="hover:text-[#F5F1E8]">Explore rooms near campus</Link></li>
              <li><Link href="/tenant/roommates" className="hover:text-[#F5F1E8]">Find your kind of roommate</Link></li>
              <li><Link href="/onboarding" className="hover:text-[#F5F1E8]">Set your living preferences</Link></li>
            </ul>
          </div>

          <div className="space-y-2.5 text-sm">
            <p className="text-xs uppercase tracking-wider text-[#C98260] font-semibold">Portals &amp; accounts</p>
            <ul className="space-y-2 text-[#E5DFD2]/90">
              <li><Link href="/login" className="hover:text-[#F5F1E8]">Sign in</Link></li>
              <li><Link href="/register" className="hover:text-[#F5F1E8]">Create an account</Link></li>
              <li><Link href="/owner/dashboard" className="hover:text-[#F5F1E8]">PG Owner workspace</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#253D35] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#E5DFD2]/70">
          <span>RoomSync · Student accommodation &amp; roommate matchmaking</span>
          <span>Chandigarh · Mohali · Kharar</span>
        </div>
      </div>
    </footer>
  );
}
