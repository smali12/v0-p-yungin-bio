'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

export function Bio() {
  return (
    <section id="about" className="bg-[#0a0a0a] border-t border-white/5">
      {/* Label bar */}
      <div className="border-b border-white/5 px-6 lg:px-16 py-3 flex items-center gap-4">
        <div className="w-1.5 h-1.5 rounded-full bg-[#C9A84C]" />
        <span className="text-[10px] tracking-[0.3em] text-white/40 font-semibold uppercase">The Artist</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* Left — large portrait photo, full bleed */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.9 }}
          viewport={{ once: true }}
          className="relative w-full aspect-[3/4] lg:aspect-auto lg:min-h-[700px] order-2 lg:order-1"
        >
          <Image
            src="/images/studio-1.jpeg"
            alt="P Yungin in the studio"
            fill
            className="object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#0a0a0a]/40 hidden lg:block" />
        </motion.div>

        {/* Right — bio text */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          viewport={{ once: true }}
          className="flex flex-col justify-center px-8 lg:px-16 py-16 lg:py-24 order-1 lg:order-2"
        >
          <h2
            className="font-display text-white leading-none mb-8"
            style={{ fontSize: 'clamp(3rem, 5vw, 5.5rem)' }}
          >
            P&nbsp;YUNGIN
          </h2>

          <div className="w-10 h-px bg-[#8B0000] mb-8" />

          <p className="text-white/60 text-base leading-relaxed mb-6 max-w-lg">
            Hailing from the streets with a pen sharper than most, P Yungin has been putting in the work since day one. Every project is a chapter — raw, honest, and built to last.
          </p>
          <p className="text-white/60 text-base leading-relaxed mb-12 max-w-lg">
            From the breakout debut to Kamrein and Retaliation, his catalog proves one thing: the growth is real. In the booth, on stage, or in the streets — P Yungin shows up.
          </p>

          {/* Stats row */}
          <div className="grid grid-cols-3 gap-0 border-t border-white/10 pt-8">
            {[
              { value: '6+', label: 'Projects' },
              { value: '100K+', label: 'Streams' },
              { value: 'NBA', label: 'Affil.' },
            ].map((stat, i) => (
              <div key={i} className={`pr-6 ${i > 0 ? 'pl-6 border-l border-white/10' : ''}`}>
                <p
                  className="font-display text-[#C9A84C] leading-none mb-1"
                  style={{ fontSize: 'clamp(1.8rem, 3vw, 2.8rem)' }}
                >
                  {stat.value}
                </p>
                <p className="text-white/40 text-[10px] tracking-[0.2em] uppercase font-semibold">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
