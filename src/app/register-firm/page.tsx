'use client';

import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import Link from 'next/link';

export default function RegisterFirmPage() {
  const { user, submitPartnerRequest } = useAuth();
  const [submitted, setSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    userName: user ? user.name : '',
    userEmail: user ? user.email : '',
    phone: '',
    firmName: '',
    firmType: 'hotel' as 'hotel' | 'gondola' | 'restaurant' | 'cab' | 'activities',
    address: '',
    description: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.phone || !formData.firmName || !formData.address) return;

    submitPartnerRequest({
      userName: formData.userName || 'Partner Host',
      userEmail: formData.userEmail || 'host@allingo.com',
      phone: formData.phone,
      firmName: formData.firmName,
      firmType: formData.firmType,
      address: formData.address,
      description: formData.description || 'Verified service provider on ALLINGO.',
    });

    setSubmitted(true);
  };

  return (
    <div className="pt-28 pb-24 min-h-screen bg-[#FDFCF8] text-[#111827]">
      <div className="max-w-2xl mx-auto px-6">
        
        {/* Editorial Header */}
        <div className="text-center space-y-3 mb-10">
          <span className="text-[11px] font-bold uppercase tracking-widest text-[#5D7052]">
            Partner Program
          </span>
          <h1 className="text-3xl sm:text-5xl font-serif-cm font-normal text-[#111827]">
            Register Your Firm
          </h1>
          <p className="text-xs text-gray-500 font-metronome">
            Join the ALLINGO network. Direct bookings with zero agency markups.
          </p>
        </div>

        {submitted ? (
          <div className="bg-white border border-[#DED8CF]/60 rounded-2xl p-8 sm:p-10 text-center space-y-6 shadow-sm">
            <h2 className="text-2xl font-serif-cm font-normal text-[#111827]">
              Application Submitted
            </h2>
            <p className="text-xs text-gray-600 font-metronome leading-relaxed max-w-md mx-auto">
              Your firm details for <strong className="text-black">{formData.firmName}</strong> have been logged. The ALLINGO administration team will review your application.
            </p>
            <div className="pt-2">
              <Link
                href="/"
                className="bg-[#111827] hover:bg-black text-white text-xs font-semibold px-8 py-3 rounded-full transition-all inline-block"
              >
                Return to Homepage
              </Link>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="bg-white border border-[#DED8CF]/60 rounded-2xl p-8 sm:p-10 shadow-sm space-y-6">
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 block mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={formData.userName}
                  onChange={e => setFormData({ ...formData, userName: e.target.value })}
                  placeholder="e.g. Khurshid Ahmed"
                  className="w-full bg-[#FDFCF8] border border-[#DED8CF] rounded-lg px-3.5 py-2.5 text-xs text-[#111827] focus:outline-none focus:border-[#111827]"
                />
              </div>
              <div>
                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 block mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={formData.userEmail}
                  onChange={e => setFormData({ ...formData, userEmail: e.target.value })}
                  placeholder="e.g. host@gmail.com"
                  className="w-full bg-[#FDFCF8] border border-[#DED8CF] rounded-lg px-3.5 py-2.5 text-xs text-[#111827] focus:outline-none focus:border-[#111827]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 block mb-1">
                  Firm Name
                </label>
                <input
                  type="text"
                  required
                  value={formData.firmName}
                  onChange={e => setFormData({ ...formData, firmName: e.target.value })}
                  placeholder="e.g. Hotel Grand Kaisar"
                  className="w-full bg-[#FDFCF8] border border-[#DED8CF] rounded-lg px-3.5 py-2.5 text-xs text-[#111827] focus:outline-none focus:border-[#111827]"
                />
              </div>
              <div>
                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 block mb-1">
                  Service Category
                </label>
                <select
                  value={formData.firmType}
                  onChange={e => setFormData({ ...formData, firmType: e.target.value as any })}
                  className="w-full bg-[#FDFCF8] border border-[#DED8CF] rounded-lg px-3.5 py-2.5 text-xs text-[#111827] focus:outline-none focus:border-[#111827]"
                >
                  <option value="hotel">Stays &amp; Hotels</option>
                  <option value="cab">Cabs &amp; Transfers</option>
                  <option value="gondola">Gondola Passes</option>
                  <option value="restaurant">Dining &amp; Wazwan</option>
                  <option value="activities">Activities &amp; Tours</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 block mb-1">
                Contact Phone
              </label>
              <input
                type="tel"
                required
                value={formData.phone}
                onChange={e => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+91 97970 12345"
                className="w-full bg-[#FDFCF8] border border-[#DED8CF] rounded-lg px-3.5 py-2.5 text-xs text-[#111827] focus:outline-none focus:border-[#111827]"
              />
            </div>

            <div>
              <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 block mb-1">
                Location Address
              </label>
              <input
                type="text"
                required
                value={formData.address}
                onChange={e => setFormData({ ...formData, address: e.target.value })}
                placeholder="e.g. Rajbagh, Srinagar"
                className="w-full bg-[#FDFCF8] border border-[#DED8CF] rounded-lg px-3.5 py-2.5 text-xs text-[#111827] focus:outline-none focus:border-[#111827]"
              />
            </div>

            <div>
              <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 block mb-1">
                Brief Description
              </label>
              <textarea
                rows={3}
                value={formData.description}
                onChange={e => setFormData({ ...formData, description: e.target.value })}
                placeholder="Overview of your services..."
                className="w-full bg-[#FDFCF8] border border-[#DED8CF] rounded-lg px-3.5 py-2.5 text-xs text-[#111827] focus:outline-none focus:border-[#111827]"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="w-full bg-[#111827] hover:bg-black text-white text-xs font-semibold py-3.5 rounded-full transition-all shadow-md"
              >
                Submit Registration Request
              </button>
            </div>

          </form>
        )}

      </div>
    </div>
  );
}
