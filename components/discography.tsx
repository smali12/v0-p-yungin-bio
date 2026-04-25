'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

const albums = [
  {
    title: 'RETALIATION',
    year: '2024',
    image: '/images/album-retaliation.jpg',
    type: 'Album',
  },
  {
    title: 'KAMREIN',
    year: '2023',
    image: '/images/album-kamrein.jpg',
    type: 'Album',
  },
  {
    title: 'ALONE EP',
    year: '2023',
    image: '/images/album-alone-ep.jpg',
    type: 'EP',
  },
  {
    title: 'TRENT MODE',
    year: '2022',
    image: '/images/album-trentmode.jpg',
    type: 'Album',
  },
  {
    title: 'KAM',
    year: '2022',
    image: '/images/album-kam.jpg',
    type: 'Project',
  },
  {
    title: 'DAY OF YOUTH',
    year: '2021',
    image: '/images/album-doy.jpg',
    type: 'Project',
  },
];

export function Discography() {
  return (
    <section id="music" className="bg-[#0a0a0a] border-t border-white/5">
      {/* Label bar */}
      <div className="border-b border-white/5 px-6 lg:px-16 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-1.5 h-1.5 rounded-full bg-[#8B0000]" />
          <span className="text-[10px] tracking-[0.3em] text-white/40 font-semibold uppercase">Discography</span>
        </div>
        <span className="text-[10px] tracking-[0.2em] text-white/25 font-semibold uppercase">{albums.length} Releases</span>
      </div>

      {/* Grid — 2 cols on mobile, 3 on lg */}
      <div className="grid grid-cols-2 lg:grid-cols-3">
        {albums.map((album, idx) => (
          <motion.a
            key={idx}
            href="#"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: idx * 0.06 }}
            viewport={{ once: true }}
            className="group relative block aspect-square overflow-hidden border-r border-b border-white/5 last:border-r-0 even-lg:border-r-0"
          >
            <Image
              src={album.image}
              alt={album.title}
              fill
              className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
            />

            {/* Hover overlay */}
            <div className="absolute inset-0 bg-[#0a0a0a]/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5 lg:p-8">
              <p className="text-[#C9A84C] text-[9px] tracking-[0.25em] font-semibold mb-1 uppercase">{album.type} &mdash; {album.year}</p>
              <p className="font-display text-white text-xl lg:text-2xl leading-tight">{album.title}</p>
              <p className="text-white/40 text-[10px] tracking-[0.2em] mt-3 uppercase font-semibold">Stream Now</p>
            </div>

            {/* Always-visible year badge */}
            <div className="absolute top-3 right-3 bg-[#0a0a0a]/70 backdrop-blur-sm px-2 py-1">
              <span className="text-white/50 text-[9px] tracking-[0.15em] font-semibold">{album.year}</span>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
