'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

export function Bio() {
  return (
    <section id="about" className="bg-[#0a0a0a] relative">
      {/* Section header */}
      <div className="border-t border-b border-white/10 px-8 lg:px-20 py-4 flex items-center gap-6">
        <div className="w-3 h-3 bg-[#8B0000]" />
        <span className="text-[10px] tracking-[0.4em] text-white/50 font-bold uppercase">The Artist</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* Large portrait photo */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.9 }}
          viewport={{ once: true }}
          className="relative w-full aspect-[3/4] lg:aspect-auto lg:min-h-[800px] order-2 lg:order-1 overflow-hidden"
        >
          <Image
            src="/images/studio-1.jpeg"
            alt="P Yungin in the studio"
            fill
            className="object-cover object-top"
          />
          {/* Scan lines */}
          <div className="absolute inset-0 scan-lines opacity-20" />
          {/* Gradient fade */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#0a0a0a]/60 hidden lg:block" />
          {/* Bottom fade */}
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0a0a0a] to-transparent" />
          
          {/* Corner accent */}
          <div className="absolute bottom-8 left-8 w-16 h-16 border-b-4 border-l-4 border-[#C9A84C]" />
        </motion.div>

        {/* Bio text */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          viewport={{ once: true }}
          className="flex flex-col justify-center px-10 lg:px-20 py-20 lg:py-28 order-1 lg:order-2 relative"
        >
          {/* Corner decorations */}
          <div className="absolute top-12 right-12 w-16 h-16 border-t border-r border-white/10 hidden lg:block" />
          
          <span className="tape-label mb-8 self-start">Bio</span>

          <h2
            className="font-display text-white leading-[0.9] mb-6"
            style={{ fontSize: 'clamp(3rem, 6vw, 5.5rem)' }}
          >
            P YUNGIN
          </h2>
          
          <p className="text-[#C9A84C] text-xs tracking-[0.3em] font-bold mb-8 uppercase">
            Baton Rouge, Louisiana
          </p>

          <div className="w-16 h-1 bg-[#8B0000] mb-8" />

          <p className="text-white/60 text-base leading-relaxed mb-6 max-w-lg">
            Hailing from the streets with a pen sharper than most, P Yungin has been putting in work since day one. Every project is a chapter. Raw, honest, and built to last.
          </p>
          <p className="text-white/60 text-base leading-relaxed mb-12 max-w-lg">
            From the breakout debut to Kamrein and Retaliation, his catalog speaks for itself. In the booth, on stage, or in the streets. P Yungin shows up every time.
          </p>

          {/* Stats row */}
          <div className="grid grid-cols-3 gap-0 border-t border-white/10 pt-10">
            {[
              { value: '6+', label: 'Projects' },
              { value: '100K+', label: 'Streams' },
              { value: 'NBA', label: 'Affiliate' },
            ].map((stat, i) => (
              <div key={i} className={`${i > 0 ? 'pl-6 lg:pl-10 border-l border-white/10' : 'pr-6 lg:pr-10'}`}>
                <p
                  className="font-display text-[#C9A84C] leading-none mb-2"
                  style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}
                >
                  {stat.value}
                </p>
                <p className="text-white/40 text-[10px] tracking-[0.25em] uppercase font-bold">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
