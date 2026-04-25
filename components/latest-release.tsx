'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

export function LatestRelease() {
  return (
    <section id="music" className="bg-[#0a0a0a] relative">
      {/* Red accent line */}
      <div className="absolute top-0 right-0 w-1 h-full bg-[#8B0000] hidden lg:block" />
      
      {/* Section header */}
      <div className="border-t border-b border-white/10 px-8 lg:px-20 py-4 flex items-center gap-6">
        <div className="w-3 h-3 bg-[#C9A84C]" />
        <span className="text-[10px] tracking-[0.4em] text-white/50 font-bold uppercase">New Music</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* Album cover */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative aspect-square lg:aspect-auto lg:min-h-[650px] overflow-hidden"
        >
          <Image
            src="/images/album-retaliation.jpg"
            alt="Retaliation Album"
            fill
            className="object-cover object-center"
          />
          {/* Scan lines overlay */}
          <div className="absolute inset-0 scan-lines opacity-20" />
          {/* Corner accent */}
          <div className="absolute top-0 left-0 w-16 h-16 border-t-4 border-l-4 border-[#8B0000]" />
        </motion.div>

        {/* Text side */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="flex flex-col justify-center px-10 lg:px-20 py-16 lg:py-24 bg-[#080808] relative"
        >
          {/* Corner decorations */}
          <div className="absolute top-8 right-8 w-12 h-12 border-t border-r border-white/10" />
          <div className="absolute bottom-8 left-8 w-12 h-12 border-b border-l border-white/10" />
          
          <span className="tape-label mb-8 self-start">Out Now</span>
          
          <p className="text-[#C9A84C] text-xs tracking-[0.4em] font-bold mb-4 uppercase">Album / 2024</p>
          
          <h2
            className="font-display text-white leading-[0.9] mb-6 glitch"
            data-text="RETALIATION"
            style={{ fontSize: 'clamp(3rem, 7vw, 6rem)' }}
          >
            RETALIATION
          </h2>
          
          <div className="w-20 h-1 bg-[#8B0000] mb-8" />
          
          <p className="text-white/50 text-base leading-relaxed mb-10 max-w-md">
            The definitive statement. A full-length body of work that captures P Yungin at his most focused. Sharp writing, commanding delivery, and production built for the streets.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#"
              className="rough-edge bg-[#1DB954] text-[#0a0a0a] text-[11px] tracking-[0.2em] font-bold px-8 py-4 hover:brightness-110 transition-all"
            >
              SPOTIFY
            </a>
            <a
              href="#"
              className="rough-edge bg-white text-[#0a0a0a] text-[11px] tracking-[0.2em] font-bold px-8 py-4 hover:bg-white/90 transition-all"
            >
              APPLE MUSIC
            </a>
            <a
              href="#"
              className="rough-edge border-2 border-white/30 text-white text-[11px] tracking-[0.2em] font-bold px-8 py-4 hover:border-[#C9A84C] transition-all"
            >
              YOUTUBE
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
