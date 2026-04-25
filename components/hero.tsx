'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import Link from 'next/link';

export function Hero() {
  return (
    <section className="relative w-full h-screen min-h-[800px] overflow-hidden">
      {/* Full-bleed background photo */}
      <Image
        src="/images/portrait-2.jpeg"
        alt="P Yungin"
        fill
        priority
        className="object-cover object-top"
      />

      {/* Harsh gradient overlays for grunge feel */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/70 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a]/60 via-transparent to-[#0a0a0a]/40" />
      
      {/* Scan lines overlay */}
      <div className="absolute inset-0 scan-lines opacity-30" />
      
      {/* Red accent stripe */}
      <div className="absolute top-0 left-0 w-2 h-full bg-[#8B0000]" />

      {/* Featured logo - large and semi-transparent background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-none">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 0.15, scale: 1 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
        >
          <Image
            src="/images/py-logo.png"
            alt="P Yungin"
            width={800}
            height={800}
            className="w-[500px] h-[500px] lg:w-[700px] lg:h-[700px] object-contain"
            priority
          />
        </motion.div>
      </div>

      {/* Content — pinned to bottom left */}
      <div className="absolute bottom-0 left-0 right-0 px-8 lg:px-20 pb-20 lg:pb-28">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
        >
          {/* Tape label */}
          <div className="mb-6">
            <span className="tape-label">Official Artist</span>
          </div>

          {/* Giant distressed name */}
          <h1
            className="font-display text-white leading-[0.85] mb-4 glitch tracking-tight"
            data-text="P YUNGIN"
            style={{ fontSize: 'clamp(5rem, 18vw, 16rem)' }}
          >
            P YUNGIN
          </h1>

          {/* Marker underline tagline */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-6 mb-10">
            <p className="text-white/70 text-sm tracking-[0.3em] uppercase font-bold">
              <span className="marker-underline">Baton Rouge</span>
            </p>
            <div className="hidden sm:block h-4 w-px bg-white/20" />
            <p className="text-white/40 text-xs tracking-[0.2em] uppercase">
              Rap / Trap / Street
            </p>
          </div>

          {/* CTA row — raw buttons */}
          <div className="flex flex-wrap gap-4">
            <a
              href="#music"
              className="rough-edge bg-[#8B0000] text-white text-[11px] tracking-[0.25em] font-bold px-10 py-4 hover:bg-[#a00000] transition-colors duration-200 uppercase"
            >
              Stream Now
            </a>
            <a
              href="/shop"
              className="rough-edge border-2 border-white/40 text-white text-[11px] tracking-[0.25em] font-bold px-10 py-4 hover:border-[#C9A84C] hover:text-[#C9A84C] transition-all duration-200 uppercase"
            >
              Shop
            </a>
          </div>
        </motion.div>
      </div>

      {/* Side text — vertical */}
      <div className="absolute right-8 top-1/2 -translate-y-1/2 hidden lg:block">
        <p className="text-white/20 text-[10px] tracking-[0.4em] uppercase font-bold rotate-90 origin-center whitespace-nowrap">
          Official Artist Website
        </p>
      </div>

      {/* Bottom corner year stamp */}
      <div className="absolute bottom-8 right-8 lg:right-20">
        <p className="text-white/10 text-[80px] lg:text-[120px] font-display leading-none">
          26
        </p>
      </div>
    </section>
  );
}
