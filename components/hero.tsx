'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

export function Hero() {
  return (
    <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 min-h-screen flex items-center justify-center">
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="font-anton text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground mb-6">
              P<br />
              <span className="text-accent">YUNGIN</span>
            </h1>
            <p className="text-lg text-foreground/80 mb-8 max-w-md leading-relaxed">
              Rising artist crafting bold soundscapes and authentic narratives. From studio sessions to live performances, delivering raw talent and undeniable presence.
            </p>
            <div className="flex gap-4">
              <button className="bg-accent text-accent-foreground px-8 py-3 font-semibold hover:bg-accent/90 transition">
                Stream Now
              </button>
              <button className="border border-accent text-accent px-8 py-3 font-semibold hover:bg-accent/10 transition">
                Learn More
              </button>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative h-96 lg:h-full min-h-96"
          >
            <Image
              src="/images/profile-1.jpeg"
              alt="P Yungin"
              fill
              className="object-cover rounded-lg"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
