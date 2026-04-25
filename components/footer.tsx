'use client';

import Link from 'next/link';
import Image from 'next/image';
import { SpotifyIcon, AppleMusicIcon, YouTubeIcon } from './platform-icons';

export function Footer() {
  return (
    <footer className="bg-[#050505] border-t border-white/10">
      {/* Main footer */}
      <div className="px-8 lg:px-20 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Logo section */}
          <div className="lg:col-span-2 relative">
            {/* Large transparent logo watermark */}
            <div className="absolute -top-10 -left-10 opacity-5 pointer-events-none hidden lg:block">
              <Image src="/images/py-logo.png" alt="" width={400} height={400} className="w-80 h-80 object-contain" />
            </div>
            <Link href="/" className="inline-block relative z-10">
              <Image
                src="/images/py-logo.png"
                alt="P Yungin"
                width={140}
                height={140}
                className="w-32 h-32 md:w-36 md:h-36 object-contain"
              />
            </Link>
            <p className="text-white font-display text-2xl tracking-[0.2em] mt-4">P YUNGIN</p>
            <p className="text-white/30 text-sm mt-6 max-w-sm leading-relaxed">
              Official website. Music, merchandise, and more. Baton Rouge to the world.
            </p>
            <div className="mt-8 flex items-center gap-4">
              <div className="w-8 h-1 bg-[#8B0000]" />
              <span className="text-white/20 text-[10px] tracking-[0.3em] uppercase font-bold">Baton Rouge</span>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <p className="text-white/40 text-[10px] tracking-[0.3em] uppercase font-bold mb-6">Navigate</p>
            <div className="flex flex-col gap-4">
              <Link href="/#music" className="text-white/50 text-sm hover:text-white transition-colors">Music</Link>
              <Link href="/#discography" className="text-white/50 text-sm hover:text-white transition-colors">Discography</Link>
              <Link href="/#about" className="text-white/50 text-sm hover:text-white transition-colors">About</Link>
              <Link href="/#gallery" className="text-white/50 text-sm hover:text-white transition-colors">Gallery</Link>
              <Link href="/shop" className="text-white/50 text-sm hover:text-white transition-colors">Shop</Link>
            </div>
          </div>

          {/* Connect */}
          <div>
            <p className="text-white/40 text-[10px] tracking-[0.3em] uppercase font-bold mb-6">Connect</p>
            <div className="flex flex-col gap-4">
              <a href="#" className="text-white/50 text-sm hover:text-[#1DB954] transition-colors flex items-center gap-3">
                <SpotifyIcon className="w-4 h-4" />
                Spotify
              </a>
              <a href="#" className="text-white/50 text-sm hover:text-[#FA243C] transition-colors flex items-center gap-3">
                <AppleMusicIcon className="w-4 h-4" />
                Apple Music
              </a>
              <a href="#" className="text-white/50 text-sm hover:text-[#FF0000] transition-colors flex items-center gap-3">
                <YouTubeIcon className="w-4 h-4" />
                YouTube
              </a>
              <a href="#" className="text-white/50 text-sm hover:text-[#E4405F] transition-colors">Instagram</a>
              <a href="#" className="text-white/50 text-sm hover:text-white transition-colors">Twitter / X</a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 px-8 lg:px-20 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-white/20 text-[10px] tracking-[0.15em]">
          {new Date().getFullYear()} P YUNGIN. ALL RIGHTS RESERVED.
        </p>
        <div className="flex items-center gap-6">
          <a href="#" className="text-white/20 text-[10px] tracking-[0.15em] hover:text-white/50 transition-colors">Privacy</a>
          <a href="#" className="text-white/20 text-[10px] tracking-[0.15em] hover:text-white/50 transition-colors">Terms</a>
        </div>
      </div>
    </footer>
  );
}
