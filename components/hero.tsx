'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

export function Hero() {
  return (
    <section className="relative w-full h-screen min-h-[700px] overflow-hidden">
      {/* Full-bleed background photo */}
      <Image
        src="/images/portrait-2.jpeg"
        alt="P Yungin"
        fill
        priority
        className="object-cover object-center"
      />

      {/* Heavy dark overlay — bottom is darker so text pops */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/50 to-transparent" />
      <div className="absolute inset-0 bg-[#0a0a0a]/20" />

      {/* Content — pinned to bottom */}
      <div className="absolute bottom-0 left-0 right-0 px-6 lg:px-16 pb-14 lg:pb-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
        >
          {/* Label line */}
          <p className="text-[#C9A84C] text-[10px] tracking-[0.35em] font-semibold mb-4 uppercase">
            Official Artist
          </p>

          {/* Giant name */}
          <h1
            className="font-display text-white leading-none mb-6"
            style={{ fontSize: 'clamp(4rem, 14vw, 13rem)' }}
          >
            P&nbsp;YUNGIN
          </h1>

          {/* Divider + tagline row */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-10 mb-8">
            <div className="h-px w-16 bg-[#8B0000]" />
            <p className="text-white/50 text-sm tracking-widest uppercase font-medium">
              Rap &nbsp;/&nbsp; Hip-Hop &nbsp;/&nbsp; Trap
            </p>
          </div>

          {/* CTA row */}
          <div className="flex flex-wrap gap-4">
            <a
              href="#music"
              className="bg-[#8B0000] text-white text-[11px] tracking-[0.2em] font-semibold px-8 py-3 hover:bg-[#a80000] transition-colors duration-200"
            >
              LISTEN NOW
            </a>
            <a
              href="#about"
              className="border border-white/30 text-white text-[11px] tracking-[0.2em] font-semibold px-8 py-3 hover:border-white/70 transition-colors duration-200"
            >
              MORE
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 right-8 lg:right-16 flex flex-col items-center gap-2"
      >
        <div className="w-px h-12 bg-white/20" />
        <span className="text-white/30 text-[9px] tracking-[0.3em] rotate-90 origin-center translate-x-3">SCROLL</span>
      </motion.div>
    </section>
  );
}
