'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

export function LatestRelease() {
  return (
    <section id="latest" className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/30">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
        >
          <div className="relative h-96 lg:h-full min-h-96">
            <Image
              src="/images/album-retaliation.jpg"
              alt="Retaliation Album"
              fill
              className="object-cover rounded-lg"
            />
          </div>
          
          <div>
            <p className="text-accent text-sm font-semibold tracking-wide mb-2">LATEST RELEASE</p>
            <h2 className="font-anton text-4xl sm:text-5xl font-bold text-foreground mb-6">
              Retaliation
            </h2>
            <p className="text-foreground/70 text-lg mb-8 leading-relaxed">
              The latest chapter in P Yungin&apos;s evolution. A bold collection of tracks that showcase growth, resilience, and refined artistry. Available now on all streaming platforms.
            </p>
            <div className="flex gap-4">
              <button className="bg-primary text-primary-foreground px-8 py-3 font-semibold hover:bg-primary/90 transition">
                Listen on Spotify
              </button>
              <button className="bg-primary text-primary-foreground px-8 py-3 font-semibold hover:bg-primary/90 transition">
                Apple Music
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
