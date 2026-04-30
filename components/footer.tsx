'use client';

import Link from 'next/link';
import { SpotifyIcon, AppleMusicIcon, YouTubeIcon } from './platform-icons';

export function Footer() {
  return (
    <footer className="bg-[#050505] border-t border-white/10">
      {/* Main footer */}
      <div className="px-8 lg:px-20 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Logo section */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block">
              <span className="font-horst text-white text-3xl tracking-[0.2em]">P YUNGIN</span>
            </Link>
            <p className="text-white/30 text-sm mt-6 max-w-sm leading-relaxed">
              Official website. Music, merchandise, and more.
            </p>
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
