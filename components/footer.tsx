'use client';

export function Footer() {
  return (
    <footer className="bg-[#0a0a0a] border-t border-white/5">
      <div className="px-6 lg:px-16 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="flex items-center gap-6">
          <span className="font-display text-white text-xl tracking-wider">P YUNGIN</span>
          <span className="text-white/20 text-[10px] tracking-[0.2em] uppercase font-semibold hidden sm:inline">
            Never Broke Again
          </span>
        </div>

        <div className="flex flex-wrap gap-6">
          <a href="#music" className="text-[10px] tracking-[0.2em] text-white/30 hover:text-white/70 font-semibold uppercase transition-colors duration-200">Music</a>
          <a href="#about" className="text-[10px] tracking-[0.2em] text-white/30 hover:text-white/70 font-semibold uppercase transition-colors duration-200">About</a>
          <a href="#gallery" className="text-[10px] tracking-[0.2em] text-white/30 hover:text-white/70 font-semibold uppercase transition-colors duration-200">Gallery</a>
          <a href="#connect" className="text-[10px] tracking-[0.2em] text-white/30 hover:text-white/70 font-semibold uppercase transition-colors duration-200">Connect</a>
        </div>

        <p className="text-white/20 text-[10px] tracking-[0.15em]">
          &copy; {new Date().getFullYear()} P Yungin. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
