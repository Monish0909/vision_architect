'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import { projectsData } from '@/data/projects';

gsap.registerPlugin(ScrollTrigger);

export default function MosaicGrid() {
  const containerRef = useRef(null);
  const titleRef = useRef(null);
  
  // Triple the data for a seamless infinite loop
  const loopData = [...projectsData, ...projectsData, ...projectsData];

  useEffect(() => {
    // Parallax Title
    gsap.to(titleRef.current, {
      yPercent: -20,
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: true
      }
    });

    // Staggered reveals for images
    const images = gsap.utils.toArray('.mosaic-item');
    images.forEach((img, i) => {
      gsap.fromTo(img, 
        { opacity: 0, y: 100 },
        { 
          opacity: 1, 
          y: 0,
          duration: 1.5,
          ease: "power4.out",
          scrollTrigger: {
            trigger: img,
            start: "top bottom-=100",
            toggleActions: "play none none reverse"
          }
        }
      );
    });

    // Multi-track Parallax for columns
    const columns = gsap.utils.toArray('.mosaic-col');
    columns.forEach((col, i) => {
      const speed = 1 + (i * 0.2); // Each column scrolls at different speed
      gsap.to(col, {
        y: -300 * speed,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: true
        }
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <div ref={containerRef} className="relative w-full bg-[var(--bg-color)] py-24 overflow-hidden">
      
      {/* Massive Background Watermark */}
      <div 
        ref={titleRef}
        className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center pointer-events-none z-0"
      >
        <h1 className="text-[20vw] font-playfair font-black text-[var(--text-primary)]/5 uppercase tracking-[0.1em] select-none leading-none">
          VISION
        </h1>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-8">
          
          {/* Column structure for parallax differentiation */}
          {[0, 1, 2, 3, 4].map((colIndex) => (
            <div key={colIndex} className="mosaic-col flex flex-col gap-4 md:gap-8 mt-12">
              {loopData.filter((_, i) => i % 5 === colIndex).map((project, i) => (
                <div 
                  key={`${project.id}-${i}`}
                  className="mosaic-item group relative w-full overflow-hidden bg-black/5 aspect-[4/5] md:aspect-[3/4]"
                >
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-1000 group-hover:scale-110 grayscale group-hover:grayscale-0 opacity-80 group-hover:opacity-100"
                    sizes="(max-width: 768px) 50vw, 20vw"
                  />
                  
                  {/* Subtle info overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6">
                    <p className="text-[var(--accent-gold)] text-[10px] uppercase tracking-widest mb-1">{project.category}</p>
                    <h3 className="text-white text-lg font-playfair">{project.title}</h3>
                  </div>
                </div>
              ))}
            </div>
          ))}
          
        </div>
      </div>
    </div>
  );
}
