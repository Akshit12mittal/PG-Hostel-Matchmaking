'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff, ArrowRight, AlertCircle } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { ROLE_HOME, validatePasswordForRegistration } from '@/lib/auth';

export default function RegisterPage() {
  const router = useRouter();
  const { registerAccount, currentAccount, isHydrated } = useApp();

  const [role, setRole] = useState<'tenant' | 'owner'>('tenant');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [collegeOrWorkplace, setCollegeOrWorkplace] = useState('');
  const [city, setCity] = useState('Chandigarh');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isHydrated && currentAccount) {
      router.replace(ROLE_HOME[currentAccount.role]);
    }
  }, [isHydrated, currentAccount, router]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const passErr = validatePasswordForRegistration(password);
    if (passErr) {
      setError(passErr);
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    const res = registerAccount({
      role,
      name,
      email,
      phone,
      password,
      collegeOrWorkplace,
      city,
    });

    if (!res.ok) {
      setError(res.error);
      return;
    }

    if (res.role === 'tenant') {
      router.replace('/onboarding');
    } else {
      router.replace('/owner/dashboard');
    }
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
          <Link href="/login" className="text-[#253D35] font-medium hover:underline underline-offset-4">
            Sign in
          </Link>
          <Link href="/" className="text-[#77766E] hover:text-[#292C29]">
            Back to home
          </Link>
        </div>
      </header>

      <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-8 py-10 lg:py-14 grid lg:grid-cols-[0.9fr_1.1fr] gap-10 lg:gap-16 items-start">
        <section className="space-y-6 hidden lg:block lg:sticky lg:top-10">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#526B5C]">
            Join RoomSync
          </p>
          <h1 className="font-serif text-4xl xl:text-5xl leading-[1.1] text-[#292C29]">
            Start with your habits, not just a floor plan.
          </h1>
          <p className="text-base text-[#77766E] leading-relaxed">
            Whether you are moving near campus for a new semester or managing a student PG, create your account to access your workspace.
          </p>
          <div className="rounded-[12px] border border-[#E5DFD2] bg-[#FAF7F0] p-5 space-y-3 text-sm">
            <p className="font-semibold text-[#292C29]">What happens next?</p>
            <ul className="space-y-2 text-[#77766E] text-xs leading-relaxed">
              <li>• <strong className="text-[#292C29]">Students:</strong> Set your budget, campus distance, and daily habits to see compatible rooms and roommates.</li>
              <li>• <strong className="text-[#292C29]">PG Owners:</strong> List your properties, manage vacant beds, assign managers, and review enquiries.</li>
            </ul>
          </div>
        </section>

        <section className="w-full max-w-xl mx-auto">
          <div className="rounded-[12px] border border-[#E5DFD2] bg-[#FAF7F0] p-6 sm:p-8 space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#526B5C]">
                Create account
              </p>
              <h2 className="font-serif text-3xl text-[#292C29] mt-1">Sign up for RoomSync</h2>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {/* Role selector */}
              <div>
                <span className="block text-sm font-medium text-[#292C29] mb-2">
                  I am joining as a
                </span>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setRole('tenant')}
                    className={`p-3 rounded-[10px] border text-left transition-colors ${
                      role === 'tenant'
                        ? 'bg-[#253D35] text-[#F5F1E8] border-[#253D35]'
                        : 'bg-[#F5F1E8] text-[#292C29] border-[#D4CCB9] hover:bg-[#E5DFD2]'
                    }`}
                  >
                    <span className="text-sm font-medium block">Student / Tenant</span>
                    <span className={`text-xs block mt-0.5 ${role === 'tenant' ? 'text-[#E5DFD2]/85' : 'text-[#77766E]'}`}>
                      Find a PG &amp; roommate
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setRole('owner')}
                    className={`p-3 rounded-[10px] border text-left transition-colors ${
                      role === 'owner'
                        ? 'bg-[#253D35] text-[#F5F1E8] border-[#253D35]'
                        : 'bg-[#F5F1E8] text-[#292C29] border-[#D4CCB9] hover:bg-[#E5DFD2]'
                    }`}
                  >
                    <span className="text-sm font-medium block">PG Owner</span>
                    <span className={`text-xs block mt-0.5 ${role === 'owner' ? 'text-[#E5DFD2]/85' : 'text-[#77766E]'}`}>
                      List &amp; manage properties
                    </span>
                  </button>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="reg-name" className="block text-sm font-medium text-[#292C29] mb-1.5">
                    Full name
                  </label>
                  <input
                    id="reg-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="e.g. Ananya Verma"
                    className="w-full rounded-[10px] bg-[#F5F1E8] border border-[#D4CCB9] px-3.5 py-2.5 text-sm text-[#292C29] focus:border-[#253D35] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="reg-phone" className="block text-sm font-medium text-[#292C29] mb-1.5">
                    Phone number
                  </label>
                  <input
                    id="reg-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="+91 98765 43210"
                    className="w-full rounded-[10px] bg-[#F5F1E8] border border-[#D4CCB9] px-3.5 py-2.5 text-sm text-[#292C29] focus:border-[#253D35] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="reg-email" className="block text-sm font-medium text-[#292C29] mb-1.5">
                  Email address
                </label>
                <input
                  id="reg-email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="you@university.edu"
                  className="w-full rounded-[10px] bg-[#F5F1E8] border border-[#D4CCB9] px-3.5 py-2.5 text-sm text-[#292C29] focus:border-[#253D35] focus:outline-none"
                />
              </div>

              {role === 'tenant' && (
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="reg-college" className="block text-sm font-medium text-[#292C29] mb-1.5">
                      College or workplace
                    </label>
                    <input
                      id="reg-college"
                      type="text"
                      value={collegeOrWorkplace}
                      onChange={(e) => setCollegeOrWorkplace(e.target.value)}
                      placeholder="e.g. Panjab University (PU)"
                      className="w-full rounded-[10px] bg-[#F5F1E8] border border-[#D4CCB9] px-3.5 py-2.5 text-sm text-[#292C29] focus:border-[#253D35] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="reg-city" className="block text-sm font-medium text-[#292C29] mb-1.5">
                      City
                    </label>
                    <input
                      id="reg-city"
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="Chandigarh"
                      className="w-full rounded-[10px] bg-[#F5F1E8] border border-[#D4CCB9] px-3.5 py-2.5 text-sm text-[#292C29] focus:border-[#253D35] focus:outline-none"
                    />
                  </div>
                </div>
              )}

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="reg-password" className="block text-sm font-medium text-[#292C29] mb-1.5">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      id="reg-password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="new-password"
                      required
                      minLength={6}
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        if (error) setError('');
                      }}
                      placeholder="At least 6 characters"
                      className="w-full rounded-[10px] bg-[#F5F1E8] border border-[#D4CCB9] px-3.5 py-2.5 pr-10 text-sm text-[#292C29] focus:border-[#253D35] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#77766E] hover:text-[#292C29] p-1"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
                <div>
                  <label htmlFor="reg-confirm" className="block text-sm font-medium text-[#292C29] mb-1.5">
                    Confirm password
                  </label>
                  <input
                    id="reg-confirm"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    required
                    value={confirmPassword}
                    onChange={(e) => {
                      setConfirmPassword(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="Repeat password"
                    className="w-full rounded-[10px] bg-[#F5F1E8] border border-[#D4CCB9] px-3.5 py-2.5 text-sm text-[#292C29] focus:border-[#253D35] focus:outline-none"
                  />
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
                <span>{role === 'tenant' ? 'Create account & set preferences' : 'Create owner account'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            <p className="pt-4 border-t border-[#E5DFD2] text-xs text-[#77766E] text-center">
              Already have an account?{' '}
              <Link href="/login" className="text-[#253D35] font-semibold hover:underline underline-offset-2">
                Sign in
              </Link>
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
