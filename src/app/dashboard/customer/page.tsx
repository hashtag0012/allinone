'use client';

import React from 'react';
import Link from 'next/link';
import { useMarketplace } from '@/context/MarketplaceContext';
import { Calendar, Star, MapPin, Clock, Users, ArrowRight, Plus } from 'lucide-react';

const STATUS_STYLES: Record<string, string> = {
  pending: 'bg-amber-50 text-amber-700 border-amber-200',
  awaiting_provider: 'bg-orange-50 text-orange-700 border-orange-200',
  accepted: 'bg-blue-50 text-blue-700 border-blue-200',
  confirmed: 'bg-green-50 text-green-700 border-green-200',
  completed: 'bg-[#E6EEE8] text-[#173F32] border-[#173F32]/20',
  rejected: 'bg-red-50 text-red-700 border-red-200',
  cancelled: 'bg-gray-100 text-gray-500 border-gray-200',
};

export default function CustomerDashboardPage() {
  const { currentUser, bookings, updateBookingStatus } = useMarketplace();
  const myBookings = bookings.filter(b => b.customerId === currentUser?.id || b.customerEmail === currentUser?.email);

  return (
    <div className="bg-[#F5F1E8] min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-black text-[#1B1D1B] tracking-tight">My Kashmir trips</h1>
            <p className="text-sm text-[#6F716C] mt-1">Logged in as <strong className="text-[#1B1D1B]">{currentUser?.name}</strong></p>
          </div>
          <Link href="/search" className="flex items-center gap-2 bg-[#173F32] text-white font-bold text-sm px-4 py-2.5 rounded-xl hover:bg-[#2A6048] transition-colors">
            <Plus className="w-4 h-4" />
            Book new service
          </Link>
        </div>

        {myBookings.length === 0 ? (
          <div className="bg-white rounded-2xl border border-[#E1DDD4] p-12 text-center">
            <div className="w-16 h-16 rounded-2xl bg-[#E6EEE8] flex items-center justify-center mx-auto mb-4">
              <Calendar className="w-8 h-8 text-[#173F32]" />
            </div>
            <h3 className="font-bold text-[#1B1D1B] text-lg mb-2">No bookings yet</h3>
            <p className="text-sm text-[#6F716C] mb-5 max-w-xs mx-auto">Search houseboats, 4x4 cabs, Gondola passes, or Shikara rides to start planning your Kashmir trip.</p>
            <Link href="/search" className="bg-[#173F32] text-white font-bold text-sm px-5 py-2.5 rounded-xl hover:bg-[#2A6048] transition-colors">
              Explore Kashmir services
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {myBookings.map(b => (
              <div key={b.id} className="bg-white rounded-2xl border border-[#E1DDD4] overflow-hidden hover:shadow-md transition-shadow">
                <div className="flex flex-col sm:flex-row">
                  <img src={b.listingImage} alt={b.listingTitle} className="w-full sm:w-36 h-36 sm:h-auto object-cover shrink-0" />
                  <div className="flex flex-col sm:flex-row flex-1 p-5 gap-4">
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <span className="text-[10px] font-bold text-[#6F716C] bg-[#F5F1E8] border border-[#E1DDD4] px-2.5 py-1 rounded-full uppercase tracking-wider">{b.category}</span>
                        <span className={`text-[10px] font-bold uppercase px-2.5 py-1 rounded-full border ${STATUS_STYLES[b.bookingStatus] || 'bg-gray-50 text-gray-500 border-gray-200'}`}>
                          {b.bookingStatus.replace('_', ' ')}
                        </span>
                      </div>
                      <h3 className="font-bold text-[#1B1D1B] text-base mb-1">{b.listingTitle}</h3>
                      <p className="text-xs text-[#6F716C] mb-3">by {b.providerName} · Ref: <strong className="text-[#1B1D1B] font-mono">{b.id}</strong></p>
                      <div className="flex flex-wrap gap-3 text-xs text-[#6F716C]">
                        <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5 text-[#D97732]" /> {b.startDate}</span>
                        {b.timeSlot && <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {b.timeSlot}</span>}
                        <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5" /> {b.guestCount} guests</span>
                      </div>
                    </div>
                    <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-3 shrink-0">
                      <div className="text-right">
                        <div className="text-[10px] text-[#6F716C] uppercase font-semibold">Total</div>
                        <div className="text-xl font-black text-[#1B1D1B]">₹{b.customerTotal.toLocaleString('en-IN')}</div>
                        <div className="text-[10px] text-[#6F716C]">{b.paymentStatus.replace('_', ' ')}</div>
                      </div>
                      {!['cancelled','completed','rejected'].includes(b.bookingStatus) && (
                        <button onClick={() => updateBookingStatus(b.id, 'cancelled')} className="text-xs font-semibold text-red-600 hover:text-red-700 border border-red-200 bg-red-50 hover:bg-red-100 px-3 py-1.5 rounded-lg transition-colors">
                          Cancel
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
