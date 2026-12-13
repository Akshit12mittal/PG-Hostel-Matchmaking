'use client';

import React, { useState, Suspense } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X, ArrowRight } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { ROLE_HOME } from '@/lib/auth';

function NavbarContent() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const { currentAccount, isHydrated } = useApp();

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Explore PGs', href: '/tenant/rooms' },
    { label: 'Roommates', href: '/tenant/roommates' },
    { label: 'How it works', href: '/#how-it-works' },
  ];

  return (
    <header className="bg-[#F5F1E8]/95 backdrop-blur-sm border-b border-[#E5DFD2] sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3 group shrink-0">
          <div className="w-9 h-9 rounded-[10px] overflow-hidden border border-[#E5DFD2] bg-[#FAF7F0]">
            <Image
              src="/roomsync-logo.webp"
              alt="RoomSync"
              width={72}
              height={72}
              className="w-full h-full object-contain"
              priority
            />
          </div>
          <div>
            <span className="font-serif text-xl text-[#292C29] tracking-tight block leading-none">
              RoomSync
            </span>
            <span className="text-[11px] text-[#77766E] hidden sm:block mt-0.5">
              Student living &amp; roommates
            </span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-7" aria-label="Main navigation">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.label}
                href={link.href}
                className={`text-sm transition-colors ${
                  isActive
                    ? 'text-[#253D35] font-semibold'
                    : 'text-[#77766E] hover:text-[#292C29]'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden sm:flex items-center gap-3">
          {isHydrated && currentAccount ? (
            <Link
              href={ROLE_HOME[currentAccount.role]}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-[#F5F1E8] bg-[#253D35] hover:bg-[#192F28] rounded-[10px]"
            >
              <span>Go to {currentAccount.role === 'tenant' ? 'my space' : 'dashboard'}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          ) : (
            <>
              <Link
                href="/login"
                className="text-sm font-medium text-[#292C29] hover:text-[#253D35] px-3 py-2 rounded-[10px] hover:bg-[#E5DFD2]/60"
              >
                Sign in
              </Link>
              <Link
                href="/register"
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-[#F5F1E8] bg-[#253D35] hover:bg-[#192F28] rounded-[10px]"
              >
                <span>Get started</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </>
          )}
        </div>

        <div className="md:hidden flex items-center gap-2">
          <Link
            href={isHydrated && currentAccount ? ROLE_HOME[currentAccount.role] : '/login'}
            className="text-xs font-medium px-3 py-1.5 rounded-[10px] bg-[#E5DFD2] text-[#292C29]"
          >
            {isHydrated && currentAccount ? 'Dashboard' : 'Sign in'}
          </Link>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-[10px] text-[#292C29] hover:bg-[#E5DFD2]"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-b border-[#E5DFD2] bg-[#FAF7F0] px-4 pt-3 pb-5 space-y-2">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2.5 rounded-[10px] text-sm font-medium text-[#292C29] hover:bg-[#E5DFD2]/60"
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-3 border-t border-[#E5DFD2] flex flex-col gap-2">
            {isHydrated && currentAccount ? (
              <Link
                href={ROLE_HOME[currentAccount.role]}
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center py-2.5 text-sm font-medium rounded-[10px] bg-[#253D35] text-[#F5F1E8]"
              >
                Open dashboard
              </Link>
            ) : (
              <>
                <Link
                  href="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center py-2.5 text-sm font-medium rounded-[10px] border border-[#D4CCB9] text-[#292C29] bg-[#F5F1E8]"
                >
                  Sign in
                </Link>
                <Link
                  href="/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center py-2.5 text-sm font-medium rounded-[10px] bg-[#253D35] text-[#F5F1E8]"
                >
                  Create an account
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

export default function Navbar() {
  return (
    <Suspense fallback={<div className="h-16 bg-[#F5F1E8] border-b border-[#E5DFD2]" />}>
      <NavbarContent />
    </Suspense>
  );
}
