'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

const images = [
  { src: '/images/portrait-1.jpeg', alt: 'P Yungin portrait', position: 'object-top', span: 'row-span-2' },
  { src: '/images/studio-2.jpeg', alt: 'Studio session', position: 'object-center' },
  { src: '/images/studio-3.jpeg', alt: 'Recording', position: 'object-top' },
  { src: '/images/profile-1.jpeg', alt: 'Profile shot', position: 'object-top' },
  { src: '/images/studio-4.jpeg', alt: 'Performance', position: 'object-center' },
];

export function Visuals() {
  return (
    <section id="gallery" className="bg-[#0a0a0a] relative">
      {/* Section header */}
      <div className="border-t border-b border-white/10 px-6 md:px-8 lg:px-20 py-4 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <div className="w-3 h-3 bg-[#C9A84C]" />
          <span className="text-[10px] tracking-[0.4em] text-white/50 font-bold uppercase">Gallery</span>
        </div>
        <span className="text-white/20 text-[10px] tracking-[0.2em] font-bold hidden sm:block">
          Studio / Live / Press
        </span>
      </div>

      {/* Gallery header */}
      <div className="px-6 md:px-8 lg:px-20 py-12 md:py-16 relative">
        <span className="tape-label mb-6 inline-block">Behind The Scenes</span>
        <h2
          className="font-display text-white leading-[0.9] glitch"
          data-text="VISUALS"
          style={{ fontSize: 'clamp(3rem, 8vw, 7rem)' }}
        >
          VISUALS
        </h2>
        {/* Decorative line */}
        <div className="absolute bottom-0 left-8 lg:left-20 right-8 lg:right-20 h-px bg-white/10" />
      </div>

      {/* Asymmetric mosaic grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {/* Large left image */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="relative sm:row-span-2 border-r border-b border-white/10 overflow-hidden group"
          style={{ minHeight: '500px' }}
        >
          <Image
            src="/images/portrait-1.jpeg"
            alt="P Yungin portrait"
            fill
            className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 scan-lines opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
          {/* Corner accent */}
          <div className="absolute bottom-4 left-4 w-12 h-12 border-b-2 border-l-2 border-[#8B0000]" />
        </motion.div>

        {/* Top right */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.08 }}
          viewport={{ once: true }}
          className="relative border-r border-b border-white/10 overflow-hidden group"
          style={{ minHeight: '250px' }}
        >
          <Image
            src="/images/studio-2.jpeg"
            alt="Studio session"
            fill
            className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 scan-lines opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.12 }}
          viewport={{ once: true }}
          className="relative border-b border-white/10 overflow-hidden group"
          style={{ minHeight: '250px' }}
        >
          <Image
            src="/images/studio-3.jpeg"
            alt="Recording"
            fill
            className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 scan-lines opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
        </motion.div>

        {/* Bottom row */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.18 }}
          viewport={{ once: true }}
          className="relative border-r border-b border-white/10 overflow-hidden group"
          style={{ minHeight: '250px' }}
        >
          <Image
            src="/images/profile-1.jpeg"
            alt="Profile shot"
            fill
            className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 scan-lines opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.24 }}
          viewport={{ once: true }}
          className="relative border-b border-white/10 overflow-hidden group"
          style={{ minHeight: '250px' }}
        >
          <Image
            src="/images/studio-4.jpeg"
            alt="Performance"
            fill
            className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 scan-lines opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
          {/* Corner accent */}
          <div className="absolute top-4 right-4 w-12 h-12 border-t-2 border-r-2 border-[#C9A84C]" />
        </motion.div>

        {/* Full width bottom */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="relative sm:col-span-2 lg:col-span-3 overflow-hidden group"
          style={{ minHeight: '400px' }}
        >
          <Image
            src="/images/studio-1.jpeg"
            alt="Studio wide"
            fill
            className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
          <div className="absolute inset-0 scan-lines opacity-10" />
          
          {/* Overlay text */}
          <div className="absolute bottom-8 left-8 lg:left-20">
            <p className="text-white/30 text-[10px] tracking-[0.3em] font-bold uppercase mb-2">In The Lab</p>
            <p className="font-display text-white/60 text-2xl lg:text-3xl">Where The Magic Happens</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
