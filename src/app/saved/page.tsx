'use client';

import React from 'react';
import Link from 'next/link';
import { useMarketplace } from '@/context/MarketplaceContext';
import { ListingCard } from '@/components/ListingCard';
import { Heart, Search } from 'lucide-react';

export default function SavedPage() {
  const { listings, savedListingIds } = useMarketplace();
  const saved = listings.filter(l => savedListingIds.includes(l.id));

  return (
    <div className="bg-[#F5F1E8] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-xl bg-[#E6EEE8] flex items-center justify-center">
            <Heart className="w-5 h-5 text-[#173F32]" />
          </div>
          <div>
            <h1 className="text-2xl font-black text-[#1B1D1B] tracking-tight">Saved wishlist</h1>
            <p className="text-sm text-[#6F716C]">{saved.length} saved service{saved.length !== 1 ? 's' : ''}</p>
          </div>
        </div>

        {saved.length === 0 ? (
          <div className="bg-white rounded-2xl border border-[#E1DDD4] p-12 text-center">
            <Heart className="w-10 h-10 text-[#E1DDD4] mx-auto mb-3" />
            <h3 className="font-bold text-[#1B1D1B] text-base mb-2">Nothing saved yet</h3>
            <p className="text-sm text-[#6F716C] mb-5 max-w-xs mx-auto">Tap the heart icon on any listing to save it for later comparison.</p>
            <Link href="/search" className="flex items-center gap-2 bg-[#173F32] text-white font-bold text-sm px-5 py-2.5 rounded-xl hover:bg-[#2A6048] transition-colors w-fit mx-auto">
              <Search className="w-4 h-4" />
              Browse Kashmir services
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {saved.map(l => <ListingCard key={l.id} listing={l} />)}
          </div>
        )}
      </div>
    </div>
  );
}
