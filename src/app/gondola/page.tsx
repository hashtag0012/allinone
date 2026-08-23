'use client';

import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { TiltCard } from '@/components/TiltCard';

interface GondolaTicket {
  id: string;
  title: string;
  phase: string;
  altitude: string;
  price: number;
  image: string;
  partnerEmail: string;
  partnerPhone: string;
  description: string;
}

const GONDOLA_TICKETS: GondolaTicket[] = [
  {
    id: 'gon-1',
    title: 'Gulmarg Gondola Phase 1 Pass',
    phase: 'Gulmarg → Kongdoori (10,050 ft)',
    altitude: '10,050 ft',
    price: 1450,
    image: '/destinations/gulmarg-gondola.png',
    partnerEmail: 'tariq@gundolagulmarg.com',
    partnerPhone: '+91 99065 67890',
    description: 'Instant ticket pass to Phase 1 pine forests and intermediate station.',
  },
  {
    id: 'gon-2',
    title: 'Gulmarg Gondola Phase 2 Pass',
    phase: 'Kongdoori → Apharwat Peak (13,780 ft)',
    altitude: '13,780 ft',
    price: 1850,
    image: '/destinations/sonamarg.png',
    partnerEmail: 'tariq@gundolagulmarg.com',
    partnerPhone: '+91 99065 67890',
    description: 'Sky-high pass to Apharwat peak slopes for snow sports and glacier views.',
  },
  {
    id: 'gon-3',
    title: 'Combo Phase 1 & Phase 2 Express Pass',
    phase: 'Full Summit Experience',
    altitude: '13,780 ft Summit',
    price: 3000,
    image: 'https://images.unsplash.com/photo-1595815771614-ade9d652a65d?q=80&w=1200&auto=format&fit=crop',
    partnerEmail: 'tariq@gundolagulmarg.com',
    partnerPhone: '+91 99065 67890',
    description: 'Complete round-trip express pass with priority boarding assist.',
  }
];

export default function GondolaPage() {
  const { user, createBooking } = useAuth();
  const [confirmedBookingId, setConfirmedBookingId] = useState<string | null>(null);
  const [bookedItem, setBookedItem] = useState<GondolaTicket | null>(null);

  const handleBookNow = (item: GondolaTicket) => {
    const bk = createBooking({
      listingTitle: item.title,
      category: 'Gondola',
      customerName: user ? user.name : 'Guest Traveler',
      customerEmail: user ? user.email : 'guest@gmail.com',
      partnerEmail: item.partnerEmail,
      partnerPhone: item.partnerPhone,
      amount: item.price,
      commissionAmount: item.price * 0.08,
    });

    setBookedItem(item);
    setConfirmedBookingId(bk.id);
  };

  return (
    <div className="pt-28 pb-24 min-h-screen bg-[#FDFCF8]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">

        <div className="text-center space-y-3 mb-14">
          <span className="text-[11px] font-bold uppercase tracking-widest text-[#5D7052]">
            Gulmarg Cable Car
          </span>
          <h1 className="text-3xl sm:text-5xl font-serif-cm font-normal text-[#111827]">
            Gulmarg Gondola Passes
          </h1>
          <p className="text-xs sm:text-sm text-gray-600 font-metronome max-w-lg mx-auto">
            Interactive 3D Tilt Showcase • Book Phase 1 &amp; Phase 2 Gondola tickets instantly with local verified pass agents.
          </p>
        </div>

        {confirmedBookingId && bookedItem && (
          <div className="mb-12 bg-[#111827] text-white rounded-2xl p-6 sm:p-8 shadow-xl space-y-4 font-metronome">
            <div className="space-y-1">
              <span className="text-[10px] font-mono text-green-400 uppercase tracking-widest">Pass Issued • ID: {confirmedBookingId}</span>
              <h3 className="text-2xl font-serif-cm text-white">{bookedItem.title}</h3>
            </div>
            
            <div className="bg-white/5 border border-white/10 rounded-xl p-4 text-xs space-y-2">
              <p><span className="text-gray-400">Altitude:</span> {bookedItem.altitude}</p>
              <p><span className="text-gray-400">Total Price:</span> ₹{bookedItem.price.toLocaleString()}</p>
              <div className="p-3 bg-white/10 rounded-lg text-white font-mono text-xs flex items-center justify-between">
                <span>Agent Support Phone:</span>
                <span className="font-bold text-green-400">{bookedItem.partnerPhone}</span>
              </div>
            </div>
            
            <button
              onClick={() => setConfirmedBookingId(null)}
              className="bg-white text-black text-xs font-semibold px-6 py-2.5 rounded-full hover:bg-gray-200 transition-colors"
            >
              Close Ticket
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {GONDOLA_TICKETS.map(item => (
            <TiltCard
              key={item.id}
              item={{
                id: item.id,
                title: item.title,
                category: item.altitude,
                location: item.phase,
                price: `₹${item.price.toLocaleString()} / person`,
                image: item.image,
                buttonText: 'Instant Pass Booking →',
                onAction: () => handleBookNow(item),
              }}
            />
          ))}
        </div>

      </div>
    </div>
  );
}
