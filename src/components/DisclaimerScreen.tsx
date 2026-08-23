'use client';

import React, { useState, useEffect } from 'react';

export const DisclaimerScreen: React.FC = () => {
  const [countdown, setCountdown] = useState(3);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      const fadeTimer = setTimeout(() => setVisible(false), 300);
      return () => clearTimeout(fadeTimer);
    }
  }, [countdown]);

  if (!visible) return null;

  return (
    <div className={`fixed inset-0 z-[99999] bg-black text-white flex flex-col items-center justify-center p-6 text-center transition-opacity duration-500 select-none ${countdown === 0 ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
      <div className="max-w-2xl mx-auto space-y-8 font-minecraft">
        <div className="inline-block border-2 border-white px-4 py-2 text-xs tracking-widest uppercase mb-4 animate-pulse">
          Notice
        </div>
        <p className="text-sm sm:text-base md:text-lg leading-loose tracking-wide text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]">
          DISCLAIMER: this website is still under development, if you find any issues please report that to us
        </p>
        <div className="pt-8 flex flex-col items-center gap-3">
          <span className="text-xs text-gray-400">LOADING WEBSITE IN...</span>
          <span className="text-3xl sm:text-4xl text-yellow-400 drop-shadow-[0_0_12px_rgba(250,204,21,0.8)]">
            {countdown}
          </span>
        </div>
      </div>
    </div>
  );
};
