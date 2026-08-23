'use client';

import React from 'react';
import Link from 'next/link';
import { Listing } from '@/types';
import { Star, MapPin, Heart, ArrowRight, ShieldCheck, Hotel, Car, Ticket, UtensilsCrossed, Mountain, Package } from 'lucide-react';
import { useMarketplace } from '@/context/MarketplaceContext';

const CAT_ICONS: Record<string, any> = {
  Stays: Hotel,
  Cabs: Car,
  Tickets: Ticket,
  Food: UtensilsCrossed,
  Activities: Mountain,
  Packages: Package,
};

interface Props {
  listing: Listing;
}

export const ListingCard: React.FC<Props> = ({ listing }) => {
  const { savedListingIds, toggleSaveListing } = useMarketplace();
  const isSaved = savedListingIds.includes(listing.id);
  const CategoryIcon = CAT_ICONS[listing.category] || Hotel;

  return (
    <div className="bg-[#FEFEFA] rounded-[2rem] border border-[#DED8CF]/50 shadow-soft hover-shadow transition-all duration-300 flex flex-col justify-between overflow-hidden group">
      
      {/* Image Container */}
      <div className="relative aspect-[4/3] overflow-hidden bg-[#F0EBE5]">
        <img
          src={listing.images[0]}
          alt={listing.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          loading="lazy"
        />

        {/* Category Badge */}
        <span className="absolute top-4 left-4 text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-md text-[#2C2C24] shadow-sm flex items-center gap-1.5">
          <CategoryIcon className="w-3.5 h-3.5 text-[#5D7052]" />
          {listing.subCategory}
        </span>

        {/* Wishlist Button */}
        <button
          onClick={e => { e.preventDefault(); toggleSaveListing(listing.id); }}
          className={`absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 shadow-sm ${
            isSaved ? 'bg-[#C18C5D] text-white' : 'bg-white/80 hover:bg-white text-[#2C2C24] hover:text-[#C18C5D]'
          }`}
        >
          <Heart className={`w-4 h-4 ${isSaved ? 'fill-white' : ''}`} />
        </button>

        {/* Verified Badge */}
        {listing.isVerified && (
          <div className="absolute bottom-4 left-4 flex items-center gap-1 bg-white/95 text-[#5D7052] text-[10px] font-bold px-2.5 py-1 rounded-full shadow-sm">
            <ShieldCheck className="w-3.5 h-3.5" />
            Verified Partner
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col justify-between flex-1">
        <div>
          <div className="flex items-center justify-between gap-2 mb-2">
            <div className="flex items-center gap-1 text-[#78786C] text-xs font-semibold">
              <MapPin className="w-3.5 h-3.5 text-[#C18C5D] shrink-0" />
              <span>{listing.destination}</span>
            </div>
            <div className="flex items-center gap-1 shrink-0 bg-[#F0EBE5] px-2 py-0.5 rounded-full">
              <Star className="w-3.5 h-3.5 fill-[#C18C5D] text-[#C18C5D]" />
              <span className="text-xs font-bold text-[#2C2C24]">{listing.rating}</span>
              <span className="text-[10px] text-[#78786C]">({listing.reviewCount})</span>
            </div>
          </div>

          <h3 className="serif text-xl font-bold text-[#2C2C24] leading-snug mb-2 line-clamp-2 group-hover:text-[#5D7052] transition-colors">
            {listing.title}
          </h3>

          <p className="text-xs text-[#78786C] line-clamp-2 leading-relaxed mb-4 font-normal">
            {listing.description}
          </p>
        </div>

        {/* Footer info & CTA */}
        <div className="flex items-center justify-between pt-4 border-t border-[#DED8CF]/40">
          <div>
            <span className="text-[9px] uppercase font-bold text-[#78786C] tracking-wider block">Price starts at</span>
            <span className="font-bold text-[#2C2C24] text-lg">₹{listing.priceFrom.toLocaleString('en-IN')}</span>
            <span className="text-xs text-[#78786C]"> {listing.priceUnit}</span>
          </div>
          <Link
            href={`/listing/${listing.id}`}
            className="flex items-center gap-1 bg-[#5D7052] text-[#F3F4F1] text-xs font-bold px-4 py-2.5 rounded-full hover:bg-[#4E5E44] transition-all shadow-soft"
          >
            View Details
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
};
