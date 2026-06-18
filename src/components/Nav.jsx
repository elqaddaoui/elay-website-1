import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import Logo from './Logo.jsx';

const links = [
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#portfolio' },
  { label: 'Process', href: '#process' },
  { label: 'Results', href: '#stats' },
  { label: 'Contact', href: '#contact' },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all ${scrolled ? 'py-3' : 'py-5'}`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className={`flex items-center justify-between rounded-2xl px-4 py-3 transition-all ${scrolled ? 'glass-strong' : ''}`}>
            <a href="#top" className="flex items-center"><Logo /></a>
            <nav className="hidden md:flex items-center gap-1">
              {links.map((l) => (
                <a key={l.href} href={l.href} className="px-4 py-2 text-sm text-white/80 hover:text-white transition-colors rounded-full hover:bg-white/5">
                  {l.label}
                </a>
              ))}
            </nav>
            <a href="#contact" className="hidden md:inline-flex items-center gap-2 rounded-full bg-white text-space px-4 py-2 text-sm font-medium hover:bg-neon-cyan transition-colors">
              Start project <ArrowUpRight className="h-4 w-4" />
            </a>
            <button className="md:hidden p-2 rounded-lg glass" onClick={() => setOpen(true)} aria-label="Open menu">
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-space/95 backdrop-blur-xl md:hidden"
          >
            <div className="flex items-center justify-between px-6 py-5">
              <Logo />
              <button onClick={() => setOpen(false)} className="p-2 rounded-lg glass"><X className="h-5 w-5" /></button>
            </div>
            <nav className="px-6 mt-10 flex flex-col gap-4">
              {links.map((l, i) => (
                <motion.a
                  key={l.href} href={l.href} onClick={() => setOpen(false)}
                  initial={{ x: -30, opacity: 0 }} animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.05 * i }}
                  className="text-4xl font-display font-semibold text-white"
                >
                  {l.label}
                </motion.a>
              ))}
              <a href="#contact" onClick={() => setOpen(false)} className="mt-6 inline-flex items-center gap-2 rounded-full bg-white text-space px-5 py-3 font-medium w-fit">
                Start project <ArrowUpRight className="h-4 w-4" />
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
