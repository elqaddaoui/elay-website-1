import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const categories = ['All', 'Web Design', 'Social Media', 'Motion Design', 'Interior Design', 'Branding', 'Marketing'];

const projects = [
  { id: 1, title: 'Nova Atelier', cat: 'Branding', year: 2025,
    img: 'https://images.unsplash.com/photo-1561070791-2526d30994b8?w=1200&q=80', tag: 'Identity System' },
  { id: 2, title: 'Lumen Studio', cat: 'Web Design', year: 2025,
    img: 'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?w=1200&q=80', tag: 'Headless Website' },
  { id: 3, title: 'Pulse Reels', cat: 'Social Media', year: 2025,
    img: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=1200&q=80', tag: 'Content Engine' },
  { id: 4, title: 'Helix Motion', cat: 'Motion Design', year: 2024,
    img: 'https://images.unsplash.com/photo-1633899306328-c5e70574aaa2?w=1200&q=80', tag: '3D Brand Film' },
  { id: 5, title: 'Casa Aurora', cat: 'Interior Design', year: 2024,
    img: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1200&q=80', tag: 'Hospitality Suite' },
  { id: 6, title: 'Volt Campaign', cat: 'Marketing', year: 2025,
    img: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=1200&q=80', tag: 'Growth Funnel' },
  { id: 7, title: 'Orbit Commerce', cat: 'Web Design', year: 2024,
    img: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=1200&q=80', tag: 'E-commerce Platform' },
  { id: 8, title: 'Mirage Identity', cat: 'Branding', year: 2025,
    img: 'https://images.unsplash.com/photo-1634986666676-ec8fd927c23d?w=1200&q=80', tag: 'Rebrand' },
  { id: 9, title: 'Echo Loop', cat: 'Motion Design', year: 2025,
    img: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=1200&q=80', tag: 'Title Sequence' },
];

export default function Portfolio() {
  const [filter, setFilter] = useState('All');
  const list = useMemo(
    () => (filter === 'All' ? projects : projects.filter((p) => p.cat === filter)),
    [filter]
  );

  return (
    <section id="portfolio" className="relative py-28 md:py-40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
          <div>
            <div className="text-xs uppercase tracking-[0.3em] text-white/50 mb-4">— Selected Work</div>
            <h2 className="font-display text-5xl md:text-7xl font-semibold tracking-tight">
              Work that<br />
              <span className="text-gradient-static">earns attention.</span>
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c} onClick={() => setFilter(c)} data-cursor="hover"
                className={`px-4 py-2 rounded-full text-sm border transition-all
                  ${filter === c
                    ? 'bg-white text-space border-white'
                    : 'border-white/15 text-white/70 hover:text-white hover:border-white/40'}`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <motion.a
                key={p.id} href="#contact"
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.45, delay: i * 0.04 }}
                className={`group relative overflow-hidden rounded-3xl glass aspect-[4/5] ${i % 5 === 0 ? 'md:row-span-2 md:aspect-[4/9]' : ''}`}
                data-cursor="hover"
              >
                <img
                  src={p.img} alt={p.title} loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-space via-space/40 to-transparent opacity-90" />
                <div className="absolute inset-x-0 bottom-0 p-6 flex items-end justify-between">
                  <div>
                    <div className="text-xs font-mono uppercase tracking-widest text-white/60">{p.cat} · {p.year}</div>
                    <div className="font-display text-2xl md:text-3xl mt-2 font-semibold">{p.title}</div>
                    <div className="mt-1 text-sm text-white/70">{p.tag}</div>
                  </div>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-space transition-transform group-hover:rotate-45">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
                <div className="absolute top-4 left-4 px-3 py-1 rounded-full glass text-[11px] font-mono uppercase tracking-widest">
                  0{p.id}
                </div>
              </motion.a>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
