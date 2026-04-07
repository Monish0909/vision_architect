"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function Navigation() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "Projects", path: "/projects" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 flex justify-center pt-6 px-6 pointer-events-none ${scrolled ? 'transform -translate-y-2' : ''}`}>
      
      {/* Logo Container - Top Left */}
      <div className="absolute left-8 top-8 pointer-events-auto">
        <Link href="/" className="text-[var(--text-primary)] font-playfair text-xl md:text-2xl font-bold tracking-tight z-50 relative group">
          <span className="block">JAIPUR DESIGN</span>
          <span className="block text-[10px] uppercase tracking-[0.3em] font-inter font-medium text-[var(--text-secondary)] group-hover:text-[var(--accent-color)] transition-colors">& ARCHITECT</span>
        </Link>
      </div>

      {/* Pill Navigation - Centered */}
      <nav className={`pointer-events-auto bg-white/90 backdrop-blur-md rounded-full px-6 py-3 md:py-4 flex items-center gap-6 md:gap-10 shadow-sm transition-all duration-500 border border-black/5 ${scrolled ? 'shadow-md border-black/10' : ''}`}>
        {navItems.map((item) => {
          const isActive = pathname === item.path || (pathname.startsWith("/projects") && item.path === "/projects");
          
          return (
            <Link 
              key={item.name} 
              href={item.path}
              className={`font-inter text-sm md:text-base font-medium relative group ${isActive ? 'text-black' : 'text-gray-500 hover:text-black'}`}
            >
              {item.name}
              <span className={`absolute -bottom-1 left-0 h-[2px] bg-[#C4956A] transition-all duration-300 ${isActive ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
