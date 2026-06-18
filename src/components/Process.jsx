import React from 'react';
import { motion } from 'framer-motion';
import { Compass, PenTool, Layers, Rocket, LineChart } from 'lucide-react';

const steps = [
  { n: '01', t: 'Discover', d: 'Workshops, audits and research that translate ambition into a creative brief.', icon: Compass, c: '#FF7A1A' },
  { n: '02', t: 'Define', d: 'Strategy, positioning and a clear creative direction signed off before pixels.', icon: PenTool, c: '#FF2E93' },
  { n: '03', t: 'Design', d: 'Concept exploration, identity systems and high-fidelity prototypes.', icon: Layers, c: '#8B30FF' },
  { n: '04', t: 'Develop', d: 'Production-grade build with motion, accessibility and performance baked in.', icon: Rocket, c: '#2E7BFF' },
  { n: '05', t: 'Deploy & Grow', d: 'Launch, measure, iterate. We stay in the room after go-live.', icon: LineChart, c: '#00E5FF' },
];

export default function Process() {
  return (
    <section id="process" className="relative py-28 md:py-40 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-16 grid md:grid-cols-2 gap-6 items-end">
          <div>
            <div className="text-xs uppercase tracking-[0.3em] text-white/50 mb-4">— How we work</div>
            <h2 className="font-display text-5xl md:text-7xl font-semibold tracking-tight">
              A process tuned<br />
              <span className="text-gradient-static">for great outcomes.</span>
            </h2>
          </div>
          <p className="text-white/60 max-w-md md:justify-self-end">
            Five focused phases. Tight feedback loops. No agency theatre — just craft and clarity from
            kickoff to launch.
          </p>
        </div>

        <div className="relative">
          {/* center line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px hidden md:block" style={{ background: 'linear-gradient(180deg, transparent, rgba(255,255,255,0.2), transparent)' }} />
          <div className="space-y-10 md:space-y-24">
            {steps.map((s, i) => {
              const Icon = s.icon;
              const left = i % 2 === 0;
              return (
                <motion.div
                  key={s.n}
                  initial={{ opacity: 0, y: 60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.6 }}
                  className={`relative grid md:grid-cols-2 gap-6 items-center`}
                >
                  <div className={`${left ? 'md:order-1' : 'md:order-2 md:text-right'}`}>
                    <div className="glass rounded-3xl p-8 relative overflow-hidden">
                      <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full blur-3xl opacity-40" style={{ background: s.c }} />
                      <div className="flex items-center gap-4 mb-4">
                        <div className="h-12 w-12 rounded-2xl flex items-center justify-center" style={{ background: `linear-gradient(135deg, ${s.c}, transparent)` }}>
                          <Icon className="h-5 w-5 text-white" />
                        </div>
                        <span className="font-mono text-xs uppercase tracking-widest text-white/40">Phase {s.n}</span>
                      </div>
                      <h3 className="font-display text-3xl md:text-4xl font-semibold">{s.t}</h3>
                      <p className="mt-3 text-white/70 max-w-md">{s.d}</p>
                    </div>
                  </div>
                  <div className={`${left ? 'md:order-2' : 'md:order-1'} hidden md:flex justify-center`}>
                    <motion.div
                      animate={{ rotate: 360 }} transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
                      className="h-32 w-32 rounded-full ring-conic p-[2px]"
                    >
                      <div className="h-full w-full rounded-full bg-space flex items-center justify-center">
                        <span className="font-display text-3xl text-gradient-static">{s.n}</span>
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
