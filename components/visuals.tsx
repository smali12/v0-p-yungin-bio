'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

export function Visuals() {
  return (
    <section id="gallery" className="bg-[#0a0a0a] border-t border-white/5">
      {/* Label bar */}
      <div className="border-b border-white/5 px-6 lg:px-16 py-3 flex items-center gap-4">
        <div className="w-1.5 h-1.5 rounded-full bg-[#C9A84C]" />
        <span className="text-[10px] tracking-[0.3em] text-white/40 font-semibold uppercase">Gallery</span>
      </div>

      {/* Section heading */}
      <div className="px-6 lg:px-16 pt-14 pb-10 flex items-end justify-between">
        <h2
          className="font-display text-white leading-none"
          style={{ fontSize: 'clamp(2.5rem, 5vw, 5rem)' }}
        >
          VISUALS
        </h2>
        <div className="h-px flex-1 bg-white/10 mx-10 mb-3 hidden sm:block" />
        <p className="text-white/30 text-[10px] tracking-[0.2em] uppercase font-semibold mb-3 hidden sm:block">Studio Sessions</p>
      </div>

      {/* Asymmetric mosaic grid — 3-col on desktop */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-white/5">

        {/* Row 1: tall left, two stacked right */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="relative sm:row-span-2 border-r border-b border-white/5"
          style={{ minHeight: '420px' }}
        >
          <Image
            src="/images/portrait-1.jpeg"
            alt="P Yungin portrait"
            fill
            className="object-cover object-top"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.07 }}
          viewport={{ once: true }}
          className="relative border-r border-b border-white/5"
          style={{ minHeight: '280px' }}
        >
          <Image
            src="/images/studio-2.jpeg"
            alt="P Yungin in studio"
            fill
            className="object-cover object-center"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.12 }}
          viewport={{ once: true }}
          className="relative border-b border-white/5"
          style={{ minHeight: '280px' }}
        >
          <Image
            src="/images/studio-3.jpeg"
            alt="P Yungin performing"
            fill
            className="object-cover object-top"
          />
        </motion.div>

        {/* Row 2: two wide on right */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.18 }}
          viewport={{ once: true }}
          className="relative border-r border-b border-white/5"
          style={{ minHeight: '280px' }}
        >
          <Image
            src="/images/profile-1.jpeg"
            alt="P Yungin profile shot"
            fill
            className="object-cover object-top"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.24 }}
          viewport={{ once: true }}
          className="relative border-b border-white/5"
          style={{ minHeight: '280px' }}
        >
          <Image
            src="/images/studio-4.jpeg"
            alt="P Yungin live performance"
            fill
            className="object-cover object-center"
          />
        </motion.div>

        {/* Row 3: full-width span */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="relative sm:col-span-2 lg:col-span-3"
          style={{ minHeight: '380px' }}
        >
          <Image
            src="/images/studio-1.jpeg"
            alt="P Yungin studio wide"
            fill
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0a0a0a]/60" />
        </motion.div>
      </div>
    </section>
  );
}
