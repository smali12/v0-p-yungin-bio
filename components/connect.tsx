'use client';

import { motion } from 'framer-motion';
import { InstagramIcon, TikTokIcon, SpotifyIcon, AppleMusicIcon, YouTubeIcon, SoundCloudIcon, TidalIcon, DeezerIcon, AmazonMusicIcon } from './platform-icons';

const socials = [
  { label: 'INSTAGRAM', handle: '@plaqyungin', href: 'https://instagram.com/plaqyungin', Icon: InstagramIcon, color: '#E4405F' },
  { label: 'TIKTOK', handle: '@plaqbabyyungin', href: 'https://tiktok.com/@plaqbabyyungin', Icon: TikTokIcon, color: '#00F2EA' },
  { label: 'SOUNDCLOUD', handle: 'P. Yungin', href: 'https://soundcloud.com/pyungin', Icon: SoundCloudIcon, color: '#FF5500' },
  { label: 'YOUTUBE', handle: '@Pyunginn', href: 'https://www.youtube.com/@Pyunginn', Icon: YouTubeIcon, color: '#FF0000' },
];

const platforms = [
  { label: 'Spotify', href: 'https://open.spotify.com/artist/2kxNIMdmDtVtHDAWluq0eN', Icon: SpotifyIcon, color: '#1DB954' },
  { label: 'Apple Music', href: 'https://music.apple.com/us/artist/p-yungin/1532538175', Icon: AppleMusicIcon, color: '#FA2D48' },
  { label: 'YouTube Music', href: 'https://www.youtube.com/@Pyunginn', Icon: YouTubeIcon, color: '#FF0000' },
  { label: 'Tidal', href: 'https://tidal.com/artist/19137880', Icon: TidalIcon, color: '#00FFFF' },
  { label: 'Deezer', href: 'https://www.deezer.com/artist/91495822', Icon: DeezerIcon, color: '#FEAA2D' },
  { label: 'Amazon Music', href: 'https://music.amazon.com/artist/p-yungin', Icon: AmazonMusicIcon, color: '#00A8E1' },
];

export function Connect() {
  return (
    <section id="connect" className="bg-[#0a0a0a] relative">
      {/* Red accent line */}
      <div className="absolute top-0 left-0 w-1 h-full bg-[#8B0000]" />

      {/* Section header */}
      <div className="border-t border-b border-white/10 px-6 md:px-8 lg:px-20 py-4 flex items-center gap-4 md:gap-6">
        <div className="w-3 h-3 bg-[#8B0000]" />
        <span className="text-[10px] tracking-[0.4em] text-white/50 font-bold uppercase">Connect</span>
      </div>

      <div className="px-6 md:px-8 lg:px-20 py-16 md:py-20 lg:py-28 grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-20 lg:gap-32 relative z-10">
        {/* Left — Social media + platforms */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <span className="tape-label mb-8 inline-block">Follow</span>
          
          <h2
            className="font-horst text-white leading-[0.9] mb-8 glitch"
            data-text="STAY CONNECTED"
            style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}
          >
            STAY<br />CONNECTED
          </h2>

          <p className="text-white/50 text-sm leading-relaxed mb-10 max-w-md">
            Follow P. Yungin for the latest music, updates, and behind-the-scenes content.
          </p>

          <div className="flex flex-col">
            {socials.map((s, i) => (
              <motion.a
                key={i}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                viewport={{ once: true }}
                className="group flex items-center justify-between py-4 md:py-5 border-b border-white/10 hover:border-white/30 transition-all duration-300"
              >
                <div className="flex items-center gap-3 md:gap-4">
                  <s.Icon className="w-5 h-5" style={{ color: s.color }} />
                  <div className="flex flex-col">
                    <span className="text-xs md:text-sm tracking-[0.2em] md:tracking-[0.25em] text-white/60 group-hover:text-white font-bold transition-colors duration-200">
                      {s.label}
                    </span>
                    <span className="text-[10px] text-white/30 group-hover:text-white/50 transition-colors">
                      {s.handle}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-3 md:gap-4">
                  <svg className="w-4 h-4 md:w-5 md:h-5 text-white/20 group-hover:text-white group-hover:translate-x-1 transition-all duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </div>
              </motion.a>
            ))}
          </div>

          {/* Streaming Platforms */}
          <div className="mt-12 pt-12 border-t border-white/10">
            <span className="text-[10px] tracking-[0.3em] text-white/30 font-bold uppercase mb-8 inline-block">Stream & Listen</span>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {platforms.map((p, i) => (
                <motion.a
                  key={i}
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.1 + i * 0.06 }}
                  viewport={{ once: true }}
                  className="group relative flex items-center gap-3 p-4 bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.06] hover:border-white/10 transition-all duration-300"
                >
                  <div 
                    className="flex items-center justify-center w-10 h-10 rounded-full transition-all duration-300 group-hover:scale-110"
                    style={{ backgroundColor: `${p.color}15` }}
                  >
                    <p.Icon className="w-5 h-5 transition-colors duration-300" style={{ color: p.color }} />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs tracking-wide text-white/80 font-medium group-hover:text-white transition-colors">
                      {p.label}
                    </span>
                    <span className="text-[10px] text-white/30 group-hover:text-white/50 transition-colors">
                      Listen now
                    </span>
                  </div>
                  <svg 
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/10 group-hover:text-white/40 group-hover:translate-x-0.5 transition-all duration-300" 
                    fill="none" 
                    viewBox="0 0 24 24" 
                    stroke="currentColor" 
                    strokeWidth={1.5}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                  </svg>
                </motion.a>
              ))}
            </div>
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
              className="font-horst text-white leading-[0.9] mb-8"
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
              className="text-white text-2xl lg:text-3xl hover:text-[#C9A84C] transition-colors duration-200"
            >
              contact@pyungin.com
            </a>
            
            <div className="mt-8 pt-8 border-t border-white/10">
              <p className="text-white/30 text-[10px] tracking-[0.3em] uppercase font-bold mb-4">Management</p>
              <p className="text-white/60 text-sm">ACM GLOBAL INC</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
