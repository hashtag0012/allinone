'use client';

import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useMarketplace } from '@/context/MarketplaceContext';
import {
  Star, MapPin, ShieldCheck, Calendar, Users, Clock,
  CheckCircle2, AlertCircle, Heart, Share2, ArrowLeft,
  ChevronRight, X
} from 'lucide-react';

export default function ListingDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { listings, currentUser, createBooking, savedListingIds, toggleSaveListing } = useMarketplace();

  const listing = listings.find(l => l.id === params.id) || listings[0];
  const isSaved = savedListingIds.includes(listing.id);

  const [selInvId, setSelInvId] = useState(listing.inventory[0]?.id || '');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [timeSlot, setTimeSlot] = useState(listing.inventory[0]?.timeSlots?.[0] || '');
  const [qty, setQty] = useState(1);
  const [guests, setGuests] = useState(2);
  const [pickup, setPickup] = useState('');
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmedId, setConfirmedId] = useState<string | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeImg, setActiveImg] = useState(0);

  const selInv = listing.inventory.find(i => i.id === selInvId) || listing.inventory[0];
  const baseTotal = (selInv?.price || listing.priceFrom) * qty;

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      const bk = createBooking({
        customerId: currentUser?.id || 'u-customer',
        customerName: currentUser?.name || 'Guest',
        customerEmail: currentUser?.email || '',
        customerPhone: currentUser?.phone || '',
        providerId: listing.providerId,
        providerName: listing.providerName,
        managerId: 'u-provider',
        listingId: listing.id,
        listingTitle: listing.title,
        listingImage: listing.images[0],
        category: listing.category,
        startDate: startDate || '2026-09-10',
        endDate: listing.category === 'Stays' ? endDate : undefined,
        timeSlot: timeSlot || undefined,
        quantity: qty,
        guestCount: guests,
        pickupLocation: pickup || undefined,
        basePrice: baseTotal,
        taxes: 0,
        bookingStatus: 'pending',
        paymentStatus: 'pay_at_provider',
        notes,
      });
      setIsSubmitting(false);
      setConfirmedId(bk.id);
    }, 700);
  };

  return (
    <div className="bg-[#F5F1E8] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-[#6F716C] mb-5">
          <button onClick={() => router.back()} className="flex items-center gap-1 hover:text-[#173F32] transition-colors font-medium">
            <ArrowLeft className="w-3.5 h-3.5" /> Back
          </button>
          <ChevronRight className="w-3 h-3" />
          <span>{listing.category}</span>
          <ChevronRight className="w-3 h-3" />
          <span className="text-[#1B1D1B] font-medium truncate max-w-[200px]">{listing.title}</span>
        </div>

        {/* Title row */}
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="text-[11px] font-bold text-[#173F32] bg-[#E6EEE8] px-2.5 py-1 rounded-full">{listing.category} · {listing.subCategory}</span>
              {listing.isVerified && (
                <span className="text-[11px] font-bold text-[#173F32] flex items-center gap-1 bg-[#E6EEE8] px-2.5 py-1 rounded-full">
                  <ShieldCheck className="w-3 h-3" /> Verified partner
                </span>
              )}
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-[#1B1D1B] tracking-tight">{listing.title}</h1>
            <div className="flex flex-wrap items-center gap-4 mt-2 text-sm text-[#6F716C]">
              <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-[#D97732]" />{listing.destination}</span>
              <span className="flex items-center gap-1 font-semibold text-[#1B1D1B]">
                <Star className="w-3.5 h-3.5 fill-[#D97732] text-[#D97732]" />
                {listing.rating} <span className="text-[#6F716C] font-normal">({listing.reviewCount} reviews)</span>
              </span>
              <span className="text-[#6F716C]">by {listing.providerName}</span>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button onClick={() => toggleSaveListing(listing.id)} className={`flex items-center gap-1.5 border rounded-xl px-3 py-2 text-xs font-semibold transition-all ${isSaved ? 'bg-[#D97732] text-white border-[#D97732]' : 'border-[#E1DDD4] bg-white text-[#6F716C] hover:border-[#D97732]'}`}>
              <Heart className={`w-3.5 h-3.5 ${isSaved ? 'fill-white' : ''}`} /> {isSaved ? 'Saved' : 'Save'}
            </button>
          </div>
        </div>

        {/* Image gallery */}
        <div className="grid grid-cols-4 gap-2 rounded-2xl overflow-hidden mb-8 aspect-[16/7]">
          <div className="col-span-3 overflow-hidden cursor-pointer img-zoom" onClick={() => {}}>
            <img src={listing.images[activeImg]} alt={listing.title} className="w-full h-full object-cover" />
          </div>
          <div className="col-span-1 flex flex-col gap-2">
            {listing.images.slice(0, 2).map((img, i) => (
              <div key={i} className={`flex-1 overflow-hidden cursor-pointer img-zoom rounded-lg ${activeImg === i ? 'ring-2 ring-[#173F32]' : ''}`} onClick={() => setActiveImg(i)}>
                <img src={img} alt="" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>

        {/* Main grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left: details */}
          <div className="lg:col-span-2 space-y-6">
            
            <div className="bg-white rounded-2xl border border-[#E1DDD4] p-6">
              <h2 className="font-bold text-[#1B1D1B] text-lg mb-3">About this service</h2>
              <p className="text-sm text-[#6F716C] leading-relaxed">{listing.description}</p>
            </div>

            <div className="bg-white rounded-2xl border border-[#E1DDD4] p-6">
              <h2 className="font-bold text-[#1B1D1B] text-lg mb-4">What's included</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {listing.inclusions.map((inc, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-sm text-[#1B1D1B]">
                    <CheckCircle2 className="w-4 h-4 text-[#173F32] shrink-0 mt-0.5" />
                    <span>{inc}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-[#E1DDD4] p-6">
              <h2 className="font-bold text-[#1B1D1B] text-lg mb-4">Good to know</h2>
              <div className="space-y-2.5">
                {listing.importantInfo.map((info, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-sm text-[#1B1D1B]">
                    <AlertCircle className="w-4 h-4 text-[#D97732] shrink-0 mt-0.5" />
                    <span>{info}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#F5F1E8] rounded-2xl border border-[#E1DDD4] p-6">
              <h2 className="font-bold text-[#1B1D1B] text-base mb-2">Cancellation policy</h2>
              <p className="text-sm text-[#6F716C]">{listing.cancellationPolicy}</p>
            </div>
          </div>

          {/* Right: sticky booking card */}
          <div>
            <div className="bg-white rounded-2xl border border-[#E1DDD4] p-6 sticky top-24">
              <div className="border-b border-[#E1DDD4] pb-4 mb-5">
                <span className="text-[10px] text-[#6F716C] uppercase font-bold tracking-wider block mb-1">Price from</span>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-3xl font-black text-[#1B1D1B]">₹{listing.priceFrom.toLocaleString('en-IN')}</span>
                  <span className="text-sm text-[#6F716C]">{listing.priceUnit}</span>
                </div>
                <p className="text-[10px] text-[#8C8880] mt-1 italic">Demo estimate — taxes pending</p>
              </div>

              {confirmedId ? (
                <div className="text-center py-4 space-y-3">
                  <div className="w-12 h-12 rounded-full bg-[#E6EEE8] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-7 h-7 text-[#173F32]" />
                  </div>
                  <h3 className="font-bold text-[#1B1D1B]">Booking request sent!</h3>
                  <p className="text-xs text-[#6F716C]">Reference: <strong className="text-[#173F32] font-bold">{confirmedId}</strong></p>
                  <p className="text-xs text-[#6F716C] leading-relaxed">
                    Your request has been routed to {listing.providerName}. Track the status in your dashboard.
                  </p>
                  <button onClick={() => router.push('/dashboard/customer')} className="w-full bg-[#173F32] text-white font-bold text-sm py-3 rounded-xl hover:bg-[#2A6048] transition-colors">
                    Go to my bookings
                  </button>
                  <button onClick={() => setConfirmedId(null)} className="w-full text-xs text-[#6F716C] py-1 hover:text-[#1B1D1B]">Book another option</button>
                </div>
              ) : (
                <form onSubmit={handleBook} className="space-y-3">
                  {listing.inventory.length > 1 && (
                    <div>
                      <label className="text-[10px] font-bold text-[#6F716C] uppercase tracking-wider block mb-1">Option</label>
                      <select value={selInvId} onChange={e => setSelInvId(e.target.value)} className="w-full border border-[#E1DDD4] rounded-xl px-3 py-2.5 text-sm text-[#1B1D1B] font-medium focus:outline-none focus:border-[#173F32] bg-[#F5F1E8]">
                        {listing.inventory.map(inv => (
                          <option key={inv.id} value={inv.id}>{inv.title} — ₹{inv.price.toLocaleString('en-IN')}</option>
                        ))}
                      </select>
                    </div>
                  )}

                  <div className={`grid gap-3 ${listing.category === 'Stays' ? 'grid-cols-2' : 'grid-cols-1'}`}>
                    <div>
                      <label className="text-[10px] font-bold text-[#6F716C] uppercase tracking-wider block mb-1">{listing.category === 'Stays' ? 'Check-in' : 'Date'}</label>
                      <div className="flex items-center gap-2 border border-[#E1DDD4] rounded-xl px-3 py-2.5 bg-[#F5F1E8] focus-within:border-[#173F32] transition-colors">
                        <Calendar className="w-4 h-4 text-[#6F716C] shrink-0" />
                        <input type="date" value={startDate} onChange={e => setStartDate(e.target.value)} className="flex-1 bg-transparent text-sm text-[#1B1D1B] focus:outline-none font-medium" />
                      </div>
                    </div>
                    {listing.category === 'Stays' && (
                      <div>
                        <label className="text-[10px] font-bold text-[#6F716C] uppercase tracking-wider block mb-1">Check-out</label>
                        <div className="flex items-center gap-2 border border-[#E1DDD4] rounded-xl px-3 py-2.5 bg-[#F5F1E8] focus-within:border-[#173F32] transition-colors">
                          <Calendar className="w-4 h-4 text-[#6F716C] shrink-0" />
                          <input type="date" value={endDate} onChange={e => setEndDate(e.target.value)} className="flex-1 bg-transparent text-sm text-[#1B1D1B] focus:outline-none font-medium" />
                        </div>
                      </div>
                    )}
                  </div>

                  {selInv?.timeSlots && (
                    <div>
                      <label className="text-[10px] font-bold text-[#6F716C] uppercase tracking-wider block mb-1">Time slot</label>
                      <div className="flex items-center gap-2 border border-[#E1DDD4] rounded-xl px-3 py-2.5 bg-[#F5F1E8] focus-within:border-[#173F32] transition-colors">
                        <Clock className="w-4 h-4 text-[#6F716C] shrink-0" />
                        <select value={timeSlot} onChange={e => setTimeSlot(e.target.value)} className="flex-1 bg-transparent text-sm text-[#1B1D1B] focus:outline-none font-medium cursor-pointer">
                          {selInv.timeSlots.map(s => <option key={s}>{s}</option>)}
                        </select>
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-[10px] font-bold text-[#6F716C] uppercase tracking-wider block mb-1">Qty</label>
                      <input type="number" min={1} max={20} value={qty} onChange={e => setQty(Number(e.target.value))} className="w-full border border-[#E1DDD4] rounded-xl px-3 py-2.5 text-sm text-[#1B1D1B] font-medium bg-[#F5F1E8] focus:outline-none focus:border-[#173F32]" />
                    </div>
                    <div>
                      <label className="text-[10px] font-bold text-[#6F716C] uppercase tracking-wider block mb-1">Guests</label>
                      <input type="number" min={1} value={guests} onChange={e => setGuests(Number(e.target.value))} className="w-full border border-[#E1DDD4] rounded-xl px-3 py-2.5 text-sm text-[#1B1D1B] font-medium bg-[#F5F1E8] focus:outline-none focus:border-[#173F32]" />
                    </div>
                  </div>

                  {listing.category === 'Cabs' && (
                    <div>
                      <label className="text-[10px] font-bold text-[#6F716C] uppercase tracking-wider block mb-1">Pickup location</label>
                      <input type="text" value={pickup} onChange={e => setPickup(e.target.value)} placeholder="e.g. Srinagar Airport arrivals" className="w-full border border-[#E1DDD4] rounded-xl px-3 py-2.5 text-sm text-[#1B1D1B] font-medium bg-[#F5F1E8] focus:outline-none focus:border-[#173F32]" />
                    </div>
                  )}

                  {/* Price summary */}
                  <div className="bg-[#F5F1E8] rounded-xl p-3 text-xs space-y-1.5 border border-[#E1DDD4]">
                    <div className="flex justify-between text-[#6F716C]">
                      <span>₹{(selInv?.price || listing.priceFrom).toLocaleString('en-IN')} × {qty}</span>
                      <span className="font-semibold text-[#1B1D1B]">₹{baseTotal.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="flex justify-between text-[#8C8880]">
                      <span>Service fee (demo)</span>
                      <span>Pending</span>
                    </div>
                    <div className="flex justify-between font-bold text-[#1B1D1B] pt-1 border-t border-[#E1DDD4]">
                      <span>Estimated total</span>
                      <span>₹{baseTotal.toLocaleString('en-IN')}</span>
                    </div>
                  </div>

                  <button type="submit" disabled={isSubmitting} className="w-full bg-[#D97732] hover:bg-[#C4682A] text-white font-bold text-sm py-3.5 rounded-xl transition-colors shadow-sm disabled:opacity-60">
                    {isSubmitting ? 'Submitting…' : 'Request booking'}
                  </button>
                  <p className="text-center text-[10px] text-[#8C8880] italic">Demo: Pay at provider — no real payment processed</p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
