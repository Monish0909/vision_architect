'use client';

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import gsap from "gsap";

const navLinks = [
  { name: "Projects", href: "/projects" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export default function Navigation() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
      isScrolled ? "py-4 bg-[var(--bg-color)]/80 backdrop-blur-md border-b border-[var(--text-primary)]/10" : "py-8 bg-transparent"
    }`}>
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Logo Section */}
        <Link 
          href="/" 
          className="text-2xl md:text-3xl font-playfair font-bold tracking-tighter text-[var(--accent-gold)]"
        >
          VISION <span className="text-[var(--text-primary)] font-light">ARCHITECTS</span>
        </Link>

        {/* Global Nav Links */}
        <div className="hidden md:flex gap-12 items-center">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`text-sm uppercase tracking-widest hover:text-[var(--accent-gold)] transition-colors duration-300 ${
                pathname === link.href ? "text-[var(--accent-gold)]" : "text-[var(--text-primary)]"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Mobile Indicator */}
        <div className="md:hidden">
          <div className="w-6 h-0.5 bg-[var(--text-primary)] mb-1.5" />
          <div className="w-6 h-0.5 bg-[var(--text-primary)]" />
        </div>
      </div>
    </nav>
  );
}
