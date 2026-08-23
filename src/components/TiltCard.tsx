'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';

export interface TiltCardItem {
  id: string;
  title: string;
  category: string;
  location: string;
  price: string;
  image: string;
  link?: string;
  buttonText?: string;
  onAction?: () => void;
  objectPosition?: string;
  imageScale?: number;
}

interface TiltCardProps {
  item: TiltCardItem;
}

export const TiltCard: React.FC<TiltCardProps> = ({ item }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [glarePosition, setGlarePosition] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // Calculate rotation (-12 deg to +12 deg) based on cursor distance from center
    const rY = ((x - centerX) / centerX) * 14;
    const rX = -((y - centerY) / centerY) * 14;

    setRotateX(rX);
    setRotateY(rY);
    setGlarePosition({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
      opacity: 0.25,
    });
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
    setGlarePosition(prev => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      className="perspective-1000 w-full h-[480px] sm:h-[580px] cursor-pointer"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div
        ref={cardRef}
        className="w-full h-full relative rounded-2xl overflow-hidden transition-transform duration-200 ease-out shadow-lg hover:shadow-2xl border border-[#DED8CF]/60 bg-[#111827]"
        style={{
          transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`,
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Card Background Image */}
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-full object-cover transition-transform duration-500"
          style={{
            objectPosition: item.objectPosition || 'center center',
            transform: `scale(${item.imageScale ?? 1})`,
            transformOrigin: 'center center',
          }}
        />

        {/* Dark Editorial Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent p-6 sm:p-8 flex flex-col justify-between text-white">
          
          {/* Top Tag & Border Frame (Inspired by reference screenshot) */}
          <div className="flex items-start justify-between">
            <span className="bg-white/20 backdrop-blur-md border border-white/30 text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full text-white">
              {item.category}
            </span>
            <span className="text-xs font-bold text-[#E6DCCD] bg-black/40 px-3 py-1 rounded-full border border-white/10">
              {item.price}
            </span>
          </div>

          {/* Inner Decorative Gold Border Frame */}
          <div className="absolute inset-4 border border-white/25 rounded-xl pointer-events-none transition-opacity duration-300 opacity-60 hover:opacity-100" />

          {/* Bottom Title & Details */}
          <div className="relative z-10 space-y-1">
            <span className="text-[11px] uppercase tracking-widest text-[#E6DCCD] font-semibold block">
              {item.location}
            </span>
            <h3 className="text-2xl font-serif-cm font-normal text-white leading-tight drop-shadow">
              {item.title}
            </h3>
            {item.onAction ? (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  item.onAction?.();
                }}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#111827] bg-white hover:bg-[#E6DCCD] px-4 py-2 rounded-full transition-colors pt-2 mt-2 shadow-md"
              >
                {item.buttonText || 'Reserve Now →'}
              </button>
            ) : item.link ? (
              <Link
                href={item.link}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-white pt-2 hover:text-[#E6DCCD] transition-colors"
              >
                {item.buttonText || 'Explore Listing →'}
              </Link>
            ) : null}
          </div>

        </div>

        {/* Dynamic Light Glare Effect */}
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-300"
          style={{
            background: `radial-gradient(circle at ${glarePosition.x}% ${glarePosition.y}%, rgba(255,255,255,0.4) 0%, transparent 60%)`,
            opacity: glarePosition.opacity,
          }}
        />

      </div>
    </div>
  );
};
