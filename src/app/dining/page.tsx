'use client';

import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { TiltCard } from '@/components/TiltCard';

interface DiningItem {
  id: string;
  title: string;
  cuisine: string;
  location: string;
  price: number;
  image: string;
  partnerEmail: string;
  partnerPhone: string;
  description: string;
}

const DINING_LISTINGS: DiningItem[] = [
  {
    id: 'din-1',
    title: 'Royal Mughal Wazwan Feast',
    cuisine: '36-Course Royal Wazwan',
    location: 'Rajbagh / Dal Lake, Srinagar',
    price: 2400,
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1200&auto=format&fit=crop',
    partnerEmail: 'khurshid@grandkaisar.com',
    partnerPhone: '+91 94190 12345',
    description: 'Traditional Kashmiri Wazwan masterclass featuring Rista, Rogan Josh, and Gushtaba.',
  },
  {
    id: 'din-2',
    title: 'Lakeside Shikara Dining & Kahwa',
    cuisine: 'Sunset Tea & Kashmiri Snacks',
    location: 'Dal Lake Floating Market',
    price: 1200,
    image: '/destinations/dal-lake.png',
    partnerEmail: 'khurshid@grandkaisar.com',
    partnerPhone: '+91 94190 12345',
    description: 'Private candlelit Shikara dining with saffron Kehwa and freshly baked Sheermal.',
  },
  {
    id: 'din-3',
    title: 'Gulmarg Alpine Pine Grill',
    cuisine: 'Barbecue & Trout Fish',
    location: 'Gulmarg Gondola Base',
    price: 1800,
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200&auto=format&fit=crop',
    partnerEmail: 'tariq@gundolagulmarg.com',
    partnerPhone: '+91 99065 67890',
    description: 'Fresh Lidder river trout grilled over mountain pine charcoal.',
  }
];

export default function DiningPage() {
  const { user, createBooking } = useAuth();
  const [confirmedBookingId, setConfirmedBookingId] = useState<string | null>(null);
  const [bookedItem, setBookedItem] = useState<DiningItem | null>(null);

  const handleBookNow = (item: DiningItem) => {
    const bk = createBooking({
      listingTitle: item.title,
      category: 'Dining',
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
            Kashmiri Culinary &amp; Wazwan
          </span>
          <h1 className="text-3xl sm:text-5xl font-serif-cm font-normal text-[#111827]">
            Authentic Dining &amp; Wazwan Feasts
          </h1>
          <p className="text-xs sm:text-sm text-gray-600 font-metronome max-w-lg mx-auto">
            Interactive 3D Tilt Showcase • Reserve tables for royal 36-course Wazwan feasts and lakeside Shikara tea.
          </p>
        </div>

        {confirmedBookingId && bookedItem && (
          <div className="mb-12 bg-[#111827] text-white rounded-2xl p-6 sm:p-8 shadow-xl space-y-4 font-metronome">
            <div className="space-y-1">
              <span className="text-[10px] font-mono text-green-400 uppercase tracking-widest">Table Reserved • ID: {confirmedBookingId}</span>
              <h3 className="text-2xl font-serif-cm text-white">{bookedItem.title}</h3>
            </div>
            
            <div className="bg-white/5 border border-white/10 rounded-xl p-4 text-xs space-y-2">
              <p><span className="text-gray-400">Total Price:</span> ₹{bookedItem.price.toLocaleString()}</p>
              <div className="p-3 bg-white/10 rounded-lg text-white font-mono text-xs flex items-center justify-between">
                <span>Restaurant Contact Phone:</span>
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
          {DINING_LISTINGS.map(item => (
            <TiltCard
              key={item.id}
              item={{
                id: item.id,
                title: item.title,
                category: item.cuisine,
                location: item.location,
                price: `₹${item.price.toLocaleString()} / person`,
                image: item.image,
                buttonText: 'Reserve Table →',
                onAction: () => handleBookNow(item),
              }}
            />
          ))}
        </div>

      </div>
    </div>
  );
}
