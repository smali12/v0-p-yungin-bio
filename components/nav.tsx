'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { label: 'MUSIC', href: '#music' },
    { label: 'ABOUT', href: '#about' },
    { label: 'GALLERY', href: '#gallery' },
    { label: 'CONNECT', href: '#connect' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#0a0a0a]/95 backdrop-blur-sm border-b border-white/5' : 'bg-transparent'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <a href="#" className="font-display text-white text-2xl lg:text-3xl tracking-wider">
            P YUNGIN
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-10">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="text-[11px] tracking-[0.2em] text-white/60 hover:text-white transition-colors duration-200 font-semibold"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#connect"
              className="text-[11px] tracking-[0.2em] font-semibold bg-[#8B0000] text-white px-5 py-2.5 hover:bg-[#a00000] transition-colors duration-200"
            >
              BOOKING
            </a>
          </nav>

          {/* Mobile hamburger */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden flex flex-col gap-1.5 p-2"
            aria-label="Toggle menu"
          >
            <span className={`block w-6 h-px bg-white transition-all duration-300 ${open ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block w-6 h-px bg-white transition-all duration-300 ${open ? 'opacity-0' : ''}`} />
            <span className={`block w-6 h-px bg-white transition-all duration-300 ${open ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-[#0a0a0a] border-t border-white/10 px-6 py-6 flex flex-col gap-6"
        >
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-[11px] tracking-[0.2em] text-white/70 hover:text-white font-semibold"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#connect"
            onClick={() => setOpen(false)}
            className="text-[11px] tracking-[0.2em] font-semibold bg-[#8B0000] text-white px-5 py-2.5 text-center"
          >
            BOOKING
          </a>
        </motion.div>
      )}
    </header>
  );
}
