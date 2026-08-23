'use client';

import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { TiltCard } from '@/components/TiltCard';

interface CabItem {
  id: string;
  title: string;
  vehicle: string;
  route: string;
  price: number;
  image: string;
  partnerEmail: string;
  partnerPhone: string;
}

const CABS_LISTINGS: CabItem[] = [
  {
    id: 'cab-1',
    title: 'Srinagar Airport 4x4 Transfer',
    vehicle: 'Snow 4x4',
    route: 'Srinagar Airport → Gulmarg / Pahalgam',
    price: 3200,
    image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1200&auto=format&fit=crop',
    partnerEmail: 'khurshid@grandkaisar.com',
    partnerPhone: '+91 94190 12345',
  },
  {
    id: 'cab-2',
    title: 'Gulmarg Snow SUV',
    vehicle: 'Innova Crysta',
    route: 'Tangmarg → Gulmarg Gondola Base',
    price: 2500,
    image: '/destinations/gulmarg-gondola.png',
    partnerEmail: 'tariq@gundolagulmarg.com',
    partnerPhone: '+91 99065 67890',
  },
  {
    id: 'cab-3',
    title: 'Sonamarg & Gurez Expedition 4x4',
    vehicle: 'Force Gurkha 4x4',
    route: 'Srinagar → Sonamarg / Gurez Valley',
    price: 5500,
    image: '/destinations/gurez.png',
    partnerEmail: 'khurshid@grandkaisar.com',
    partnerPhone: '+91 94190 12345',
  }
];

export default function CabsPage() {
  const { user, createBooking } = useAuth();
  const [confirmedBookingId, setConfirmedBookingId] = useState<string | null>(null);
  const [bookedItem, setBookedItem] = useState<CabItem | null>(null);

  const handleBookNow = (item: CabItem) => {
    const bk = createBooking({
      listingTitle: item.title,
      category: 'Cabs',
      customerName: user ? user.name : 'Guest Traveler',
      customerEmail: user ? user.email : 'guest@gmail.com',
      partnerEmail: item.partnerEmail,
      partnerPhone: item.partnerPhone,
      amount: item.price,
      commissionAmount: item.price * 0.1,
    });

    setBookedItem(item);
    setConfirmedBookingId(bk.id);
  };

  return (
    <div className="pt-28 pb-24 min-h-screen bg-[#FDFCF8]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">

        <div className="text-center space-y-3 mb-14">
          <span className="text-[11px] font-bold uppercase tracking-widest text-[#5D7052]">
            Kashmir Cabs &amp; Transfers
          </span>
          <h1 className="text-3xl sm:text-5xl font-serif-cm font-normal text-[#111827]">
            4x4 Cabs &amp; Snow SUVs
          </h1>
          <p className="text-xs sm:text-sm text-gray-600 font-metronome max-w-lg mx-auto">
            Interactive 3D Tilt Showcase • Book verified local snow-chain drivers and airport transfers directly.
          </p>
        </div>

        {confirmedBookingId && bookedItem && (
          <div className="mb-12 bg-[#111827] text-white rounded-2xl p-6 sm:p-8 shadow-xl space-y-4 font-metronome">
            <div className="space-y-1">
              <span className="text-[10px] font-mono text-green-400 uppercase tracking-widest">Cab Confirmed • ID: {confirmedBookingId}</span>
              <h3 className="text-2xl font-serif-cm text-white">{bookedItem.title}</h3>
            </div>
            
            <div className="bg-white/5 border border-white/10 rounded-xl p-4 text-xs space-y-2">
              <p><span className="text-gray-400">Route:</span> {bookedItem.route}</p>
              <p><span className="text-gray-400">Total Fare:</span> ₹{bookedItem.price.toLocaleString()}</p>
              <div className="p-3 bg-white/10 rounded-lg text-white font-mono text-xs flex items-center justify-between">
                <span>Driver Contact Phone:</span>
                <span className="font-bold text-green-400">{bookedItem.partnerPhone}</span>
              </div>
            </div>
            
            <button
              onClick={() => setConfirmedBookingId(null)}
              className="bg-white text-black text-xs font-semibold px-6 py-2.5 rounded-full hover:bg-gray-200 transition-colors"
            >
              Close Notice
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {CABS_LISTINGS.map(item => (
            <TiltCard
              key={item.id}
              item={{
                id: item.id,
                title: item.title,
                category: item.vehicle,
                location: item.route,
                price: `₹${item.price.toLocaleString()} / trip`,
                image: item.image,
                buttonText: 'Book 4x4 Cab →',
                onAction: () => handleBookNow(item),
              }}
            />
          ))}
        </div>

      </div>
    </div>
  );
}
