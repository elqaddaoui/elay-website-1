import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Globe, Share2, Film, Home, PenTool, Megaphone, ArrowUpRight } from 'lucide-react';

const services = [
  { id: 1, title: 'Web Design', icon: Globe, color: 'from-neon-orange to-neon-pink',
    tags: ['UI/UX', 'Webflow', 'React', 'Headless'],
    desc: 'High-converting, story-driven websites engineered for performance and emotion.' },
  { id: 2, title: 'Social Media', icon: Share2, color: 'from-neon-pink to-neon-purple',
    tags: ['Strategy', 'Content', 'Community', 'Reels'],
    desc: 'Cinematic content systems that turn followers into a culture around your brand.' },
  { id: 3, title: 'Motion Design', icon: Film, color: 'from-neon-purple to-neon-blue',
    tags: ['3D', 'After Effects', 'Cinema 4D', 'VFX'],
    desc: 'Kinetic identities, product films, and frame-perfect motion that moves people.' },
  { id: 4, title: 'Interior Design', icon: Home, color: 'from-neon-blue to-neon-cyan',
    tags: ['Concept', '3D Viz', 'Materials', 'Lighting'],
    desc: 'Spatial storytelling that translates brand DNA into atmosphere and material.' },
  { id: 5, title: 'Branding', icon: PenTool, color: 'from-neon-cyan to-neon-orange',
    tags: ['Identity', 'Strategy', 'Naming', 'Guidelines'],
    desc: 'Iconic brand systems built to scale across every surface, screen and city.' },
  { id: 6, title: 'Digital Marketing', icon: Megaphone, color: 'from-neon-orange to-neon-purple',
    tags: ['SEO', 'Paid Ads', 'CRO', 'Analytics'],
    desc: 'Growth engineering with creative at the core — campaigns that compound.' },
];

export default function Services() {
  const [active, setActive] = useState(0);
  return (
    <section id="services" className="relative py-28 md:py-40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <div className="text-xs uppercase tracking-[0.3em] text-white/50 mb-4">— Capabilities</div>
            <h2 className="font-display text-5xl md:text-7xl font-semibold tracking-tight">
              Six disciplines.<br />
              <span className="text-gradient-static">One studio.</span>
            </h2>
          </div>
          <p className="max-w-md text-white/60">
            We blend strategy, design and code into a unified creative engine — so every touchpoint
            of your brand performs as art and as system.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {services.map((s, i) => {
            const Icon = s.icon;
            const isActive = active === i;
            return (
              <motion.div
                key={s.id}
                onMouseEnter={() => setActive(i)}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className={`group relative overflow-hidden rounded-3xl glass p-6 md:p-8 transition-all duration-500 cursor-pointer
                  ${isActive ? 'lg:col-span-6 lg:row-span-2' : 'lg:col-span-3'}`}
                data-cursor="hover"
              >
                <div className={`absolute -inset-px rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`}
                  style={{ background: `linear-gradient(135deg, rgba(255,122,26,0.15), rgba(139,48,255,0.15), rgba(0,229,255,0.15))` }} />

                <div className="relative z-10 flex items-start justify-between">
                  <div className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${s.color}`}>
                    <Icon className="h-5 w-5 text-white" />
                  </div>
                  <span className="text-xs text-white/40 font-mono">0{s.id}</span>
                </div>

                <div className="relative z-10 mt-8">
                  <h3 className="font-display text-3xl md:text-4xl font-semibold">{s.title}</h3>
                  <p className={`mt-3 text-white/60 text-sm md:text-base transition-all ${isActive ? 'opacity-100 max-h-40' : 'opacity-70 max-h-12 overflow-hidden lg:opacity-0 lg:max-h-0'}`}>
                    {s.desc}
                  </p>

                  <div className={`mt-6 flex flex-wrap gap-2 transition-opacity ${isActive ? 'opacity-100' : 'lg:opacity-0'}`}>
                    {s.tags.map((t) => (
                      <span key={t} className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] text-white/70 font-mono">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="relative z-10 mt-8 flex items-center justify-between">
                  <span className="text-xs uppercase tracking-widest text-white/40">Discipline</span>
                  <ArrowUpRight className="h-5 w-5 text-white/60 group-hover:text-white group-hover:rotate-45 transition-all" />
                </div>

                {/* decorative glow */}
                <div className={`absolute -bottom-20 -right-20 h-48 w-48 rounded-full blur-3xl opacity-30 bg-gradient-to-br ${s.color}`} />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
