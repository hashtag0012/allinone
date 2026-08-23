'use client';

import React, { useState, useMemo, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { useMarketplace } from '@/context/MarketplaceContext';
import { ListingCard } from '@/components/ListingCard';
import { ServiceCategory } from '@/types';
import { Filter, Search, RotateCcw, SlidersHorizontal, X, ChevronDown } from 'lucide-react';

function SearchContent() {
  const searchParams = useSearchParams();
  const { listings } = useMarketplace();

  const [cat, setCat] = useState<string>(searchParams.get('category') || 'All');
  const [dest, setDest] = useState<string>(searchParams.get('destination') || 'All');
  const [sortBy, setSortBy] = useState<string>('recommended');
  const [maxPrice, setMaxPrice] = useState<number>(30000);
  const [onlyVerified, setOnlyVerified] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);

  const filtered = useMemo(() => {
    return listings
      .filter(l => {
        if (cat !== 'All' && l.category !== cat) return false;
        if (dest !== 'All' && l.destination !== dest) return false;
        if (l.priceFrom > maxPrice) return false;
        if (onlyVerified && !l.isVerified) return false;
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price_low') return a.priceFrom - b.priceFrom;
        if (sortBy === 'price_high') return b.priceFrom - a.priceFrom;
        if (sortBy === 'rating') return b.rating - a.rating;
        return 0;
      });
  }, [listings, cat, dest, maxPrice, onlyVerified, sortBy]);

  const reset = () => { setCat('All'); setDest('All'); setMaxPrice(30000); setOnlyVerified(false); setSortBy('recommended'); };

  const CATS = ['All', 'Stays', 'Cabs', 'Activities', 'Tickets', 'Food', 'Packages'];
  const DESTS = ['All', 'Srinagar', 'Gulmarg', 'Pahalgam', 'Sonamarg'];

  const FilterPanel = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="font-bold text-[#1B1D1B] text-sm flex items-center gap-2"><Filter className="w-4 h-4 text-[#173F32]" /> Filters</h3>
        <button onClick={reset} className="text-xs text-[#6F716C] hover:text-[#D97732] flex items-center gap-1 transition-colors">
          <RotateCcw className="w-3 h-3" /> Reset
        </button>
      </div>

      <div>
        <p className="text-xs font-bold text-[#6F716C] uppercase tracking-wider mb-2">Category</p>
        <div className="space-y-1">
          {CATS.map(c => (
            <button key={c} onClick={() => setCat(c)} className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-all ${cat === c ? 'bg-[#173F32] text-white' : 'text-[#1B1D1B] hover:bg-[#E6EEE8]'}`}>
              {c === 'All' ? 'All services' : c}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="text-xs font-bold text-[#6F716C] uppercase tracking-wider mb-2">Destination</p>
        <select value={dest} onChange={e => setDest(e.target.value)} className="w-full border border-[#E1DDD4] rounded-xl px-3 py-2.5 text-sm font-medium text-[#1B1D1B] bg-white focus:outline-none focus:border-[#173F32]">
          {DESTS.map(d => <option key={d} value={d}>{d === 'All' ? 'All destinations' : d}</option>)}
        </select>
      </div>

      <div>
        <div className="flex items-center justify-between mb-2">
          <p className="text-xs font-bold text-[#6F716C] uppercase tracking-wider">Max price</p>
          <span className="text-xs font-bold text-[#173F32]">₹{maxPrice.toLocaleString('en-IN')}</span>
        </div>
        <input type="range" min={500} max={30000} step={500} value={maxPrice} onChange={e => setMaxPrice(Number(e.target.value))} className="w-full accent-[#173F32]" />
      </div>

      <label className="flex items-center gap-2.5 cursor-pointer">
        <input type="checkbox" checked={onlyVerified} onChange={e => setOnlyVerified(e.target.checked)} className="w-4 h-4 accent-[#173F32] rounded" />
        <span className="text-sm font-medium text-[#1B1D1B]">Verified providers only</span>
      </label>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-[#E1DDD4]">
        <div>
          <h1 className="text-2xl font-black text-[#1B1D1B] tracking-tight">Search Kashmir</h1>
          <p className="text-sm text-[#6F716C] mt-1">Verified stays, cabs, Gondola passes, and local experiences</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs font-semibold text-[#173F32] bg-[#E6EEE8] border border-[#173F32]/20 px-3 py-1.5 rounded-full">
            {filtered.length} listing{filtered.length !== 1 ? 's' : ''} found
          </span>
          <select value={sortBy} onChange={e => setSortBy(e.target.value)} className="border border-[#E1DDD4] rounded-xl px-3 py-2 text-xs font-semibold text-[#1B1D1B] bg-white focus:outline-none">
            <option value="recommended">Recommended</option>
            <option value="price_low">Price: low to high</option>
            <option value="price_high">Price: high to low</option>
            <option value="rating">Highest rated</option>
          </select>
          <button onClick={() => setFilterOpen(true)} className="lg:hidden flex items-center gap-1.5 border border-[#E1DDD4] bg-white rounded-xl px-3 py-2 text-xs font-semibold text-[#1B1D1B]">
            <SlidersHorizontal className="w-4 h-4" /> Filters
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Desktop sidebar */}
        <aside className="hidden lg:block">
          <div className="bg-white rounded-2xl border border-[#E1DDD4] p-5 sticky top-24">
            <FilterPanel />
          </div>
        </aside>

        {/* Results */}
        <div className="lg:col-span-3">
          {filtered.length === 0 ? (
            <div className="bg-white rounded-2xl border border-[#E1DDD4] p-12 text-center">
              <Search className="w-10 h-10 text-[#6F716C] mx-auto mb-3" />
              <h3 className="font-bold text-[#1B1D1B] text-base mb-1">No results match your filters</h3>
              <p className="text-xs text-[#6F716C] mb-4">Try adjusting price range or removing category filters</p>
              <button onClick={reset} className="bg-[#173F32] text-white text-xs font-bold px-4 py-2 rounded-xl hover:bg-[#2A6048] transition-colors">Clear filters</button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {filtered.map(l => <ListingCard key={l.id} listing={l} />)}
            </div>
          )}
        </div>
      </div>

      {/* Mobile filter drawer */}
      {filterOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setFilterOpen(false)} />
          <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-2xl p-6 max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-bold text-[#1B1D1B]">Filters</h3>
              <button onClick={() => setFilterOpen(false)} className="p-1.5 rounded-lg hover:bg-[#F5F1E8]"><X className="w-4 h-4 text-[#6F716C]" /></button>
            </div>
            <FilterPanel />
            <button onClick={() => setFilterOpen(false)} className="w-full mt-5 bg-[#173F32] text-white font-bold py-3 rounded-xl text-sm">
              Show {filtered.length} results
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-[#6F716C] text-sm">Loading search results…</div>}>
      <SearchContent />
    </Suspense>
  );
}
