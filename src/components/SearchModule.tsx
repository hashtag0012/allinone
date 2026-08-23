'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ServiceCategory } from '@/types';
import { Hotel, Car, Ticket, UtensilsCrossed, Mountain, Package, Calendar, MapPin, Users, Search } from 'lucide-react';

const TABS: { id: ServiceCategory; label: string; icon: any }[] = [
  { id: 'Stays', label: 'Stays', icon: Hotel },
  { id: 'Cabs', label: 'Cabs', icon: Car },
  { id: 'Tickets', label: 'Gondola', icon: Ticket },
  { id: 'Food', label: 'Wazwan', icon: UtensilsCrossed },
  { id: 'Activities', label: 'Activities', icon: Mountain },
  { id: 'Packages', label: 'Packages', icon: Package },
];

const DESTINATIONS = ['Srinagar (Dal Lake)', 'Gulmarg Valley', 'Pahalgam (Lidder)', 'Sonamarg Glacier'];

export const SearchModule: React.FC = () => {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<ServiceCategory>('Stays');
  const [destination, setDestination] = useState('Srinagar (Dal Lake)');
  const [date, setDate] = useState('2026-10-12');
  const [guests, setGuests] = useState('2 Guests');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanDest = destination.split(' ')[0];
    router.push(`/search?category=${activeTab}&destination=${encodeURIComponent(cleanDest)}`);
  };

  return (
    <div className="bg-[#FEFEFA] border border-[#DED8CF]/60 rounded-[2.5rem] p-6 sm:p-8 shadow-soft max-w-5xl mx-auto">
      
      {/* Category Pills */}
      <div className="flex border-b border-[#DED8CF]/60 pb-5 mb-6 gap-3 overflow-x-auto no-scrollbar justify-start sm:justify-center">
        {TABS.map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer whitespace-nowrap ${
                isActive
                  ? 'bg-[#5D7052] text-[#F3F4F1] shadow-soft scale-105'
                  : 'bg-[#F0EBE5]/60 text-[#78786C] hover:bg-[#F0EBE5] hover:text-[#2C2C24]'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Form Fields */}
      <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
        
        {/* Destination */}
        <div className="bg-[#F0EBE5]/40 border border-[#DED8CF] rounded-full px-5 py-3 text-left">
          <label className="text-[10px] uppercase font-bold text-[#78786C] tracking-wider block mb-1">
            Destination / Area
          </label>
          <select
            value={destination}
            onChange={e => setDestination(e.target.value)}
            className="w-full bg-transparent border-none text-sm font-light font-metronome text-[#2C2C24] outline-none cursor-pointer"
          >
            {DESTINATIONS.map(d => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
        </div>

        {/* Date */}
        <div className="bg-[#F0EBE5]/40 border border-[#DED8CF] rounded-full px-5 py-3 text-left">
          <label className="text-[10px] uppercase font-bold text-[#78786C] tracking-wider block mb-1">
            Booking Date
          </label>
          <input
            type="date"
            value={date}
            onChange={e => setDate(e.target.value)}
            className="w-full bg-transparent border-none text-sm font-light font-metronome text-[#2C2C24] outline-none cursor-pointer"
          />
        </div>

        {/* Guests */}
        <div className="bg-[#F0EBE5]/40 border border-[#DED8CF] rounded-full px-5 py-3 text-left">
          <label className="text-[10px] uppercase font-bold text-[#78786C] tracking-wider block mb-1">
            Guests / Group
          </label>
          <select
            value={guests}
            onChange={e => setGuests(e.target.value)}
            className="w-full bg-transparent border-none text-sm font-light font-metronome text-[#2C2C24] outline-none cursor-pointer"
          >
            <option>1 Person</option>
            <option>2 Guests</option>
            <option>4 Guests (Family)</option>
            <option>6+ Group</option>
          </select>
        </div>

        {/* Search Button */}
        <button
          type="submit"
          className="h-12 bg-[#5D7052] hover:bg-[#4E5E44] text-[#F3F4F1] font-bold text-sm rounded-full shadow-soft hover:scale-105 active:scale-95 transition-all cursor-pointer flex items-center justify-center gap-2"
        >
          <Search className="w-4 h-4" />
          <span>Search {activeTab}</span>
        </button>
      </form>

    </div>
  );
};
