import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, ChevronLeft, ChevronRight, Star } from 'lucide-react';

const items = [
  { q: 'Elay didn’t just redesign our brand — they rewrote how we present ourselves to the world. Conversion is up 38% post-launch.',
    n: 'Sofia Larrieux', r: 'CMO, Atlas Hospitality', a: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80' },
  { q: 'The most thoughtful creative partner we’ve ever worked with. Every detail is intentional and the motion work is world-class.',
    n: 'Mehdi Bensaïd', r: 'Founder, Volt Mobility', a: 'https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=200&q=80' },
  { q: 'A rare studio that ships strategy, design and code at the same level of polish. We brief them on outcomes, not deliverables.',
    n: 'Hannah Okafor', r: 'Head of Brand, Nova Bank', a: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&q=80' },
  { q: 'Working with Elay felt like adding a senior in-house creative team overnight. Beautiful work, calm process.',
    n: 'Karim Idrissi', r: 'CEO, Casa Aurora', a: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80' },
];

export default function Testimonials() {
  const [i, setI] = useState(0);
  const next = () => setI((p) => (p + 1) % items.length);
  const prev = () => setI((p) => (p - 1 + items.length) % items.length);
  return (
    <section className="relative py-28 md:py-40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex items-end justify-between mb-12">
          <div>
            <div className="text-xs uppercase tracking-[0.3em] text-white/50 mb-4">— Client voices</div>
            <h2 className="font-display text-5xl md:text-7xl font-semibold tracking-tight">
              Trusted by<br />
              <span className="text-gradient-static">brand builders.</span>
            </h2>
          </div>
          <div className="hidden md:flex gap-2">
            <button onClick={prev} data-cursor="hover" className="h-12 w-12 rounded-full glass flex items-center justify-center hover:bg-white/10"><ChevronLeft className="h-5 w-5" /></button>
            <button onClick={next} data-cursor="hover" className="h-12 w-12 rounded-full glass flex items-center justify-center hover:bg-white/10"><ChevronRight className="h-5 w-5" /></button>
          </div>
        </div>

        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="relative overflow-hidden rounded-[2.5rem] glass-strong p-8 md:p-16"
            >
              <Quote className="absolute top-8 right-8 h-24 w-24 text-white/5" />
              <div className="absolute -top-32 -left-20 h-80 w-80 rounded-full blur-3xl opacity-30" style={{ background: 'radial-gradient(circle, #FF2E93, transparent)' }} />
              <div className="relative grid md:grid-cols-3 gap-10 items-center">
                <div className="md:col-span-2">
                  <div className="flex gap-1 mb-6">
                    {[...Array(5)].map((_, k) => <Star key={k} className="h-4 w-4 fill-neon-orange text-neon-orange" />)}
                  </div>
                  <p className="font-display text-2xl md:text-4xl leading-tight">"{items[i].q}"</p>
                  <div className="mt-8 flex items-center gap-4">
                    <img src={items[i].a} alt={items[i].n} className="h-14 w-14 rounded-full object-cover ring-2 ring-white/20" />
                    <div>
                      <div className="font-semibold">{items[i].n}</div>
                      <div className="text-sm text-white/60">{items[i].r}</div>
                    </div>
                  </div>
                </div>
                <div className="flex md:flex-col gap-2 md:items-end">
                  {items.map((_, k) => (
                    <button key={k} onClick={() => setI(k)} data-cursor="hover"
                      className={`h-1 rounded-full transition-all ${k === i ? 'w-12 bg-white' : 'w-6 bg-white/20'}`} />
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
          <div className="md:hidden flex justify-center gap-2 mt-6">
            <button onClick={prev} className="h-11 w-11 rounded-full glass flex items-center justify-center"><ChevronLeft className="h-5 w-5" /></button>
            <button onClick={next} className="h-11 w-11 rounded-full glass flex items-center justify-center"><ChevronRight className="h-5 w-5" /></button>
          </div>
        </div>
      </div>
    </section>
  );
}
