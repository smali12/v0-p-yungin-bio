'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { SpotifyIcon, AppleMusicIcon, YouTubeIcon, TidalIcon, AmazonMusicIcon } from './platform-icons';

export function LatestRelease() {
  return (
    <section id="music" className="bg-[#0a0a0a] relative">
      {/* Red accent line */}
      <div className="absolute top-0 right-0 w-1 h-full bg-[#8B0000] hidden lg:block" />
      
      {/* Section header */}
      <div className="border-t border-b border-white/10 px-6 md:px-8 lg:px-20 py-4 flex items-center gap-4 md:gap-6">
        <div className="w-3 h-3 bg-[#C9A84C]" />
        <span className="text-[10px] tracking-[0.4em] text-white/50 font-bold uppercase">New Music</span>
      </div>

      {/* Music Video Embed */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="relative w-full aspect-video bg-black overflow-hidden"
      >
        <iframe
          src="https://www.youtube.com/embed/uqMLDJiKaDY?autoplay=0&rel=0&modestbranding=1"
          title="P Yungin - I Want Me A Grammy (Official Music Video)"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 w-full h-full border-0"
        />
        {/* Scan lines overlay */}
        <div className="absolute inset-0 scan-lines opacity-10 pointer-events-none" />
      </motion.div>

      {/* Video Info Bar */}
      <div className="border-b border-white/10 px-6 md:px-8 lg:px-20 py-4 flex items-center justify-between bg-[#080808]">
        <div className="flex items-center gap-4">
          <div className="w-2 h-2 bg-[#FF0000] animate-pulse" />
          <span className="text-white/60 text-xs tracking-[0.2em] font-bold uppercase">Official Music Video</span>
        </div>
        <div className="flex items-center gap-6">
          <span className="text-[#C9A84C] text-[10px] tracking-[0.2em] font-bold uppercase">KAMREIN (2026)</span>
          <span className="text-white/30 text-[10px] tracking-[0.15em]">P YUNGIN</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* Album cover */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative aspect-square lg:aspect-auto lg:min-h-[650px] overflow-hidden order-2 lg:order-1"
        >
          <Image
            src="/images/album-kamrein.jpg"
            alt="Kamrein Album"
            fill
            className="object-cover object-center"
          />
          {/* Scan lines overlay */}
          <div className="absolute inset-0 scan-lines opacity-20" />
          {/* Corner accent */}
          <div className="absolute top-0 left-0 w-12 h-12 md:w-16 md:h-16 border-t-4 border-l-4 border-[#8B0000]" />
        </motion.div>

        {/* Text side */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="flex flex-col justify-center px-6 md:px-10 lg:px-20 py-12 md:py-16 lg:py-24 bg-[#080808] relative order-1 lg:order-2"
        >
          {/* Corner decorations */}
          <div className="absolute top-8 right-8 w-12 h-12 border-t border-r border-white/10 hidden md:block" />
          <div className="absolute bottom-8 left-8 w-12 h-12 border-b border-l border-white/10 hidden md:block" />
          
          <span className="tape-label mb-6 md:mb-8 self-start">Out Now</span>
          
          <p className="text-[#C9A84C] text-xs tracking-[0.4em] font-bold mb-3 md:mb-4 uppercase">Album / 2026</p>
          
          <h2
            className="font-horst text-white leading-[0.9] mb-4 md:mb-6 glitch"
            data-text="KAMREIN"
            style={{ fontSize: 'clamp(2.5rem, 7vw, 6rem)' }}
          >
            KAMREIN
          </h2>
          
          <div className="w-16 md:w-20 h-1 bg-[#8B0000] mb-6 md:mb-8" />
          
          <p className="text-white/50 text-sm md:text-base leading-relaxed mb-8 md:mb-10 max-w-md">
            The latest chapter. P Yungin returns with his most refined project yet. A complete body of work showcasing growth, hunger, and relentless energy.
          </p>

          {/* Platform buttons with icons */}
          <div className="flex flex-wrap gap-3 md:gap-4">
            <a
              href="https://open.spotify.com/artist/P.Yungin"
              target="_blank"
              rel="noopener noreferrer"
              className="rough-edge bg-[#1DB954] text-[#0a0a0a] text-[10px] md:text-[11px] tracking-[0.15em] md:tracking-[0.2em] font-bold px-4 md:px-6 py-3 md:py-4 hover:brightness-110 transition-all flex items-center gap-2"
            >
              <SpotifyIcon className="w-4 h-4 md:w-5 md:h-5" />
              <span className="hidden sm:inline">SPOTIFY</span>
            </a>
            <a
              href="https://music.apple.com/artist/p-yungin"
              target="_blank"
              rel="noopener noreferrer"
              className="rough-edge bg-[#fc3c44] text-white text-[10px] md:text-[11px] tracking-[0.15em] md:tracking-[0.2em] font-bold px-4 md:px-6 py-3 md:py-4 hover:brightness-110 transition-all flex items-center gap-2"
            >
              <AppleMusicIcon className="w-4 h-4 md:w-5 md:h-5" />
              <span className="hidden sm:inline">APPLE MUSIC</span>
            </a>
            <a
              href="https://www.youtube.com/watch?v=uqMLDJiKaDY"
              target="_blank"
              rel="noopener noreferrer"
              className="rough-edge bg-[#FF0000] text-white text-[10px] md:text-[11px] tracking-[0.15em] md:tracking-[0.2em] font-bold px-4 md:px-6 py-3 md:py-4 hover:brightness-110 transition-all flex items-center gap-2"
            >
              <YouTubeIcon className="w-4 h-4 md:w-5 md:h-5" />
              <span className="hidden sm:inline">YOUTUBE</span>
            </a>
          </div>

          {/* Additional platforms */}
          <div className="flex items-center gap-6 mt-8 pt-6 border-t border-white/10">
            <span className="text-white/30 text-[10px] tracking-[0.2em] uppercase">Also on</span>
            <div className="flex items-center gap-4">
              <a href="https://soundcloud.com/p-yungin" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-[#FF5500] transition-colors">
                <TidalIcon className="w-5 h-5" />
              </a>
              <a href="#" className="text-white/40 hover:text-[#FF9900] transition-colors">
                <AmazonMusicIcon className="w-5 h-5" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
