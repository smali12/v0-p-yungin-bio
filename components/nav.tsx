'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { label: 'MUSIC', href: '/#music' },
    { label: 'DISCOGRAPHY', href: '/#discography' },
    { label: 'ABOUT', href: '/#about' },
    { label: 'GALLERY', href: '/#gallery' },
    { label: 'SHOP', href: '/shop' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#0a0a0a]/98 backdrop-blur-md border-b border-white/10' : 'bg-transparent'
      }`}
    >
      {/* Top accent line */}
      <div className="h-1 w-full bg-gradient-to-r from-[#8B0000] via-[#C9A84C] to-[#8B0000]" />
      
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="relative group flex items-center">
            <Image
              src="/images/py-logo.jpg"
              alt="P Yungin"
              width={56}
              height={56}
              className="w-12 h-12 lg:w-14 lg:h-14 object-contain invert"
            />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {links.map((l) => (
              <Link
                key={l.label}
                href={l.href}
                className="relative text-[11px] tracking-[0.25em] text-white/60 hover:text-white transition-colors duration-200 font-bold group"
              >
                {l.label}
                <span className="absolute -bottom-1 left-0 w-full h-px bg-[#C9A84C] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
              </Link>
            ))}
            <Link
              href="/#connect"
              className="rough-edge text-[10px] tracking-[0.2em] font-bold bg-[#8B0000] text-white px-6 py-3 hover:bg-[#a00000] transition-colors duration-200"
            >
              BOOK NOW
            </Link>
          </nav>

          {/* Mobile hamburger */}
          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden flex flex-col gap-1.5 p-2 relative z-50"
            aria-label="Toggle menu"
          >
            <span className={`block w-7 h-0.5 bg-white transition-all duration-300 ${open ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block w-7 h-0.5 bg-white transition-all duration-300 ${open ? 'opacity-0' : ''}`} />
            <span className={`block w-7 h-0.5 bg-white transition-all duration-300 ${open ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>
      </div>

      {/* Mobile menu — full screen takeover */}
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="lg:hidden fixed inset-0 bg-[#0a0a0a] z-40 flex flex-col justify-center items-center"
        >
          {/* Decorative elements */}
          <div className="absolute top-0 left-0 w-1 h-full bg-[#8B0000]" />
          <div className="absolute top-20 right-8 opacity-5">
            <Image src="/images/py-logo.jpg" alt="" width={200} height={200} className="object-contain invert" />
          </div>
          
          <nav className="flex flex-col gap-8 items-center relative z-10">
            {links.map((l, i) => (
              <motion.div
                key={l.label}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="text-2xl tracking-[0.3em] text-white/80 hover:text-[#C9A84C] font-bold transition-colors"
                >
                  {l.label}
                </Link>
              </motion.div>
            ))}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mt-8"
            >
              <Link
                href="/#connect"
                onClick={() => setOpen(false)}
                className="rough-edge text-sm tracking-[0.2em] font-bold bg-[#8B0000] text-white px-10 py-4"
              >
                BOOK NOW
              </Link>
            </motion.div>
          </nav>
        </motion.div>
      )}
    </header>
  );
}
