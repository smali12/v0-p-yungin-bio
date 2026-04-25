'use client';

import { motion } from 'framer-motion';

export function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="border-t border-border bg-card/50 py-12 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-8">
          <div>
            <h3 className="font-anton text-lg font-bold text-accent mb-4">P YUNGIN</h3>
            <p className="text-foreground/60 text-sm">
              Rising artist. Bold soundscapes. Authentic narratives.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Navigation</h4>
            <ul className="space-y-2 text-sm text-foreground/60">
              <li><a href="#latest" className="hover:text-accent transition">Latest Release</a></li>
              <li><a href="#music" className="hover:text-accent transition">Discography</a></li>
              <li><a href="#about" className="hover:text-accent transition">About</a></li>
              <li><a href="#connect" className="hover:text-accent transition">Connect</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Social</h4>
            <ul className="space-y-2 text-sm text-foreground/60">
              <li><a href="#" className="hover:text-accent transition">Instagram</a></li>
              <li><a href="#" className="hover:text-accent transition">Twitter</a></li>
              <li><a href="#" className="hover:text-accent transition">YouTube</a></li>
              <li><a href="#" className="hover:text-accent transition">TikTok</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col sm:flex-row justify-between items-center text-sm text-foreground/60">
          <p>&copy; 2024 P Yungin. All rights reserved.</p>
          <p>Crafted with passion and precision.</p>
        </div>
      </div>
    </motion.footer>
  );
}
