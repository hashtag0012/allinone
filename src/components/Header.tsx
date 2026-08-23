'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Compass, Menu, X, User, LogOut, Shield } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { AuthModal } from '@/components/AuthModal';

const NAV_LINKS = [
  { label: 'Stays',       href: '/stays' },
  { label: 'Cabs',        href: '/cabs' },
  { label: 'Gondola',     href: '/gondola' },
  { label: 'Dining',      href: '/dining' },
  { label: 'Activities',  href: '/activities' },
];

export function Header() {
  const { user, logout } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin');
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/96 backdrop-blur-md shadow-[0_1px_0_0_#DED8CF]'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="flex items-center justify-between h-[62px]">

            {/* ── Logo ─────────────────────────────────────── */}
            <Link href="/" className="flex items-center gap-2 shrink-0">
              <img src="/logo.png" alt="Allingo" className="h-12 w-auto object-contain py-1" />
            </Link>

            {/* ── Center nav ───────────────────────────────── */}
            <nav className="hidden md:flex items-center gap-0.5">
              {NAV_LINKS.map(({ label, href }) => (
                <Link
                  key={label}
                  href={href}
                  className="text-[13.5px] font-medium text-[#374151] hover:text-[#111827] px-4 py-2 rounded-full hover:bg-[#F0EBE5]/80 transition-colors"
                >
                  {label}
                </Link>
              ))}
            </nav>

            {/* ── Right CTAs ───────────────────────────────── */}
            <div className="hidden md:flex items-center gap-2 shrink-0">
              <Link
                href="/become-partner"
                className="text-[13px] font-medium text-[#374151] hover:text-[#111827] px-3 py-2 transition-colors"
              >
                Become Partner
              </Link>

              {user ? (
                <div className="relative">
                  <button
                    onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                    className="flex items-center gap-2 bg-[#F0EBE5] hover:bg-[#E6DCCD] px-3 py-1.5 rounded-full border border-[#DED8CF] transition-colors"
                  >
                    <img src={user.avatar} alt={user.name} className="w-6 h-6 rounded-full bg-white" />
                    <span className="text-xs font-semibold text-[#111827]">{user.name.split(' ')[0]}</span>
                    <span className={`text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full text-white ${
                      user.role === 'admin' ? 'bg-red-600' : user.role === 'partner' ? 'bg-[#5D7052]' : 'bg-gray-600'
                    }`}>
                      {user.role}
                    </span>
                  </button>

                  {userDropdownOpen && (
                    <div className="absolute right-0 mt-2 w-52 bg-[#111827] text-white rounded-2xl p-2 shadow-2xl border border-white/10 z-50 text-xs space-y-1">
                      <div className="px-3 py-2 border-b border-white/10">
                        <p className="font-semibold text-white truncate">{user.name}</p>
                        <p className="text-[10px] text-gray-400 truncate">{user.email}</p>
                      </div>
                      
                      {user.role === 'admin' && (
                        <Link
                          href="/dashboard/admin"
                          onClick={() => setUserDropdownOpen(false)}
                          className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-white/10 text-red-400 font-medium"
                        >
                          <Shield className="w-3.5 h-3.5" /> Admin Panel
                        </Link>
                      )}
                      
                      {user.role === 'partner' && (
                        <Link
                          href="/dashboard/partner"
                          onClick={() => setUserDropdownOpen(false)}
                          className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-white/10 text-green-400 font-medium"
                        >
                          <User className="w-3.5 h-3.5" /> Partner Portal
                        </Link>
                      )}

                      <Link
                        href="/dashboard/customer"
                        onClick={() => setUserDropdownOpen(false)}
                        className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-white/10 text-gray-200"
                      >
                        <User className="w-3.5 h-3.5" /> My Bookings
                      </Link>

                      <button
                        onClick={() => {
                          logout();
                          setUserDropdownOpen(false);
                        }}
                        className="w-full text-left flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-red-500/20 text-red-400 transition-colors"
                      >
                        <LogOut className="w-3.5 h-3.5" /> Sign Out
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      setAuthMode('signin');
                      setAuthModalOpen(true);
                    }}
                    className="text-[13px] font-semibold text-[#374151] hover:text-[#111827] px-3.5 py-2 transition-colors"
                  >
                    Sign In
                  </button>
                  <button
                    onClick={() => {
                      setAuthMode('signup');
                      setAuthModalOpen(true);
                    }}
                    className="bg-[#111827] hover:bg-black text-white text-[13px] font-semibold px-5 py-2 rounded-full transition-all shadow-md hover:scale-105"
                  >
                    Sign Up
                  </button>
                </div>
              )}
            </div>

            {/* ── Mobile hamburger ─────────────────────────── */}
            <button
              onClick={() => setOpen(o => !o)}
              className="md:hidden p-2 rounded-lg hover:bg-[#F0EBE5] transition-colors"
              aria-label="Toggle menu"
            >
              {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* ── Mobile drawer ────────────────────────────────── */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ${
            open ? 'max-h-96 border-t border-[#DED8CF]/60' : 'max-h-0'
          } bg-white`}
        >
          <div className="px-5 py-4 flex flex-col gap-1">
            {NAV_LINKS.map(({ label, href }) => (
              <Link
                key={label}
                href={href}
                onClick={() => setOpen(false)}
                className="text-[14px] font-medium text-[#374151] py-2.5 border-b border-[#F0EBE5] last:border-0"
              >
                {label}
              </Link>
            ))}
            <div className="pt-3">
              {user ? (
                <button
                  onClick={() => {
                    logout();
                    setOpen(false);
                  }}
                  className="w-full text-left font-semibold text-red-600 text-sm py-2"
                >
                  Sign Out ({user.name})
                </button>
              ) : (
                <button
                  onClick={() => {
                    setAuthModalOpen(true);
                    setOpen(false);
                  }}
                  className="w-full bg-[#111827] text-white font-semibold text-sm py-2.5 rounded-full"
                >
                  Sign in
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      <AuthModal isOpen={authModalOpen} onClose={() => setAuthModalOpen(false)} initialMode={authMode} />
    </>
  );
}
