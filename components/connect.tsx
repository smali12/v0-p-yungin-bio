'use client';

import { motion } from 'framer-motion';

const platforms = [
  { label: 'SPOTIFY', href: '#' },
  { label: 'APPLE MUSIC', href: '#' },
  { label: 'YOUTUBE', href: '#' },
  { label: 'INSTAGRAM', href: '#' },
  { label: 'TIKTOK', href: '#' },
  { label: 'TWITTER / X', href: '#' },
];

export function Connect() {
  return (
    <section id="connect" className="bg-[#0a0a0a] border-t border-white/5">
      {/* Label bar */}
      <div className="border-b border-white/5 px-6 lg:px-16 py-3 flex items-center gap-4">
        <div className="w-1.5 h-1.5 rounded-full bg-[#8B0000]" />
        <span className="text-[10px] tracking-[0.3em] text-white/40 font-semibold uppercase">Connect</span>
      </div>

      <div className="px-6 lg:px-16 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
        {/* Left — heading + platforms */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <h2
            className="font-display text-white leading-none mb-10"
            style={{ fontSize: 'clamp(2.5rem, 5vw, 5rem)' }}
          >
            STREAM &amp;<br />FOLLOW
          </h2>

          <div className="flex flex-col divide-y divide-white/5">
            {platforms.map((p, i) => (
              <motion.a
                key={i}
                href={p.href}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                viewport={{ once: true }}
                className="group flex items-center justify-between py-4 hover:text-[#C9A84C] transition-colors duration-200"
              >
                <span className="text-[11px] tracking-[0.2em] text-white/60 group-hover:text-[#C9A84C] font-semibold transition-colors duration-200">
                  {p.label}
                </span>
                <svg className="w-4 h-4 text-white/20 group-hover:text-[#C9A84C] transition-colors duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Right — booking box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          viewport={{ once: true }}
          className="flex flex-col justify-between"
        >
          <div>
            <p className="text-[#C9A84C] text-[10px] tracking-[0.35em] font-semibold mb-6 uppercase">Bookings &amp; Features</p>
            <h3
              className="font-display text-white leading-tight mb-8"
              style={{ fontSize: 'clamp(1.8rem, 3vw, 3rem)' }}
            >
              WORK WITH<br />P YUNGIN
            </h3>
            <p className="text-white/50 text-sm leading-relaxed mb-10 max-w-sm">
              For features, show bookings, collaborations, and all other inquiries — reach out below. All serious inquiries responded to.
            </p>
          </div>

          <div className="border border-white/10 p-8">
            <p className="text-white/30 text-[10px] tracking-[0.3em] uppercase font-semibold mb-3">Contact</p>
            <a
              href="mailto:contact@pyungin.com"
              className="text-white text-lg font-semibold hover:text-[#C9A84C] transition-colors duration-200"
            >
              contact@pyungin.com
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
