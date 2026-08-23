'use client';

import React from 'react';
import Link from 'next/link';

export const Footer: React.FC = () => (
  <footer className="bg-[#09090b] text-[#a1a1aa] py-12 border-t border-[#27272a] relative overflow-hidden font-metronome">
    
    {/* Ambient Glowing Purple Glow */}
    <div className="absolute -top-36 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gradient-to-b from-purple-600/15 to-transparent blur-3xl pointer-events-none rounded-full" />

    <div className="max-w-6xl mx-auto px-5 sm:px-8 relative z-10 space-y-10">
      
      {/* Top Kinetic CTA Row */}
      <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 border-b border-[#27272a] gap-6">
        <h2 className="text-3xl sm:text-5xl font-extrabold text-[#fafafa] tracking-tight leading-none font-serif-cm">
          Let's shape Kashmir's <span className="bg-gradient-to-r from-[#a78bfa] to-[#ec4899] bg-clip-text text-transparent">future</span> together.
        </h2>
        <Link
          href="/become-partner"
          className="inline-flex items-center gap-2 bg-[#fafafa] hover:bg-[#a78bfa] text-[#09090b] hover:text-white px-6 py-3 rounded-full font-semibold text-xs transition-all duration-300 transform hover:scale-105 shrink-0 shadow-lg"
        >
          Become Partner &rarr;
        </Link>
      </div>

      {/* Middle Links Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pb-8 border-b border-[#27272a]">
        
        {/* Brand Col */}
        <div className="space-y-3">
          <img src="/logo-dark.png" alt="ALLINGO" className="h-10 w-auto object-contain" />
          <p className="text-xs text-[#a1a1aa] leading-relaxed max-w-xs">
            Everything Kashmir in One Place. Direct bookings with verified local hosts.
          </p>
        </div>

        {/* Index */}
        <div className="space-y-3">
          <h5 className="text-[#fafafa] text-xs font-semibold uppercase tracking-widest">Explore</h5>
          <ul className="space-y-2 text-xs">
            <li><Link href="/stays" className="hover:text-[#fafafa] hover:translate-x-1 transition-all inline-block">Stays &amp; Houseboats</Link></li>
            <li><Link href="/cabs" className="hover:text-[#fafafa] hover:translate-x-1 transition-all inline-block">4x4 Cabs &amp; SUVs</Link></li>
            <li><Link href="/gondola" className="hover:text-[#fafafa] hover:translate-x-1 transition-all inline-block">Gulmarg Gondola</Link></li>
            <li><Link href="/dining" className="hover:text-[#fafafa] hover:translate-x-1 transition-all inline-block">Wazwan Dining</Link></li>
          </ul>
        </div>

        {/* Connect */}
        <div className="space-y-3">
          <h5 className="text-[#fafafa] text-xs font-semibold uppercase tracking-widest">Contact</h5>
          <ul className="space-y-2 text-xs">
            <li><a href="tel:+919797110426" className="hover:text-[#fafafa] hover:translate-x-1 transition-all inline-block">+91 97971 10426</a></li>
            <li><a href="mailto:team.allingo@gmail.com" className="hover:text-[#fafafa] hover:translate-x-1 transition-all inline-block">team.allingo@gmail.com</a></li>
            <li><Link href="/become-partner" className="hover:text-[#fafafa] hover:translate-x-1 transition-all inline-block">Partner Support</Link></li>
          </ul>
        </div>

        {/* Hubs */}
        <div className="space-y-3">
          <h5 className="text-[#fafafa] text-xs font-semibold uppercase tracking-widest">Valley Hubs</h5>
          <ul className="space-y-2 text-xs">
            <li><span className="text-gray-400">Srinagar // Dal Lake</span></li>
            <li><span className="text-gray-400">Gulmarg // Gondola</span></li>
            <li><span className="text-gray-400">Pahalgam // Lidder</span></li>
          </ul>
        </div>

      </div>

      {/* Bottom Status Row */}
      <div className="flex flex-col sm:flex-row items-center justify-between text-xs gap-4">
        <div className="inline-flex items-center gap-2 bg-[#18181b] border border-[#27272a] px-3.5 py-1.5 rounded-full text-[#d4d4d8]">
          <span className="w-2 h-2 rounded-full bg-[#22c55e] shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
          <span>All Kashmir Services Operational</span>
        </div>
        <p>&copy; {new Date().getFullYear()} ALLINGO Travel Technologies Inc. All rights reserved.</p>
      </div>

    </div>
  </footer>
);
