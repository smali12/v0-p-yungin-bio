'use client';

import { motion } from 'framer-motion';

const platforms = [
  { label: 'SPOTIFY', href: '#', color: '#1DB954' },
  { label: 'APPLE MUSIC', href: '#', color: '#FA243C' },
  { label: 'YOUTUBE', href: '#', color: '#FF0000' },
  { label: 'INSTAGRAM', href: '#', color: '#E4405F' },
  { label: 'TIKTOK', href: '#', color: '#ffffff' },
  { label: 'TWITTER / X', href: '#', color: '#ffffff' },
];

export function Connect() {
  return (
    <section id="connect" className="bg-[#0a0a0a] relative">
      {/* Red accent line */}
      <div className="absolute top-0 left-0 w-1 h-full bg-[#8B0000]" />
      
      {/* Section header */}
      <div className="border-t border-b border-white/10 px-8 lg:px-20 py-4 flex items-center gap-6">
        <div className="w-3 h-3 bg-[#8B0000]" />
        <span className="text-[10px] tracking-[0.4em] text-white/50 font-bold uppercase">Connect</span>
      </div>

      <div className="px-8 lg:px-20 py-20 lg:py-28 grid grid-cols-1 lg:grid-cols-2 gap-20 lg:gap-32">
        {/* Left — heading + platforms */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <span className="tape-label mb-8 inline-block">Links</span>
          
          <h2
            className="font-display text-white leading-[0.9] mb-12 glitch"
            data-text="STREAM & FOLLOW"
            style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}
          >
            STREAM &<br />FOLLOW
          </h2>

          <div className="flex flex-col">
            {platforms.map((p, i) => (
              <motion.a
                key={i}
                href={p.href}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                viewport={{ once: true }}
                className="group flex items-center justify-between py-5 border-b border-white/10 hover:border-white/30 transition-all duration-300"
              >
                <span className="text-sm tracking-[0.25em] text-white/60 group-hover:text-white font-bold transition-colors duration-200">
                  {p.label}
                </span>
                <div className="flex items-center gap-4">
                  <div 
                    className="w-2 h-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ backgroundColor: p.color }}
                  />
                  <svg className="w-5 h-5 text-white/20 group-hover:text-white group-hover:translate-x-1 transition-all duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </div>
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Right — booking box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          viewport={{ once: true }}
          className="flex flex-col justify-between"
        >
          <div>
            <span className="tape-label mb-8 inline-block">Business</span>
            
            <h3
              className="font-display text-white leading-[0.9] mb-8"
              style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}
            >
              WORK WITH<br />P YUNGIN
            </h3>
            
            <div className="w-12 h-1 bg-[#C9A84C] mb-8" />
            
            <p className="text-white/50 text-base leading-relaxed mb-12 max-w-md">
              For features, show bookings, collaborations, and all other inquiries. All serious inquiries will be responded to.
            </p>
          </div>

          {/* Contact box */}
          <div className="bg-[#0d0d0d] border border-white/10 p-10 relative">
            {/* Corner accents */}
            <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-[#8B0000]" />
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-[#8B0000]" />
            
            <p className="text-white/30 text-[10px] tracking-[0.3em] uppercase font-bold mb-4">Contact</p>
            <a
              href="mailto:contact@pyungin.com"
              className="font-display text-white text-2xl lg:text-3xl hover:text-[#C9A84C] transition-colors duration-200"
            >
              contact@pyungin.com
            </a>
            
            <div className="mt-8 pt-8 border-t border-white/10">
              <p className="text-white/30 text-[10px] tracking-[0.3em] uppercase font-bold mb-4">Management</p>
              <p className="text-white/60 text-sm">Never Broke Again / Atlantic Records</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
