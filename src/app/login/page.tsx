'use client';

import React, { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter, useSearchParams } from 'next/navigation';
import { Eye, EyeOff, ArrowRight, AlertCircle } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { getSafeRedirectPath, ROLE_HOME } from '@/lib/auth';

function LoginFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectParam = searchParams.get('redirect');
  const { login, currentAccount, isHydrated } = useApp();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isHydrated && currentAccount) {
      router.replace(getSafeRedirectPath(redirectParam, currentAccount.role));
    }
  }, [isHydrated, currentAccount, redirectParam, router]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const res = login(email, password);
    if (!res.ok) {
      setError(res.error);
      return;
    }
    const target = getSafeRedirectPath(redirectParam, res.role) || ROLE_HOME[res.role];
    router.replace(target);
  };

  return (
    <main className="min-h-screen bg-[#F5F1E8] text-[#292C29] flex flex-col">
      <header className="max-w-7xl w-full mx-auto px-4 sm:px-8 h-16 flex items-center justify-between border-b border-[#E5DFD2]">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-[10px] overflow-hidden border border-[#E5DFD2] bg-[#FAF7F0]">
            <Image src="/roomsync-logo.webp" alt="RoomSync" width={72} height={72} className="w-full h-full object-contain" />
          </div>
          <span className="font-serif text-xl text-[#292C29]">RoomSync</span>
        </Link>
        <div className="flex items-center gap-4 text-sm">
          <Link href="/register" className="text-[#253D35] font-medium hover:underline underline-offset-4">
            Create account
          </Link>
          <Link href="/" className="text-[#77766E] hover:text-[#292C29]">
            Back to home
          </Link>
        </div>
      </header>

      <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-8 py-10 lg:py-16 grid lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-16 items-center">
        {/* Left editorial column */}
        <section className="space-y-6 hidden lg:block">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#526B5C]">
            Welcome back
          </p>
          <h1 className="font-serif text-4xl xl:text-5xl leading-[1.1] text-[#292C29] max-w-lg">
            Your rooms, enquiries, and roommates in one calm space.
          </h1>
          <p className="text-base text-[#77766E] max-w-md leading-relaxed">
            Sign in as a student, resident, PG manager, owner, or administrator to pick up right where you left off.
          </p>
          <div className="relative h-64 max-w-lg rounded-[12px] overflow-hidden border border-[#E5DFD2]">
            <Image
              src="https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1000&q=80"
              alt="Sunlit student bedroom with study desk"
              fill
              sizes="500px"
              className="object-cover"
            />
          </div>
        </section>

        {/* Right sign-in card */}
        <section className="w-full max-w-md mx-auto">
          <div className="rounded-[12px] border border-[#E5DFD2] bg-[#FAF7F0] p-6 sm:p-8 space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#526B5C]">
                Account access
              </p>
              <h2 className="font-serif text-3xl text-[#292C29] mt-1">Sign in to RoomSync</h2>
              <p className="text-sm text-[#77766E] mt-1">
                Enter your email and password to continue.
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div>
                <label htmlFor="login-email" className="block text-sm font-medium text-[#292C29] mb-1.5">
                  Email address
                </label>
                <input
                  id="login-email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="you@example.com"
                  className="w-full rounded-[10px] bg-[#F5F1E8] border border-[#D4CCB9] px-3.5 py-2.5 text-sm text-[#292C29] focus:border-[#253D35] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="login-password" className="block text-sm font-medium text-[#292C29] mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    required
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="Enter your password"
                    className="w-full rounded-[10px] bg-[#F5F1E8] border border-[#D4CCB9] px-3.5 py-2.5 pr-11 text-sm text-[#292C29] focus:border-[#253D35] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#77766E] hover:text-[#292C29] p-1"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {error && (
                <div
                  role="alert"
                  className="flex items-start gap-2 rounded-[10px] border border-[#A64B3A]/40 bg-[#F5E9E2] px-3.5 py-2.5 text-sm text-[#7E3122]"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{error}</span>
                </div>
              )}

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 bg-[#253D35] hover:bg-[#192F28] text-[#F5F1E8] rounded-[10px] py-3 text-sm font-medium"
              >
                <span>Sign in</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            <div className="pt-4 border-t border-[#E5DFD2] space-y-2 text-xs text-[#77766E]">
              <p>
                New to RoomSync?{' '}
                <Link href="/register" className="text-[#253D35] font-semibold hover:underline underline-offset-2">
                  Create an account
                </Link>
              </p>
              <p>
                Looking for roommates first?{' '}
                <Link href="/onboarding" className="text-[#526B5C] font-medium hover:underline underline-offset-2">
                  Set your living preferences
                </Link>
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F5F1E8] flex items-center justify-center text-sm text-[#77766E]">
          Loading sign in…
        </div>
      }
    >
      <LoginFormContent />
    </Suspense>
  );
}
