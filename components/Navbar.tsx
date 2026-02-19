"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="border-b border-[rgba(0,255,65,0.2)] bg-[rgba(2,10,2,0.95)] backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <span className="text-[#00ff41] text-lg font-bold tracking-[0.2em] neon-text-sm group-hover:tracking-[0.3em] transition-all duration-300">
            POLY<span className="text-[#00b8b8]">TRACK</span>
          </span>
        </Link>

        <div className="flex items-center gap-6 text-xs text-[rgba(0,255,65,0.5)] tracking-widest uppercase">
          <Link href="/" className="hover:text-[#00ff41] transition-colors">
            Search
          </Link>
          <a
            href="https://polymarket.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#00ff41] transition-colors"
          >
            Polymarket ↗
          </a>
        </div>
      </div>
    </nav>
  );
}
