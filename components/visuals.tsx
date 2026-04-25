'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

export function Visuals() {
  const images = [
    { src: '/images/portrait-1.jpeg', alt: 'Portrait 1' },
    { src: '/images/studio-1.jpeg', alt: 'Studio Session 1' },
    { src: '/images/studio-3.jpeg', alt: 'Studio Session 2' },
    { src: '/images/portrait-2.jpeg', alt: 'Portrait 2' },
    { src: '/images/studio-4.jpeg', alt: 'Studio Session 3' },
    { src: '/images/studio-2.jpeg', alt: 'Studio Session 4' },
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-anton text-4xl sm:text-5xl font-bold text-foreground mb-4">
            Gallery
          </h2>
          <p className="text-foreground/60 text-lg">Behind the scenes and studio moments</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((img, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              viewport={{ once: true }}
              className="relative h-64 sm:h-72 rounded-lg overflow-hidden group"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover group-hover:scale-110 transition duration-500"
              />
              <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition duration-300" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
