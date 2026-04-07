"use client";

import { usePathname } from "next/navigation";

export default function Footer() {
  const pathname = usePathname();
  
  // Minimal or no footer on home and projects grid
  if (pathname === "/" || pathname === "/projects") return null;

  return (
    <footer className="w-full py-10 px-5vw border-t border-black/10 mt-20">
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h3 className="font-playfair text-xl font-bold mb-2">JAIPUR DESIGN & ARCHITECT</h3>
          <p className="text-sm text-gray-500 max-w-sm">
            Architecture, Interior Design, Estimation, Project Management, Valuation
          </p>
        </div>
        
        <div className="flex flex-col md:text-right gap-2">
          <p className="text-sm">69, Ashok Vihar, New Sanganer Rd</p>
          <p className="text-sm">Mansarovar, Jaipur, Rajasthan 302020</p>
          <a href="tel:09782533092" className="text-[#C4956A] hover:text-black text-sm font-medium transition-colors">
            097825 33092
          </a>
        </div>
      </div>
      
      <div className="container mx-auto mt-12 flex flex-col md:flex-row justify-between items-center text-xs text-gray-400">
        <p>© {new Date().getFullYear()} Jaipur Design & Architect. All rights reserved.</p>
        <div className="flex gap-4 mt-4 md:mt-0">
          <a href="#" className="hover:text-black transition-colors">Instagram</a>
          <a href="#" className="hover:text-black transition-colors">LinkedIn</a>
        </div>
      </div>
    </footer>
  );
}
