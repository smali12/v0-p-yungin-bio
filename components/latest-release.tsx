'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

export function LatestRelease() {
  return (
    <section id="latest" className="bg-[#0a0a0a] border-t border-white/5">
      {/* Top label bar */}
      <div className="border-b border-white/5 px-6 lg:px-16 py-3 flex items-center gap-4">
        <div className="w-1.5 h-1.5 rounded-full bg-[#8B0000]" />
        <span className="text-[10px] tracking-[0.3em] text-white/40 font-semibold uppercase">Latest Release</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* Album cover — full height, no rounding, no clipping */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative w-full aspect-square lg:aspect-auto lg:min-h-[600px]"
        >
          <Image
            src="/images/album-retaliation.jpg"
            alt="Retaliation Album"
            fill
            className="object-cover object-center"
          />
        </motion.div>

        {/* Text side */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="flex flex-col justify-center px-8 lg:px-16 py-16 lg:py-24 bg-[#0d0d0d]"
        >
          <p className="text-[#C9A84C] text-[10px] tracking-[0.35em] font-semibold mb-6 uppercase">2024</p>
          <h2
            className="font-display text-white leading-none mb-8"
            style={{ fontSize: 'clamp(3rem, 6vw, 6rem)' }}
          >
            RETALIATION
          </h2>
          <div className="w-10 h-px bg-[#8B0000] mb-8" />
          <p className="text-white/50 text-base leading-relaxed mb-10 max-w-md">
            The definitive statement. A full-length body of work that captures P Yungin at his most focused — sharp writing, commanding delivery, and production built for the streets. Available on all platforms now.
          </p>

          <div className="flex flex-wrap gap-3">
            <a
              href="#"
              className="bg-[#1DB954] text-[#0a0a0a] text-[11px] tracking-[0.15em] font-bold px-6 py-3 hover:brightness-110 transition-all duration-200"
            >
              SPOTIFY
            </a>
            <a
              href="#"
              className="border border-white/20 text-white text-[11px] tracking-[0.15em] font-semibold px-6 py-3 hover:border-white/50 transition-all duration-200"
            >
              APPLE MUSIC
            </a>
            <a
              href="#"
              className="border border-white/20 text-white text-[11px] tracking-[0.15em] font-semibold px-6 py-3 hover:border-white/50 transition-all duration-200"
            >
              YOUTUBE
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
