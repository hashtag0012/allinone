'use client';

import React from 'react';
import Link from 'next/link';

export default function BecomePartnerPage() {
  return (
    <div className="pt-28 pb-24 min-h-screen bg-[#FDFCF8] text-[#111827] font-metronome">
      <div className="max-w-5xl mx-auto px-6 space-y-16">
        
        {/* Editorial Header CTA Section */}
        <div className="text-center space-y-6 pt-6">
          <div className="inline-flex items-center gap-2 bg-[#5D7052]/10 border border-[#5D7052]/20 px-4 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-widest text-[#5D7052]">
            Kashmir Merchant Network
          </div>

          <h1 className="text-4xl sm:text-7xl font-serif-cm font-normal text-[#111827] leading-tight">
            Grow your Kashmir business with ALLINGO.
          </h1>

          <p className="text-sm sm:text-base text-gray-600 max-w-2xl mx-auto font-light leading-relaxed">
            Reach thousands of Kashmir travelers directly. List your hotel, houseboat, 4x4 snow cabs, Gondola pass agency, or restaurant with zero agency markup fees.
          </p>

          <div className="pt-4">
            <Link
              href="/register-firm"
              className="inline-flex items-center gap-3 bg-[#111827] hover:bg-black text-white text-sm font-semibold px-9 py-4 rounded-full transition-all duration-300 transform hover:scale-105 shadow-xl"
            >
              Register Your Firm Now &rarr;
            </Link>
          </div>
        </div>

        {/* Minimal White Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8 border-t border-[#DED8CF]/60">
          
          <div className="bg-white border border-[#DED8CF]/80 rounded-2xl p-8 space-y-3 shadow-sm hover:shadow-md transition-shadow">
            <span className="text-xs font-mono text-[#5D7052] font-bold uppercase tracking-widest">01 // Reach</span>
            <h3 className="text-xl font-serif-cm text-[#111827]">Direct Traveler Connect</h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              Connect with tourists planning custom itineraries for Srinagar, Gulmarg, Pahalgam, and Sonamarg.
            </p>
          </div>

          <div className="bg-white border border-[#DED8CF]/80 rounded-2xl p-8 space-y-3 shadow-sm hover:shadow-md transition-shadow">
            <span className="text-xs font-mono text-[#C18C5D] font-bold uppercase tracking-widest">02 // Privacy</span>
            <h3 className="text-xl font-serif-cm text-[#111827]">Protected Partner Phone</h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              Your contact details are protected from public scrapers and disclosed strictly after a confirmed booking.
            </p>
          </div>

          <div className="bg-white border border-[#DED8CF]/80 rounded-2xl p-8 space-y-3 shadow-sm hover:shadow-md transition-shadow">
            <span className="text-xs font-mono text-gray-[#111827] font-bold uppercase tracking-widest">03 // Earnings</span>
            <h3 className="text-xl font-serif-cm text-[#111827]">Transparent Settlements</h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              Manage your availability, view customer reservations, and track commission settlements in real-time.
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}
