'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

export function Discography() {
  const albums = [
    {
      title: 'Retaliation',
      year: '2024',
      image: '/images/album-retaliation.jpg',
      description: 'Latest full-length project'
    },
    {
      title: 'Kamrein',
      year: '2023',
      image: '/images/album-kamrein.jpg',
      description: 'Collaborative EP'
    },
    {
      title: 'Alone EP',
      year: '2023',
      image: '/images/album-alone-ep.jpg',
      description: 'Intimate acoustic collection'
    },
    {
      title: 'Trent Mode',
      year: '2022',
      image: '/images/album-trentmode.jpg',
      description: 'Experimental project'
    },
    {
      title: 'KAM',
      year: '2022',
      image: '/images/album-kam.jpg',
      description: 'Early release'
    },
    {
      title: 'Day of Youth',
      year: '2022',
      image: '/images/album-doy.jpg',
      description: 'Debut project'
    },
  ];

  return (
    <section id="music" className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/30">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-anton text-4xl sm:text-5xl font-bold text-foreground mb-4">
            Discography
          </h2>
          <p className="text-foreground/60 text-lg">Complete catalog of releases</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {albums.map((album, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              <div className="relative h-64 sm:h-72 mb-4 overflow-hidden rounded-lg">
                <Image
                  src={album.image}
                  alt={album.title}
                  fill
                  className="object-cover group-hover:scale-110 transition duration-500"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center">
                  <button className="bg-accent text-accent-foreground px-6 py-2 font-semibold">
                    Listen
                  </button>
                </div>
              </div>
              <h3 className="font-anton text-xl font-bold text-foreground mb-1">
                {album.title}
              </h3>
              <p className="text-accent text-sm mb-2">{album.year}</p>
              <p className="text-foreground/60 text-sm">{album.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
