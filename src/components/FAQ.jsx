import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';

const faqs = [
  { q: 'What kind of projects does Elay take on?',
    a: 'We partner with ambitious founders, scale-ups and established brands across web, branding, motion, social, marketing and interior design. If craft and outcome matter to you, we’re probably a fit.' },
  { q: 'How long does a typical engagement last?',
    a: 'Sprints start at 2 weeks for focused work. Full identity or web projects run 6 to 12 weeks. Long-term partnerships are structured as quarterly retainers.' },
  { q: 'Do you work with international clients?',
    a: 'Yes. We collaborate remotely with teams across Europe, MENA, Africa and North America, with async-friendly workflows and async-quality documentation.' },
  { q: 'What does it cost to work with you?',
    a: 'Projects typically start at $8K for focused engagements. Identity systems and websites range from $18K to $90K+ depending on scope, depth and motion.' },
  { q: 'Do you offer ongoing support after launch?',
    a: 'Always. Every launch ships with a 30-day care period, plus optional growth retainers covering iteration, CRO, content and motion systems.' },
  { q: 'How do we get started?',
    a: 'Share a short brief through the contact section. We reply within one business day with availability, next steps and a proposed shape for the project.' },
];

export default function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section className="relative py-28 md:py-40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <div className="text-xs uppercase tracking-[0.3em] text-white/50 mb-4">— Questions</div>
            <h2 className="font-display text-5xl md:text-6xl font-semibold tracking-tight">
              Answers,<br />
              <span className="text-gradient-static">straight up.</span>
            </h2>
            <p className="mt-6 text-white/60 max-w-sm">
              Can’t find what you’re looking for? Send a message — we reply within a day, every day.
            </p>
          </div>
          <div className="lg:col-span-8 flex flex-col gap-3">
            {faqs.map((f, i) => {
              const isOpen = open === i;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="rounded-2xl glass overflow-hidden"
                >
                  <button
                    data-cursor="hover"
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="w-full flex items-center justify-between gap-6 p-6 text-left"
                  >
                    <span className="font-display text-lg md:text-2xl">{f.q}</span>
                    <motion.span animate={{ rotate: isOpen ? 45 : 0 }} className="shrink-0 h-10 w-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
                      <Plus className="h-4 w-4" />
                    </motion.span>
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="px-6 pb-6 text-white/70 max-w-2xl">{f.a}</div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
