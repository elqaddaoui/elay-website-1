import React from 'react';

const words = [
  'Web Design', '★', 'Branding', '✦', 'Motion', '◉', 'Social', '✺',
  'Interior', '◆', 'Marketing', '✧', 'Creative Technology', '✱',
];

export default function Marquee() {
  return (
    <section className="relative py-10 border-y border-white/10 overflow-hidden">
      <div className="flex animate-marquee whitespace-nowrap will-change-transform">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex items-center gap-10 px-6">
            {words.map((w, i) => (
              <span key={`${dup}-${i}`} className="font-display text-3xl md:text-5xl text-white/30 hover:text-white transition-colors">
                {w}
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
