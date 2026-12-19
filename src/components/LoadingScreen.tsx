import React, { useEffect, useState } from 'react';
import { BrandLogo } from './BrandLogo';

const SESSION_KEY = 'gride_intro_shown_v1';

export const LoadingScreen: React.FC = () => {
  const [visible, setVisible] = useState<boolean>(() => {
    try {
      return !sessionStorage.getItem(SESSION_KEY);
    } catch {
      return false;
    }
  });
  const [fading, setFading] = useState(false);

  useEffect(() => {
    if (!visible) return;
    try {
      sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // ignore
    }
    const fadeTimer = setTimeout(() => setFading(true), 1050);
    const hideTimer = setTimeout(() => setVisible(false), 1400);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#FAF9F5] transition-all duration-300 ${
        fading ? 'opacity-0 scale-[1.02] pointer-events-none' : 'opacity-100 scale-100'
      }`}
      aria-label="Loading G-RIDE GAMBIA"
    >
      <div className="flex flex-col items-center gap-6 px-6 text-center animate-fade-slide-up">
        <BrandLogo variant="dark" size="lg" />

        {/* Animated route line + moving marker */}
        <div className="relative w-56 h-8 flex items-center justify-center">
          <svg width="210" height="24" viewBox="0 0 210 24" fill="none">
            <path
              d="M8 12 H 202"
              stroke="#E9E9E2"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              d="M8 12 H 202"
              stroke="#244D3B"
              strokeWidth="3"
              strokeLinecap="round"
              className="animate-draw-route"
            />
            <circle cx="8" cy="12" r="4" fill="#244D3B" />
            <circle cx="202" cy="12" r="4" fill="#B97960" />
          </svg>
          <div className="absolute left-2 top-1/2 -translate-y-1/2 animate-move-marker">
            <div className="w-3.5 h-3.5 rounded-full bg-[#244D3B] ring-4 ring-[#244D3B]/20" />
          </div>
        </div>

        <div className="space-y-1.5">
          <p className="text-sm font-medium text-[#292E2B]">Getting things moving...</p>
          <p className="text-xs text-[#858B86]">Your journey starts here.</p>
        </div>
      </div>
    </div>
  );
};
