'use client';

import { motion } from 'framer-motion';

export function Nav() {
  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 w-full z-50 bg-background/95 backdrop-blur-sm border-b border-border"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="font-anton text-2xl font-bold text-accent">P YUNGIN</div>
          <div className="hidden md:flex gap-8">
            <a href="#latest" className="text-sm text-foreground/80 hover:text-accent transition">Latest</a>
            <a href="#music" className="text-sm text-foreground/80 hover:text-accent transition">Music</a>
            <a href="#about" className="text-sm text-foreground/80 hover:text-accent transition">About</a>
            <a href="#connect" className="text-sm text-foreground/80 hover:text-accent transition">Connect</a>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
