import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, MessageCircle, Mail, MapPin, ArrowUpRight, Send } from 'lucide-react';

export default function Contact() {
  const [sent, setSent] = useState(false);
  const onSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };
  return (
    <section id="contact" className="relative py-28 md:py-40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-[2.5rem] glass-strong p-8 md:p-16">
          <div className="absolute -top-40 -right-20 h-[480px] w-[480px] rounded-full blur-3xl opacity-40" style={{ background: 'radial-gradient(circle, #FF7A1A, transparent 60%)' }} />
          <div className="absolute -bottom-40 -left-20 h-[480px] w-[480px] rounded-full blur-3xl opacity-30" style={{ background: 'radial-gradient(circle, #2E7BFF, transparent 60%)' }} />

          <div className="relative grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5">
              <div className="text-xs uppercase tracking-[0.3em] text-white/50 mb-4">— Let’s build</div>
              <h2 className="font-display text-5xl md:text-7xl font-semibold tracking-tight leading-[0.95]">
                Have a<br />
                <span className="text-gradient-static">vision?</span><br />
                Let’s ship it.
              </h2>
              <p className="mt-6 text-white/70 max-w-md">
                Tell us about your brand, your timeline and the outcomes you want. We reply within one business day.
              </p>

              <div className="mt-10 space-y-3">
                <a href="tel:+2120626900460" data-cursor="hover" className="group flex items-center justify-between gap-4 rounded-2xl bg-white/5 border border-white/10 p-4 hover:bg-white/10 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="h-11 w-11 rounded-xl bg-gradient-to-br from-neon-orange to-neon-pink flex items-center justify-center">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-xs uppercase tracking-widest text-white/50">Phone</div>
                      <div className="font-medium">(+212) 0626 900 460</div>
                    </div>
                  </div>
                  <ArrowUpRight className="h-5 w-5 text-white/60 group-hover:rotate-45 transition-transform" />
                </a>
                <a href="https://wa.me/2120708014480" target="_blank" rel="noreferrer" data-cursor="hover" className="group flex items-center justify-between gap-4 rounded-2xl bg-white/5 border border-white/10 p-4 hover:bg-white/10 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="h-11 w-11 rounded-xl bg-gradient-to-br from-neon-purple to-neon-cyan flex items-center justify-center">
                      <MessageCircle className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-xs uppercase tracking-widest text-white/50">WhatsApp</div>
                      <div className="font-medium">(+212) 0708 014 480</div>
                    </div>
                  </div>
                  <ArrowUpRight className="h-5 w-5 text-white/60 group-hover:rotate-45 transition-transform" />
                </a>
                <a href="mailto:hello@elaydigital.com" data-cursor="hover" className="group flex items-center justify-between gap-4 rounded-2xl bg-white/5 border border-white/10 p-4 hover:bg-white/10 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="h-11 w-11 rounded-xl bg-gradient-to-br from-neon-blue to-neon-purple flex items-center justify-center">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-xs uppercase tracking-widest text-white/50">Email</div>
                      <div className="font-medium">hello@elaydigital.com</div>
                    </div>
                  </div>
                  <ArrowUpRight className="h-5 w-5 text-white/60 group-hover:rotate-45 transition-transform" />
                </a>
                <div className="flex items-center gap-4 rounded-2xl bg-white/5 border border-white/10 p-4">
                  <div className="h-11 w-11 rounded-xl bg-gradient-to-br from-neon-cyan to-neon-orange flex items-center justify-center">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-widest text-white/50">Studio</div>
                    <div className="font-medium">Casablanca · Remote worldwide</div>
                  </div>
                </div>
              </div>
            </div>

            <form onSubmit={onSubmit} className="lg:col-span-7 grid gap-4">
              <div className="grid md:grid-cols-2 gap-4">
                <Field label="Your name" name="name" placeholder="Jane Cooper" />
                <Field label="Email" name="email" type="email" placeholder="jane@studio.co" />
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <Field label="Company" name="company" placeholder="Studio name" />
                <SelectField label="Service" name="service" options={['Web Design', 'Branding', 'Motion Design', 'Social Media', 'Interior Design', 'Marketing']} />
              </div>
              <SelectField label="Budget" name="budget" options={['Under $10K', '$10K – $30K', '$30K – $80K', '$80K +']} />
              <div>
                <label className="block text-xs uppercase tracking-widest text-white/50 mb-2">Project brief</label>
                <textarea required name="brief" rows={5} placeholder="A few words about your project, goals, and timeline…" className="w-full rounded-2xl bg-white/5 border border-white/10 p-4 text-white placeholder:text-white/30 focus:outline-none focus:border-neon-cyan/60 transition-colors resize-none" />
              </div>
              <motion.button
                whileTap={{ scale: 0.98 }}
                type="submit" data-cursor="hover"
                className="group relative inline-flex items-center justify-center gap-3 rounded-full bg-white text-space px-6 py-4 text-sm font-medium overflow-hidden"
              >
                <span className="relative z-10">{sent ? 'Message sent — talk soon.' : 'Send brief'}</span>
                <Send className="relative z-10 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                <span className="absolute inset-0 bg-gradient-to-r from-neon-orange via-neon-pink to-neon-purple opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.button>
              <p className="text-xs text-white/40">By submitting, you agree to be contacted about your project. We never share your data.</p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({ label, name, type = 'text', placeholder }) {
  return (
    <div>
      <label className="block text-xs uppercase tracking-widest text-white/50 mb-2">{label}</label>
      <input required name={name} type={type} placeholder={placeholder}
        className="w-full rounded-2xl bg-white/5 border border-white/10 p-4 text-white placeholder:text-white/30 focus:outline-none focus:border-neon-cyan/60 transition-colors" />
    </div>
  );
}

function SelectField({ label, name, options }) {
  return (
    <div>
      <label className="block text-xs uppercase tracking-widest text-white/50 mb-2">{label}</label>
      <select required name={name} defaultValue=""
        className="w-full rounded-2xl bg-white/5 border border-white/10 p-4 text-white focus:outline-none focus:border-neon-cyan/60 transition-colors">
        <option value="" disabled>Select an option</option>
        {options.map((o) => <option key={o} value={o} className="bg-space">{o}</option>)}
      </select>
    </div>
  );
}
