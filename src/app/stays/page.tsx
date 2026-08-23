'use client';

import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { TiltCard } from '@/components/TiltCard';

interface ListingItem {
  id: string;
  title: string;
  category: string;
  location: string;
  price: number;
  image: string;
  partnerEmail: string;
  partnerPhone: string;
  description: string;
  objectPosition?: string;
  imageScale?: number;
}

const STAYS_LISTINGS: ListingItem[] = [
  {
    id: 'stay-1',
    title: 'Apple Haven Resort',
    category: 'Heritage Stay',
    location: 'Tangmarg Road, Gulmarg',
    price: 7500,
    image: '/destinations/apple-haven.jpg',
    partnerEmail: 'sajad@applehaven.com',
    partnerPhone: '+91 97970 99887',
    objectPosition: 'center 30%',
    description: 'Boutique alpine eco-cottage surrounded by green apple orchards.',
  },
  {
    id: 'stay-2',
    title: 'Hotel Grand Boulevard',
    category: 'Luxury Lodge',
    location: 'Boulevard Road, Dal Lake, Srinagar',
    price: 14200,
    image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2b/4b/86/e5/caption.jpg?w=1000&h=-1&s=1',
    partnerEmail: 'khurshid@grandkaisar.com',
    partnerPhone: '+91 94190 12345',
    objectPosition: 'center 30%',
    description: 'Luxury 4-star lakeview property facing Dal Lake.',
  },
  {
    id: 'stay-3',
    title: 'Betaab Pine Cottage',
    category: 'Nature Escapes',
    location: 'Pahalgam • Lidder River',
    price: 9800,
    image: 'https://lh3.googleusercontent.com/gps-cs-s/AHRPTWnZ8bzdT7K_ZrXQQvlgxnu2cbNW5-DDGdRXVGP0RwQqXfLOfOwCT160E5XwE6j_QtJJQPzx35J2Tgx2OuYB4vz3CvzBVKKMHasp939NvZW95i-Ps38IGgyTiECPN8L25WElg0qsSA=s680-w680-h510',
    partnerEmail: 'tariq@gundolagulmarg.com',
    partnerPhone: '+91 99065 67890',
    objectPosition: 'center center',
    imageScale: 0.82,
    description: 'Authentic wooden pine cottage overlooking Lidder river streams.',
  },
  {
    id: 'stay-4',
    title: 'Royal Houseboat Dal Lake',
    category: 'Heritage Stay',
    location: 'Gat 7, Dal Lake, Srinagar',
    price: 8500,
    image: '/destinations/dal-lake.png',
    partnerEmail: 'khurshid@grandkaisar.com',
    partnerPhone: '+91 94190 12345',
    description: 'Hand-carved cedar houseboat with private shikara transfers.',
  }
];

export default function StaysPage() {
  const { user, createBooking } = useAuth();
  const [confirmedBookingId, setConfirmedBookingId] = useState<string | null>(null);
  const [bookedItem, setBookedItem] = useState<ListingItem | null>(null);

  const handleBookNow = (item: ListingItem) => {
    const bk = createBooking({
      listingTitle: item.title,
      category: 'Stays',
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

        {/* Editorial Header */}
        <div className="text-center space-y-3 mb-14">
          <span className="text-[11px] font-bold uppercase tracking-widest text-[#5D7052]">
            Kashmir Heritage &amp; Lodges
          </span>
          <h1 className="text-3xl sm:text-5xl font-serif-cm font-normal text-[#111827]">
            Handpicked Stays in Kashmir
          </h1>
          <p className="text-xs sm:text-sm text-gray-600 font-metronome max-w-lg mx-auto">
            Interactive 3D Tilt Showcase • Book directly with verified Dal Lake houseboat owners &amp; alpine resorts.
          </p>
        </div>

        {/* Confirmation Banner */}
        {confirmedBookingId && bookedItem && (
          <div className="mb-12 bg-[#111827] text-white rounded-2xl p-6 sm:p-8 shadow-xl space-y-4 font-metronome">
            <div className="space-y-1">
              <span className="text-[10px] font-mono text-green-400 uppercase tracking-widest">Reservation Confirmed • ID: {confirmedBookingId}</span>
              <h3 className="text-2xl font-serif-cm text-white">{bookedItem.title}</h3>
            </div>
            
            <div className="bg-white/5 border border-white/10 rounded-xl p-4 text-xs space-y-2">
              <p><span className="text-gray-400">Total Fare:</span> ₹{bookedItem.price.toLocaleString()}</p>
              <div className="p-3 bg-white/10 rounded-lg text-white font-mono text-xs flex items-center justify-between">
                <span>Disclosed Partner Phone:</span>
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

        {/* 3D Tilt Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {STAYS_LISTINGS.map(item => (
            <TiltCard
              key={item.id}
              item={{
                id: item.id,
                title: item.title,
                category: item.category,
                location: item.location,
                price: `₹${item.price.toLocaleString()} / night`,
                image: item.image,
                objectPosition: item.objectPosition,
                imageScale: item.imageScale,
                buttonText: 'Reserve Stay →',
                onAction: () => handleBookNow(item),
              }}
            />
          ))}
        </div>

      </div>
    </div>
  );
}
