import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const stats = [
  { v: 120, suf: '+', l: 'Projects launched' },
  { v: 47, suf: 'M', l: 'Impressions driven' },
  { v: 14, suf: '', l: 'Countries served' },
  { v: 98, suf: '%', l: 'Client retention' },
];

function Counter({ to, suf }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const duration = 1600;
    const start = performance.now();
    let raf;
    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(to * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);
  return <span ref={ref}>{val}{suf}</span>;
}

export default function Stats() {
  return (
    <section id="stats" className="relative py-28 md:py-40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-[2.5rem] glass-strong p-8 md:p-16">
          <div className="absolute -top-40 -left-20 h-[420px] w-[420px] rounded-full blur-3xl opacity-40" style={{ background: 'radial-gradient(circle, #8B30FF, transparent 60%)' }} />
          <div className="absolute -bottom-40 -right-20 h-[420px] w-[420px] rounded-full blur-3xl opacity-40" style={{ background: 'radial-gradient(circle, #00E5FF, transparent 60%)' }} />

          <div className="relative grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="text-xs uppercase tracking-[0.3em] text-white/50 mb-4">— Results in numbers</div>
              <h2 className="font-display text-5xl md:text-6xl font-semibold tracking-tight">
                Work that <span className="text-gradient-static">moves the metrics</span>.
              </h2>
              <p className="mt-6 text-white/70 max-w-lg">
                We treat KPIs as a creative constraint. Below is what eight years of obsessive craft and
                growth thinking compound into.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {stats.map((s, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="rounded-3xl bg-white/5 border border-white/10 p-6 md:p-8"
                >
                  <div className="font-display text-5xl md:text-6xl font-semibold text-gradient">
                    <Counter to={s.v} suf={s.suf} />
                  </div>
                  <div className="mt-3 text-xs uppercase tracking-widest text-white/60">{s.l}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
