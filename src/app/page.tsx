'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useMarketplace } from '@/context/MarketplaceContext';
import MorphSlider from '@/components/MorphSlider';
import FlowingMenu from '@/components/FlowingMenu';
import CircularGallery from '@/components/CircularGallery';
import GradualBlur from '@/components/GradualBlur';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import Masonry from '@/components/Masonry';
import { TiltCard } from '@/components/TiltCard';
import { 
  ArrowRight, Search, CheckCircle2, ArrowUpRight, 
  Compass, ShieldCheck, Heart, Star, Sparkles, MapPin, 
  Calendar, Layers, Quote, ChevronRight
} from 'lucide-react';

/* ─── LOCKED SECTION 2: Scroll Story data ─────────────────── */
const STORY = [
  {
    keyword: 'Cabs',
    headline: 'One click,\nCab Booked.',
    sub: 'Verified local drivers across the valley.',
    bg: '#FDFCF8',
    dark: false,
    category: 'Cabs',
  },
  {
    keyword: 'Hotels',
    headline: 'Handpicked stays,\ninstantly reserved.',
    sub: 'Dal Lake houseboats to mountain eco-lodges.',
    bg: '#FDFCF8',
    dark: false,
    floatImg: '/hotel.png',
    category: 'Stays',
  },
  {
    keyword: 'Restaurants',
    headline: 'Wazwan feasts,\ntable ready.',
    sub: "Kashmir's finest dining — curated for every palate.",
    bg: '#FDFCF8',
    dark: false,
    floatImg: '/restaurant.png',
    category: 'Food',
  },
  {
    keyword: 'Gondola Tickets',
    headline: 'Sky-high views,\npass secured.',
    sub: 'Gulmarg Phase 1 & 2 — zero queues, instant booking.',
    bg: '#FDFCF8',
    dark: false,
    floatImg: '/gondola-ticket.png',
    category: 'Tickets',
  },
];

/* ─── SECTION 3: EDITORIAL DESTINATIONS DATA ─────────────── */
const DESTINATIONS_DATA = [
  {
    name: 'Srinagar',
    tagline: 'Heart of the Valley',
    sub: 'Dal Lake, Shikaras, historic Houseboats & Mughal Gardens',
    count: '52 stays & rides',
    img: 'https://images.unsplash.com/photo-1566837945700-30057527ade0?auto=format&fit=crop&w=1200&q=80',
    slug: 'Srinagar',
  },
  {
    name: 'Gulmarg',
    tagline: 'Alpine Snow & Gondola Slopes',
    sub: 'World high cable car, pine forests & powder snow',
    count: '38 passes & stays',
    img: 'https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=900&q=80',
    slug: 'Gulmarg',
  },
  {
    name: 'Pahalgam',
    tagline: 'Valley of Shepherds',
    sub: 'Lidder River banks, Betaab Valley & pine trails',
    count: '29 experiences',
    img: 'https://images.unsplash.com/photo-1610312278520-bcc893a3ff1d?auto=format&fit=crop&w=900&q=80',
    slug: 'Pahalgam',
  },
  {
    name: 'Sonamarg',
    tagline: 'Meadow of Gold',
    sub: 'Thajiwas Glacier, Sindh River & high-altitude treks',
    count: '18 rides & lodges',
    img: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=900&q=80',
    slug: 'Sonamarg',
  },
  {
    name: 'Doodhpathri',
    tagline: 'Valley of Milk',
    sub: 'Untouched lush meadows, roaring streams & tranquility',
    count: '14 day trips',
    img: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80',
    slug: 'Doodhpathri',
  },
  {
    name: 'Yusmarg',
    tagline: 'Meadows of Jesus',
    sub: 'Pine-fringed pastures, Nilnag lake & quiet nature',
    count: '11 local tours',
    img: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80',
    slug: 'Yusmarg',
  },
];

/* ─── SECTION 5: THINGS TO DO EXPERIENCES DATA ───────────── */
const EXPERIENCES_DATA = [
  { title: 'Gulmarg Gondola Ride', tag: 'Must Do', sub: 'Ascend to 13,780 ft over snow-capped peaks', img: 'https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=800&q=80', category: 'Tickets' },
  { title: 'Sunset Shikara on Dal Lake', tag: 'Iconic', sub: 'Glide past floating lotus gardens & wooden houseboats', img: 'https://images.unsplash.com/photo-1566837945700-30057527ade0?auto=format&fit=crop&w=800&q=80', category: 'Activities' },
  { title: 'Royal Wazwan Feast', tag: 'Culinary', sub: '36-course traditional Kashmiri feast in Srinagar', img: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80', category: 'Food' },
  { title: 'Pahalgam Lidder River Walk', tag: 'Nature', sub: 'Pine-scented river trails in Betaab Valley', img: 'https://images.unsplash.com/photo-1610312278520-bcc893a3ff1d?auto=format&fit=crop&w=800&q=80', category: 'Activities' },
  { title: 'Thajiwas Glacier Pony Trek', tag: 'Adventure', sub: 'Glacial streams & snowfields in Sonamarg', img: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80', category: 'Activities' },
  { title: 'Mughal Gardens Tour', tag: 'Heritage', sub: 'Shalimar & Nishat Bagh terraced water gardens', img: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80', category: 'Activities' },
];

/* ─── SECTION 6: TRIP TYPES DATA ─────────────────────────── */
const TRIP_TYPES_DATA = [
  { type: 'ADVENTURE', title: 'High Slopes & Treks', highlights: 'Gondola · Skiing · Glacier Treks', img: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80' },
  { type: 'ROMANTIC', title: 'Lakeside & Heritage', highlights: 'Houseboats · Sunset Shikara · Wazwan', img: 'https://images.unsplash.com/photo-1566837945700-30057527ade0?auto=format&fit=crop&w=800&q=80' },
  { type: 'FAMILY', title: 'Valleys & Sightseeing', highlights: 'Hotels · Mughal Gardens · 4x4 Cabs', img: 'https://images.unsplash.com/photo-1610312278520-bcc893a3ff1d?auto=format&fit=crop&w=800&q=80' },
  { type: 'RELAXING', title: 'Pure Pine Quiet', highlights: 'Dal Lake · Meadows · Heritage Lodges', img: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80' },
];

/* ─── SECTION 7: SEASONS DATA ────────────────────────────── */
const SEASONS_DATA = [
  { name: 'WINTER', months: 'Dec — Feb', title: 'Powder Snow & Gondola Slopes', desc: 'Gulmarg turns into an alpine skiing paradise with snow-draped pines.', badge: 'Snow & Skiing', img: 'https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=800&q=80' },
  { name: 'SPRING', months: 'Mar — May', title: 'Tulip Blooms & Water Gardens', desc: 'Asia’s largest tulip garden opens in Srinagar under fresh mountain air.', badge: 'Tulips & Gardens', img: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80' },
  { name: 'SUMMER', months: 'Jun — Aug', title: 'Green Meadows & Glacier Treks', desc: 'Sonamarg & Pahalgam offer lush green escapes from the plains.', badge: 'Lakes & Meadows', img: 'https://images.unsplash.com/photo-1610312278520-bcc893a3ff1d?auto=format&fit=crop&w=800&q=80' },
  { name: 'AUTUMN', months: 'Sep — Nov', title: 'Golden Chinars & Crisp Air', desc: 'Srinagar glows in deep scarlet & amber as Chinar leaves carpet the valley.', badge: 'Golden Chinar', img: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80' },
];

/* ─── SECTION 8: MAP MARKERS DATA ────────────────────────── */
const MAP_DESTINATIONS = [
  { id: 'srinagar', name: 'Srinagar', desc: 'Dal Lake & Houseboats', top: '56%', left: '46%' },
  { id: 'gulmarg', name: 'Gulmarg', desc: 'Gondola & Alpine Slopes', top: '48%', left: '32%' },
  { id: 'pahalgam', name: 'Pahalgam', desc: 'Lidder River & Betaab Valley', top: '68%', left: '62%' },
  { id: 'sonamarg', name: 'Sonamarg', desc: 'Thajiwas Glacier', top: '38%', left: '58%' },
  { id: 'doodhpathri', name: 'Doodhpathri', desc: 'Valley of Milk Meadows', top: '62%', left: '38%' },
  { id: 'yusmarg', name: 'Yusmarg', desc: 'Pine Pastures', top: '72%', left: '42%' },
];

/* ─── SECTION 11: REVIEWS DATA ────────────────────────────── */
const REVIEWS_DATA = [
  { quote: 'Found a beautiful houseboat on Dal Lake and booked it in minutes. Direct contact with the host made all the difference.', author: 'Aisha', location: 'Delhi', service: 'Houseboat Stay' },
  { quote: 'The Gulmarg 4x4 cab transfer was smoothly coordinated. Clean car, polite driver who knew the snow routes perfectly.', author: 'Rahul', location: 'Mumbai', service: '4x4 Airport Cab' },
  { quote: 'Finally one place for hotels, cabs and Gondola passes. No middleman phone calls or price spikes.', author: 'Sana', location: 'Bengaluru', service: 'Gondola Pass & Hotel' },
];

export default function HomePage() {
  const { listings } = useMarketplace();
  const popular = listings.slice(0, 6);

  /* ── Hero parallax (LOCKED SECTION 1) ────────────────────── */
  const [heroScroll, setHeroScroll] = useState(0);

  /* ── Scroll Story (LOCKED SECTION 2) ─────────────────────── */
  const storyRef = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(-1);
  const [searchVisible, setSearchVisible] = useState(false);
  const [typedText, setTypedText] = useState('');
  const prevStep = useRef(-1);
  const typingRef = useRef<ReturnType<typeof setInterval> | null>(null);

  /* ── Map state (SECTION 8) ───────────────────────────────── */
  const [activeMapId, setActiveMapId] = useState('srinagar');
  const activeMapDest = MAP_DESTINATIONS.find(m => m.id === activeMapId) || MAP_DESTINATIONS[0];

  useEffect(() => {
    const onScroll = () => {
      setHeroScroll(window.scrollY);

      const el = storyRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrolledIn = -rect.top;
      const scrollable = el.offsetHeight - window.innerHeight;

      if (scrolledIn < 0 || scrollable <= 0) { setStep(-1); return; }

      const raw = Math.min(scrolledIn / scrollable, 0.9999);
      const s = Math.min(3, Math.floor(raw * 4));
      setStep(s);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (step >= 0 && !searchVisible) {
      setTimeout(() => setSearchVisible(true), 80);
    }
  }, [step, searchVisible]);

  useEffect(() => {
    if (step < 0) return;
    if (step === prevStep.current) return;
    prevStep.current = step;

    if (typingRef.current) clearInterval(typingRef.current);

    const keyword = STORY[step].keyword;
    setTypedText('');
    let i = 0;
    typingRef.current = setInterval(() => {
      i++;
      setTypedText(keyword.slice(0, i));
      if (i >= keyword.length) {
        clearInterval(typingRef.current!);
        typingRef.current = null;
      }
    }, 55);

    return () => {
      if (typingRef.current) clearInterval(typingRef.current);
    };
  }, [step]);

  const parallaxY = Math.min(heroScroll * 0.06, 48);
  const currentStory = STORY[Math.max(0, step)];

  return (
    <div>
      {/* ══════════════════════════════════════════════
          LOCKED SECTION 1 — HERO (DO NOT TOUCH)
      ══════════════════════════════════════════════ */}
      <section className="relative min-h-[90vh] flex flex-col items-center justify-start text-center px-5 pt-28 pb-12 overflow-hidden">
        {/* Intense blue gradient orb behind mockup top edge */}
        <div className="absolute top-[420px] left-1/2 -translate-x-1/2 w-[600px] h-[350px] rounded-full bg-gradient-to-tr from-[#1E40AF] via-[#3B82F6] to-[#60A5FA] opacity-80 blur-3xl -z-10 pointer-events-none" />
        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[700px] h-[500px] rounded-full bg-[#5D7052]/10 blur-3xl -z-10 pointer-events-none" />

        {/* Eyebrow Pill */}
        <div className="inline-flex items-center gap-2 bg-white/90 border border-[#DED8CF] shadow-soft text-[11px] font-bold uppercase tracking-widest text-[#5D7052] px-4 py-1.5 rounded-full mb-6">
          Kashmir's Unified Travel Marketplace
        </div>

        {/* Main Headline */}
        <h1 className="hero-headline font-serif-cm max-w-4xl mx-auto mb-4 px-2">
          One app for every<br />Kashmir experience.
        </h1>

        {/* Sub-headline Pill Tag */}
        <p className="text-[13px] font-semibold text-[#6B7280] tracking-wide uppercase max-w-xl mx-auto mb-8 bg-[#F0EBE5]/60 border border-[#DED8CF]/60 px-5 py-2 rounded-full">
          Stays &nbsp;•&nbsp; Cabs &nbsp;•&nbsp; Gondola &nbsp;•&nbsp; Wazwan Dining &nbsp;•&nbsp; Activities
        </p>

        {/* Action Buttons */}
        <div className="flex items-center justify-center gap-3 mb-10">
          <Link
            href="/search"
            className="bg-[#111827] hover:bg-black text-white text-[14px] font-semibold px-8 py-3.5 rounded-full transition-all shadow-md hover:scale-105"
          >
            Explore Kashmir
          </Link>
          <Link
            href="/search?category=Tickets"
            className="bg-white hover:bg-[#FDFCF8] text-[#111827] text-[14px] font-semibold px-7 py-3.5 rounded-full border border-[#DED8CF] transition-all flex items-center gap-2 hover:border-[#111827]"
          >
            Book Gondola <ArrowRight className="w-4 h-4 text-[#C18C5D]" />
          </Link>
        </div>

        {/* Floating Phone Sticker Mockup */}
        <div
          className="relative transition-transform duration-100 ease-out will-change-transform -mb-16 z-10"
          style={{ transform: `translateY(-${parallaxY}px)` }}
        >
          <img
            src="/allingo-mockup.png"
            alt="ALLINGO mobile experience"
            className="w-[280px] sm:w-[360px] mx-auto h-auto object-contain drop-shadow-[0_25px_35px_rgba(0,0,0,0.18)] select-none pointer-events-none"
          />
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          LOCKED SECTION 2 — SCROLL STORY (DO NOT TOUCH)
      ══════════════════════════════════════════════ */}
      <div ref={storyRef} className="relative" style={{ height: '240vh' }}>
        <div
          className="sticky top-0 h-screen overflow-hidden transition-colors duration-700 ease-in-out flex flex-col items-center pt-10 px-6"
          style={{ backgroundColor: currentStory.bg }}
        >
          {/* Top long, slim search bar with search icon beside search button */}
          <div
            className={`w-full max-w-4xl transition-all duration-700 ease-out z-20 ${
              searchVisible
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-14'
            }`}
          >
            <div className="flex items-center justify-between bg-white/95 border border-[#DED8CF] rounded-full px-7 py-2.5 shadow-[0_4px_25px_-4px_rgba(0,0,0,0.06)]">
              <span className="story-search-text font-metronome font-light text-[#111827] flex-1 text-left pl-2">
                {step >= 0 ? typedText : STORY[0].keyword}
                <span className="caret text-[#5D7052] ml-0.5">|</span>
              </span>
              <div className="flex items-center gap-3 shrink-0">
                <Search className="w-4 h-4 text-[#9CA3AF]" />
                <Link
                  href={`/search?category=${currentStory.category}`}
                  className="bg-[#111827] hover:bg-black text-white text-[13px] font-medium px-5 py-2 rounded-full transition-colors"
                >
                  Search
                </Link>
              </div>
            </div>
          </div>

          {/* Cards for Stays, Cabs, Gondola, Restaurants */}
          <div className="relative w-full max-w-5xl flex-1 flex items-center justify-center">
            {STORY.map((s, idx) => (
              <div
                key={s.keyword}
                className={`absolute inset-0 flex items-center justify-center transition-all duration-700 ease-in-out ${
                  step === idx
                    ? 'opacity-100 scale-100 pointer-events-auto'
                    : 'opacity-0 scale-95 pointer-events-none'
                }`}
              >
                <div className="w-full grid lg:grid-cols-2 gap-8 items-center px-4 sm:px-8">
                  {/* Left info */}
                  <div>
                    <h2
                      className="font-serif-cm font-normal text-[#111827] leading-[1.08] mb-4"
                      style={{ fontSize: 'clamp(42px, 5vw, 68px)', letterSpacing: '-0.02em' }}
                    >
                      {s.headline.split('\n').map((line, li) => (
                        <span key={li}>
                          {line}
                          {li < s.headline.split('\n').length - 1 && <br />}
                        </span>
                      ))}
                    </h2>
                    <p className="text-[16px] text-[#6B7280] font-metronome font-light max-w-sm mb-7">
                      {s.sub}
                    </p>
                    <Link
                      href={`/search?category=${s.category}`}
                      className="inline-flex items-center gap-2 bg-[#111827] hover:bg-black text-white text-[13px] font-medium px-6 py-3 rounded-full transition-colors"
                    >
                      Explore {s.keyword} <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>

                  {/* Right floating image sticker */}
                  <div className="flex justify-center lg:justify-end lg:translate-x-6">
                    <img
                      src={s.floatImg || '/taxi.png'}
                      alt={s.keyword}
                      className={`h-auto object-contain select-none ${
                        s.category === 'Stays'
                          ? 'w-full max-w-[540px] sm:max-w-[640px]'
                          : 'w-full max-w-[420px] sm:max-w-[520px]'
                      }`}
                      style={{
                        filter: 'drop-shadow(0 20px 35px rgba(0,0,0,0.10))',
                        mixBlendMode: s.category === 'Cabs' || s.category === 'Tickets' ? 'multiply' : 'normal',
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Scroll hint at bottom */}
          {step === 0 && searchVisible && (
            <div className="absolute bottom-6 left-0 right-0 flex flex-col items-center gap-1 animate-bounce pointer-events-none">
              <div className="w-[1px] h-6 bg-[#DED8CF]" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#9CA3AF]">
                Scroll
              </span>
            </div>
          )}

          {/* Step indicator dots */}
          {step >= 0 && (
            <div className="absolute right-6 top-1/2 -translate-y-1/2 flex flex-col gap-2 z-30">
              {STORY.map((_, i) => (
                <div
                  key={i}
                  className={`w-1.5 rounded-full transition-all duration-300 ${
                    step === i
                      ? 'h-6 bg-[#111827]'
                      : 'h-1.5 bg-[#DED8CF]'
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* GradualBlur Transition between Section 2 & Section 3 */}
      <div className="relative h-12 w-full bg-[#FDFCF8]">
        <GradualBlur
          target="parent"
          position="bottom"
          height="3rem"
          strength={1.5}
          divCount={4}
          curve="bezier"
          opacity={0.8}
        />
      </div>

      {/* ══════════════════════════════════════════════
          SECTION 3 — POPULAR PLACES IN KASHMIR (SQUARE MASONRY)
      ══════════════════════════════════════════════ */}
      <section className="py-24 bg-[#FFFFFF] border-t border-[#DED8CF]/40">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="text-center max-w-xl mx-auto mb-14">
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#5D7052] block mb-2">
              Valley Destinations
            </span>
            <h2 className="font-bold text-3xl sm:text-5xl text-[#111827] tracking-tight font-serif-cm font-normal">
              Popular Places in Kashmir
            </h2>
            <p className="text-[14px] text-[#6B7280] font-normal mt-2">
              Explore iconic landmarks, high alpine valleys, and heritage waterways.
            </p>
          </div>

          {/* Dynamic Square Aspect Masonry Grid for Consistent High-Fidelity Spacing */}
          <Masonry
            items={[
              { id: '1', img: '/destinations/dal-lake.png', height: 540, title: 'Dal Lake & Wooden Houseboats', subtitle: 'Srinagar • Floating Heritage', url: '/search?destination=Srinagar' },
              { id: '2', img: '/destinations/gulmarg-gondola.png', height: 540, title: 'Gulmarg Gondola & Snow Slopes', subtitle: 'Gulmarg • 13,780 ft Cable Car', url: '/search?destination=Gulmarg' },
              { id: '3', img: '/destinations/betaab-valley.png', height: 540, title: 'Betaab Valley & Lidder River', subtitle: 'Pahalgam • Alpine River Trails', url: '/search?destination=Pahalgam' },
              { id: '4', img: '/destinations/sonamarg.png', height: 540, title: 'Thajiwas Glacier & Sonamarg', subtitle: 'Sonamarg • Snow-Capped Peaks', url: '/search?destination=Sonamarg' },
              { id: '5', img: '/destinations/doodhpathri.jpg', height: 540, title: 'Doodhpathri Milk Meadows', subtitle: 'Budgam • Lush Streams & Pines', url: '/search?destination=Doodhpathri' },
              { id: '6', img: '/destinations/nishat-bagh.jpg', height: 540, title: 'Nishat & Shalimar Bagh', subtitle: 'Srinagar • Terraced Mughal Gardens', url: '/search?destination=Srinagar' },
              { id: '7', img: '/destinations/yusmarg.png', height: 540, title: 'Yusmarg Pine Pastures', subtitle: 'Badgam • Nilnag Alpine Trail', url: '/search?destination=Yusmarg' },
              { id: '8', img: '/destinations/sinthan-top.jpg', height: 540, title: 'Sinthan Top Snow Pass', subtitle: 'Anantnag • 12,500 ft Summit', url: '/search?destination=Anantnag' },
              { id: '9', img: '/destinations/gurez.png', height: 540, title: 'Gurez Valley & Habba Khatoon', subtitle: 'Bandipora • Kishanganga River', url: '/search?destination=Gurez' },
              { id: '10', img: '/destinations/dachigam.jpg', height: 540, title: 'Dachigam Hangul Sanctuary', subtitle: 'Srinagar • Forest Wildlife Reserve', url: '/search?destination=Srinagar' }
            ]}
            ease="power3.out"
            duration={0.6}
            stagger={0.05}
            animateFrom="bottom"
            scaleOnHover={true}
            hoverScale={0.97}
            blurToFocus={true}
            colorShiftOnHover={false}
          />
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          SECTION 4 — PLACES CURATED BY ALLINGO (<TiltCard />)
      ══════════════════════════════════════════════ */}
      <section className="py-24 bg-[#FDFCF8] text-[#111827] border-t border-[#DED8CF]/40">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="text-center max-w-xl mx-auto mb-14">
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#5D7052] block mb-2">
              Curated Showcase
            </span>
            <h2 className="font-bold text-3xl sm:text-5xl text-[#111827] tracking-tight font-serif-cm font-normal">
              Places Curated by ALLINGO
            </h2>
            <p className="text-[14px] text-[#6B7280] font-normal mt-2">
              Hover over cards left or right to tilt through our handpicked Kashmir rooms, suites, and mountain lodges.
            </p>
          </div>

          {/* 3-Column Interactive 3D Tilt Card Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <TiltCard
              item={{
                id: '1',
                title: 'Apple Haven Resort',
                category: 'Heritage Stay',
                location: 'Srinagar • Dal Lake',
                price: '₹7,500 / night',
                image: '/destinations/apple-haven.jpg',
                objectPosition: 'center 30%',
                imageScale: 1,
                link: '/search?category=Stays'
              }}
            />
            <TiltCard
              item={{
                id: '2',
                title: 'Hotel Grand Boulevard',
                category: 'Luxury Lodge',
                location: 'Gulmarg • Gondola Slopes',
                price: '₹14,200 / night',
                image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2b/4b/86/e5/caption.jpg?w=1000&h=-1&s=1',
                objectPosition: 'center 30%',
                link: '/search?category=Stays'
              }}
            />
            <TiltCard
              item={{
                id: '3',
                title: 'Betaab Pine Cottage',
                category: 'Nature Escapes',
                location: 'Pahalgam • Lidder River',
                price: '₹9,800 / night',
                image: 'https://lh3.googleusercontent.com/gps-cs-s/AHRPTWnZ8bzdT7K_ZrXQQvlgxnu2cbNW5-DDGdRXVGP0RwQqXfLOfOwCT160E5XwE6j_QtJJQPzx35J2Tgx2OuYB4vz3CvzBVKKMHasp939NvZW95i-Ps38IGgyTiECPN8L25WElg0qsSA=s680-w680-h510',
                objectPosition: 'center center',
                imageScale: 0.78,
                link: '/search?category=Stays'
              }}
            />
          </div>
        </div>
      </section>

      {/* Footer strictly on Home Page */}
      <Footer />

    </div>
  );
}

