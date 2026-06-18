import React from 'react';

export default function Logo({ className = 'h-8 w-auto' }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <svg viewBox="0 0 48 48" className="h-full w-auto" aria-hidden>
        <defs>
          <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#FF7A1A" />
            <stop offset=".5" stopColor="#FF2E93" />
            <stop offset="1" stopColor="#8B30FF" />
          </linearGradient>
          <linearGradient id="lg2" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#2E7BFF" />
            <stop offset="1" stopColor="#00E5FF" />
          </linearGradient>
        </defs>
        <rect x="2" y="2" width="44" height="44" rx="12" fill="#0B0F1A" stroke="url(#lg)" strokeWidth="1.5" />
        <path d="M12 15h24" stroke="url(#lg)" strokeWidth="4" strokeLinecap="round" />
        <path d="M12 24h18" stroke="url(#lg2)" strokeWidth="4" strokeLinecap="round" />
        <path d="M12 33h24" stroke="url(#lg)" strokeWidth="4" strokeLinecap="round" />
      </svg>
      <span className="font-display text-xl font-semibold tracking-tight">
        elay<span className="text-gradient-static">.</span>
      </span>
    </div>
  );
}
