"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer-reveal sticky bottom-0 -z-10 w-full bg-[var(--bg-color)] border-t border-[var(--text-primary)]/10 py-16 md:py-24 overflow-hidden">
      {/* Massive Static Background Watermark — centered in footer */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center pointer-events-none z-0">
        <h1 className="text-[20vw] font-playfair font-black text-[var(--text-primary)]/5 uppercase tracking-[0.1em] select-none leading-none">
          VISION
        </h1>
      </div>

      <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 relative z-10">
        
        {/* Brand Section */}
        <div className="col-span-1 md:col-span-2">
          <Link 
            href="/" 
            className="text-3xl md:text-4xl font-playfair font-bold tracking-tighter text-[var(--accent-gold)] mb-6 block"
          >
            VISION <span className="text-[var(--text-primary)] font-light">ARCHITECTS</span>
          </Link>
          <p className="text-[var(--text-primary)]/60 text-sm max-w-xs uppercase tracking-widest leading-relaxed">
            Architectural Excellence & Holistic Interior Design. Located in the heart of Jaipur.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-[var(--text-primary)] text-xs uppercase tracking-widest font-semibold mb-6">Explore</h4>
          <ul className="flex flex-col gap-3">
            <li><Link href="/projects" className="text-[var(--text-primary)]/70 hover:text-[var(--accent-gold)] transition-colors text-sm uppercase tracking-wider">Catalog</Link></li>
            <li><Link href="/about" className="text-[var(--text-primary)]/70 hover:text-[var(--accent-gold)] transition-colors text-sm uppercase tracking-wider">Journal</Link></li>
            <li><Link href="/contact" className="text-[var(--text-primary)]/70 hover:text-[var(--accent-gold)] transition-colors text-sm uppercase tracking-wider">Studio</Link></li>
          </ul>
        </div>

        {/* Global Reach */}
        <div>
          <h4 className="text-[var(--text-primary)] text-xs uppercase tracking-widest font-semibold mb-6">Contact</h4>
          <p className="text-[var(--text-primary)]/70 text-sm mb-4 leading-relaxed uppercase tracking-wider">
            Sector 7, Malviya Nagar<br />
            Jaipur, Rajasthan 302017
          </p>
          <p className="text-[var(--text-primary)]/70 text-sm uppercase tracking-wider">
            +91 96640 63699
          </p>
        </div>
      </div>

      {/* Copyright Line */}
      <div className="container mx-auto px-6 md:px-12 mt-24 pt-8 border-t border-[var(--text-primary)]/5 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-[var(--text-primary)]/30 text-[10px] uppercase tracking-[0.2em]">
          &copy; {new Date().getFullYear()} Vision Architects. All Rights Reserved.
        </p>
        <div className="flex gap-8">
          <p className="text-[var(--text-primary)]/30 text-[10px] uppercase tracking-[0.2em] cursor-pointer hover:text-[var(--text-primary)] transition-colors">Privacy</p>
          <p className="text-[var(--text-primary)]/30 text-[10px] uppercase tracking-[0.2em] cursor-pointer hover:text-[var(--text-primary)] transition-colors">Terms</p>
        </div>
      </div>
    </footer>
  );
}
