import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, Sparkles, Play } from 'lucide-react';

export default function Hero() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, -120]);
  const y2 = useTransform(scrollY, [0, 500], [0, 80]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);

  return (
    <section id="top" className="relative min-h-[100svh] overflow-hidden pt-28 md:pt-36">
      {/* Animated background blobs inspired by logo shapes */}
      <motion.div style={{ y: y1 }} className="pointer-events-none absolute -top-32 -left-32 h-[520px] w-[520px] rounded-full blur-3xl opacity-50"
        animate={{ scale: [1, 1.1, 1], rotate: [0, 30, 0] }} transition={{ duration: 18, repeat: Infinity }}
        // gradient
      >
        <div className="h-full w-full rounded-full" style={{ background: 'radial-gradient(circle, #FF7A1A, transparent 60%)' }} />
      </motion.div>
      <motion.div style={{ y: y2 }} className="pointer-events-none absolute top-20 -right-20 h-[480px] w-[480px] rounded-full blur-3xl opacity-50"
        animate={{ scale: [1, 1.15, 1], rotate: [0, -25, 0] }} transition={{ duration: 22, repeat: Infinity }}>
        <div className="h-full w-full rounded-full" style={{ background: 'radial-gradient(circle, #8B30FF, transparent 60%)' }} />
      </motion.div>
      <motion.div className="pointer-events-none absolute bottom-0 left-1/3 h-[400px] w-[400px] rounded-full blur-3xl opacity-40"
        animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 14, repeat: Infinity }}>
        <div className="h-full w-full rounded-full" style={{ background: 'radial-gradient(circle, #00E5FF, transparent 60%)' }} />
      </motion.div>

      {/* Grid background */}
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="absolute inset-0 noise" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div style={{ opacity }} className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-xs uppercase tracking-[0.2em] text-white/80"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-neon-cyan animate-ping opacity-60" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-neon-cyan" />
            </span>
            Creative Technology Studio — Available 2026
          </motion.div>

          <h1 className="mt-8 font-display font-semibold leading-[0.92] tracking-tight">
            <motion.span
              initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.8, delay: 0.3 }}
              className="block text-[14vw] md:text-[8.2vw]"
            >
              We design
            </motion.span>
            <motion.span
              initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.8, delay: 0.45 }}
              className="block text-[14vw] md:text-[8.2vw] text-gradient"
            >
              the future of
            </motion.span>
            <motion.span
              initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.8, delay: 0.6 }}
              className="block text-[14vw] md:text-[8.2vw]"
            >
              digital brands.
            </motion.span>
          </h1>

          <div className="mt-10 grid md:grid-cols-12 gap-6 items-end">
            <motion.p
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}
              className="md:col-span-5 text-lg text-white/70 max-w-xl"
            >
              Elay Digital is a global creative technology agency engineering premium brand experiences across web, motion, social, and space.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.95 }}
              className="md:col-span-7 flex flex-wrap items-center gap-3 md:justify-end"
            >
              <a href="#contact" data-cursor="hover" className="group relative inline-flex items-center gap-3 rounded-full bg-white text-space px-6 py-4 text-sm font-medium overflow-hidden">
                <span className="relative z-10">Start a project</span>
                <span className="relative z-10 inline-flex h-7 w-7 items-center justify-center rounded-full bg-space text-white transition-transform group-hover:rotate-45">
                  <Sparkles className="h-3.5 w-3.5" />
                </span>
                <span className="absolute inset-0 bg-gradient-to-r from-neon-orange via-neon-pink to-neon-purple opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
              <a href="#portfolio" data-cursor="hover" className="group inline-flex items-center gap-3 rounded-full glass px-6 py-4 text-sm font-medium hover:bg-white/10">
                <Play className="h-4 w-4 text-neon-cyan" /> Watch reel
              </a>
            </motion.div>
          </div>

          {/* Stats strip */}
          <motion.div
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1 }}
            className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4"
          >
            {[
              { k: '120+', v: 'Projects shipped' },
              { k: '14', v: 'Countries served' },
              { k: '8 yrs', v: 'In the craft' },
              { k: '4.9/5', v: 'Client rating' },
            ].map((s, i) => (
              <div key={i} className="glass rounded-2xl p-5">
                <div className="font-display text-3xl text-gradient-static">{s.k}</div>
                <div className="mt-1 text-xs text-white/60 uppercase tracking-widest">{s.v}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Floating logo-inspired shape */}
        <motion.div
          aria-hidden
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}
          className="hidden lg:block absolute right-8 top-32 z-0"
        >
          <motion.div animate={{ rotate: 360 }} transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
            className="h-64 w-64 rounded-full ring-conic opacity-30 blur-md" />
        </motion.div>

        <motion.a
          href="#services"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3 }}
          className="absolute left-1/2 -translate-x-1/2 bottom-6 inline-flex flex-col items-center gap-2 text-xs uppercase tracking-[0.25em] text-white/60"
        >
          <span>Scroll</span>
          <motion.span animate={{ y: [0, 8, 0] }} transition={{ duration: 1.8, repeat: Infinity }}>
            <ArrowDown className="h-4 w-4" />
          </motion.span>
        </motion.a>
      </div>
    </section>
  );
}
