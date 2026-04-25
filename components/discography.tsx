'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { SpotifyIcon, AppleMusicIcon } from './platform-icons';

const albums = [
  {
    title: 'KAMREIN',
    year: '2026',
    image: '/images/album-kamrein.jpg',
    type: 'Album',
    tracks: 12,
    featured: true,
  },
  {
    title: 'RETALIATION',
    year: '2025',
    image: '/images/album-retaliation.jpg',
    type: 'Album',
    tracks: 14,
  },
  {
    title: 'ALONE',
    year: '2024',
    image: '/images/album-alone-ep.jpg',
    type: 'EP',
    tracks: 6,
  },
  {
    title: 'TRENT MODE',
    year: '2023',
    image: '/images/album-trentmode.jpg',
    type: 'Album',
    tracks: 15,
  },
  {
    title: 'KAM',
    year: '2022',
    image: '/images/album-kam.jpg',
    type: 'Project',
    tracks: 10,
  },
  {
    title: 'LET ME GO HOME ALONE',
    year: '2021',
    image: '/images/album-let-me-go-home.jpg',
    type: 'Project',
    tracks: 8,
  },
];

export function Discography() {
  return (
    <section id="discography" className="bg-[#0a0a0a] relative">
      {/* Logo watermark - large and transparent */}
      <div className="absolute top-1/2 -translate-y-1/2 right-0 lg:right-10 opacity-[0.03] pointer-events-none z-0">
        <Image src="/images/py-logo.png" alt="" width={800} height={800} className="w-[400px] h-[400px] lg:w-[600px] lg:h-[600px] object-contain" />
      </div>

      {/* Section header */}
      <div className="border-t border-b border-white/10 px-8 lg:px-20 py-6 flex items-center justify-between relative z-10">
        <div className="flex items-center gap-6">
          <div className="w-3 h-3 bg-[#8B0000]" />
          <h2 className="font-display text-white text-3xl lg:text-4xl tracking-wide">DISCOGRAPHY</h2>
        </div>
        <span className="text-white/30 text-xs tracking-[0.3em] font-bold uppercase hidden sm:block">
          {albums.length} Releases
        </span>
      </div>

      {/* Featured album — full width hero treatment */}
      <div className="relative">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-2"
        >
          {/* Album art */}
          <div className="relative aspect-square lg:aspect-auto lg:h-[700px] overflow-hidden">
            <Image
              src="/images/album-kamrein.jpg"
              alt="Kamrein"
              fill
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#0a0a0a]/50 hidden lg:block" />
            {/* Scan lines */}
            <div className="absolute inset-0 scan-lines opacity-20" />
          </div>

          {/* Album info */}
          <div className="bg-[#0d0d0d] p-10 lg:p-16 flex flex-col justify-center relative">
            {/* Corner decorations */}
            <div className="absolute top-0 right-0 w-20 h-20 border-t-2 border-r-2 border-[#8B0000]" />
            <div className="absolute bottom-0 left-0 w-20 h-20 border-b-2 border-l-2 border-[#8B0000]" />
            
            <span className="tape-label mb-8 self-start">Latest Release</span>
            
            <p className="text-[#C9A84C] text-xs tracking-[0.4em] font-bold mb-4 uppercase">2026 / 12 Tracks</p>
            
            <h3 
              className="font-display text-white leading-none mb-6 glitch"
              data-text="KAMREIN"
              style={{ fontSize: 'clamp(3rem, 8vw, 7rem)' }}
            >
              KAMREIN
            </h3>
            
            <div className="w-16 h-1 bg-[#8B0000] mb-8" />
            
            <p className="text-white/50 text-base leading-relaxed mb-10 max-w-md">
              The latest chapter. P Yungin returns with his most refined project yet. A complete body of work showcasing growth, hunger, and relentless energy.
            </p>

            <div className="flex flex-wrap gap-3 md:gap-4">
              <a
                href="#"
                className="rough-edge bg-[#1DB954] text-[#0a0a0a] text-[10px] md:text-[11px] tracking-[0.15em] md:tracking-[0.2em] font-bold px-4 md:px-8 py-3 md:py-4 hover:brightness-110 transition-all flex items-center gap-2"
              >
                <SpotifyIcon className="w-4 h-4 md:w-5 md:h-5" />
                <span className="hidden sm:inline">SPOTIFY</span>
              </a>
              <a
                href="#"
                className="rough-edge bg-[#fc3c44] text-white text-[10px] md:text-[11px] tracking-[0.15em] md:tracking-[0.2em] font-bold px-4 md:px-8 py-3 md:py-4 hover:brightness-110 transition-all flex items-center gap-2"
              >
                <AppleMusicIcon className="w-4 h-4 md:w-5 md:h-5" />
                <span className="hidden sm:inline">APPLE MUSIC</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Album grid */}
      <div className="border-t border-white/10">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {albums.slice(1).map((album, idx) => (
            <motion.a
              key={idx}
              href="#"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              viewport={{ once: true }}
              className="group relative block aspect-square overflow-hidden border-r border-b border-white/10 last:border-r-0"
            >
              <Image
                src={album.image}
                alt={album.title}
                fill
                className="object-cover object-center transition-transform duration-500 group-hover:scale-110"
              />

              {/* Dark overlay */}
              <div className="absolute inset-0 bg-[#0a0a0a]/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              {/* Scan lines on hover */}
              <div className="absolute inset-0 scan-lines opacity-0 group-hover:opacity-30 transition-opacity duration-300" />

              {/* Info overlay */}
              <div className="absolute inset-0 flex flex-col justify-end p-4 lg:p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <p className="text-[#C9A84C] text-[9px] tracking-[0.25em] font-bold mb-1 uppercase">
                  {album.type} / {album.year}
                </p>
                <p className="font-display text-white text-xl lg:text-2xl leading-tight">{album.title}</p>
                <p className="text-white/40 text-[10px] tracking-[0.15em] mt-2 uppercase font-bold">
                  {album.tracks} Tracks
                </p>
              </div>

              {/* Year badge — always visible */}
              <div className="absolute top-3 left-3 bg-[#0a0a0a]/80 px-2 py-1">
                <span className="text-white/60 text-[9px] tracking-[0.15em] font-bold">{album.year}</span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 px-8 lg:px-20 py-4 flex items-center justify-between">
        <p className="text-white/30 text-[10px] tracking-[0.2em] font-bold uppercase">
          All projects available on streaming platforms
        </p>
        <div className="flex gap-4">
          <span className="text-white/20 text-[10px] tracking-[0.15em]">2021 - 2026</span>
        </div>
      </div>
    </section>
  );
}
