'use client';

import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { TiltCard } from '@/components/TiltCard';

interface ActivityItem {
  id: string;
  title: string;
  category: string;
  location: string;
  price: number;
  image: string;
  partnerEmail: string;
  partnerPhone: string;
  description: string;
}

const ACTIVITIES_LISTINGS: ActivityItem[] = [
  {
    id: 'act-1',
    title: 'Sunset Shikara Ride on Dal Lake',
    category: 'Water Experience',
    location: 'Dal Lake Gat 1-7, Srinagar',
    price: 950,
    image: '/destinations/dal-lake.png',
    partnerEmail: 'khurshid@grandkaisar.com',
    partnerPhone: '+91 94190 12345',
    description: '1.5-hour peaceful Shikara ride through floating lotus gardens and historic houseboats.',
  },
  {
    id: 'act-2',
    title: 'Thajiwas Glacier Pony Trek',
    category: 'Alpine Adventure',
    location: 'Sonamarg • Thajiwas Glacier',
    price: 1500,
    image: '/destinations/sonamarg.png',
    partnerEmail: 'khurshid@grandkaisar.com',
    partnerPhone: '+91 94190 12345',
    description: 'Guided pony ride to Sonamarg snowfields, glacial streams, and pine trails.',
  },
  {
    id: 'act-3',
    title: 'Nishat & Shalimar Royal Heritage Walk',
    category: 'Mughal Heritage',
    location: 'Zabarwan Range, Srinagar',
    price: 800,
    image: '/destinations/nishat-bagh.jpg',
    partnerEmail: 'tariq@gundolagulmarg.com',
    partnerPhone: '+91 99065 67890',
    description: 'Guided architectural tour through 12 terraced Mughal water gardens.',
  }
];

export default function ActivitiesPage() {
  const { user, createBooking } = useAuth();
  const [confirmedBookingId, setConfirmedBookingId] = useState<string | null>(null);
  const [bookedItem, setBookedItem] = useState<ActivityItem | null>(null);

  const handleBookNow = (item: ActivityItem) => {
    const bk = createBooking({
      listingTitle: item.title,
      category: 'Activities',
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
            Kashmir Experiences &amp; Adventures
          </span>
          <h1 className="text-3xl sm:text-5xl font-serif-cm font-normal text-[#111827]">
            Curated Kashmir Experiences
          </h1>
          <p className="text-xs sm:text-sm text-gray-600 font-metronome max-w-lg mx-auto">
            Interactive 3D Tilt Showcase • Book Shikara rides, glacier treks, and Mughal garden tours directly with local hosts.
          </p>
        </div>

        {confirmedBookingId && bookedItem && (
          <div className="mb-12 bg-[#111827] text-white rounded-2xl p-6 sm:p-8 shadow-xl space-y-4 font-metronome">
            <div className="space-y-1">
              <span className="text-[10px] font-mono text-green-400 uppercase tracking-widest">Experience Reserved • ID: {confirmedBookingId}</span>
              <h3 className="text-2xl font-serif-cm text-white">{bookedItem.title}</h3>
            </div>
            
            <div className="bg-white/5 border border-white/10 rounded-xl p-4 text-xs space-y-2">
              <p><span className="text-gray-400">Total Price:</span> ₹{bookedItem.price.toLocaleString()}</p>
              <div className="p-3 bg-white/10 rounded-lg text-white font-mono text-xs flex items-center justify-between">
                <span>Host Contact Phone:</span>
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
          {ACTIVITIES_LISTINGS.map(item => (
            <TiltCard
              key={item.id}
              item={{
                id: item.id,
                title: item.title,
                category: item.category,
                location: item.location,
                price: `₹${item.price.toLocaleString()} / person`,
                image: item.image,
                buttonText: 'Book Experience →',
                onAction: () => handleBookNow(item),
              }}
            />
          ))}
        </div>

      </div>
    </div>
  );
}
