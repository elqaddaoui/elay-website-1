import React from 'react';
import Logo from './Logo.jsx';
import { Instagram, Twitter, Linkedin, Github } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative pt-16 pb-10 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <Logo />
            <p className="mt-4 text-white/60 max-w-sm">
              A global creative technology agency engineering premium brand experiences across web, motion, social, and space.
            </p>
            <div className="mt-6 flex gap-3">
              {[Instagram, Twitter, Linkedin, Github].map((I, k) => (
                <a key={k} href="#" data-cursor="hover" className="h-10 w-10 rounded-full glass flex items-center justify-center hover:bg-white/10 transition-colors">
                  <I className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
          <FooterCol title="Studio" links={['About', 'Process', 'Careers', 'Press']} />
          <FooterCol title="Services" links={['Web Design', 'Branding', 'Motion', 'Marketing']} />
          <FooterCol title="Contact" links={['(+212) 0626 900 460', '(+212) 0708 014 480', 'hello@elaydigital.com', 'Casablanca, MA']} />
        </div>

        <div className="mt-14 flex flex-col md:flex-row items-center justify-between gap-4 pt-6 border-t border-white/10">
          <p className="text-xs text-white/40">© {new Date().getFullYear()} Elay Digital. All rights reserved.</p>
          <p className="text-xs text-white/40 font-mono">Designed & engineered in-house — v1.0</p>
        </div>

        {/* Giant brand wordmark */}
        <div aria-hidden className="mt-10 select-none text-center">
          <div className="font-display font-semibold text-[22vw] leading-none text-gradient opacity-40">
            ELAY
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }) {
  return (
    <div className="md:col-span-2">
      <div className="text-xs uppercase tracking-widest text-white/50 mb-4">{title}</div>
      <ul className="space-y-2">
        {links.map((l) => (
          <li key={l}><a href="#" className="text-sm text-white/80 hover:text-white transition-colors">{l}</a></li>
        ))}
      </ul>
    </div>
  );
}
