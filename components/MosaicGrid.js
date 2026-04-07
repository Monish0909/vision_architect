"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { projectsData } from "@/data/projects";
import ProjectDetail from "./ProjectDetail";

export default function MosaicGrid() {
  const [selectedProject, setSelectedProject] = useState(null);
  const containerRef = useRef(null);
  const watermarkRef = useRef(null);

  // Triple the data set to ensure seamless infinite looping (Powerhouse signature)
  const loopData = [...projectsData, ...projectsData, ...projectsData];

  // Split projects into 5 columns for desktop
  const colCount = 5;
  const cols = Array.from({ length: colCount }, (_, i) => 
    loopData.filter((_, idx) => idx % colCount === i)
  );

  useEffect(() => {
    let gsap, ScrollTrigger;
    const initGSAP = async () => {
      const gsapModule = await import("gsap");
      const stModule = await import("gsap/ScrollTrigger");
      gsap = gsapModule.gsap;
      ScrollTrigger = stModule.ScrollTrigger;
      gsap.registerPlugin(ScrollTrigger);

      // Watermark — fixed/sticky parallax
      if (watermarkRef.current) {
        gsap.to(watermarkRef.current, {
          yPercent: -20,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      // Multi-speed parallax tracks
      const colNodes = gsap.utils.toArray(".mosaic-column");
      const speeds = [20, 90, 40, 130, 60];

      colNodes.forEach((col, i) => {
        gsap.to(col, {
          y: -speeds[i], // subtle vertical drift per column
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          }
        });
      });

      // Unified Reveal for all cards
      const cards = gsap.utils.toArray(".mosaic-card-inner");
      cards.forEach((card) => {
        gsap.fromTo(
          card,
          { clipPath: "inset(100% 0% 0% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.2,
            ease: "power3.inOut",
            scrollTrigger: {
              trigger: card,
              start: "top 95%",
              toggleActions: "play none none reverse",
            }
          }
        );
      });
    };

    initGSAP();
    return () => {
      import("gsap/ScrollTrigger").then(({ ScrollTrigger }) => {
        ScrollTrigger.getAll().forEach((t) => t.kill());
      });
    };
  }, []);

  const Card = ({ project }) => (
    <div 
      className="mosaic-card group relative mb-4 cursor-pointer"
      onClick={() => setSelectedProject(project)}
    >
      <div className="mosaic-card-inner relative overflow-hidden bg-gray-50" style={{ aspectRatio: project.aspectRatio === "aspect-video" ? "16/9" : project.aspectRatio === "aspect-square" || project.aspectRatio === "aspect-[1/1]" ? "1/1" : project.aspectRatio === "aspect-[9/16]" ? "9/16" : "4/5" }}>
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 20vw"
          className="object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105"
        />
        
        {/* Hover Text Reveal — Hidden under images until hover */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col items-center justify-center p-4 text-center z-10">
          <span className="text-[10px] tracking-[0.4em] uppercase text-white/70 mb-2 font-inter translate-y-3 group-hover:translate-y-0 transition-transform duration-700">
            {project.category}
          </span>
          <h3 className="font-playfair text-white text-lg md:text-xl leading-tight translate-y-3 group-hover:translate-y-0 transition-transform duration-700 delay-100 italic">
            {project.title}
          </h3>
          <span className="mt-4 text-[9px] uppercase tracking-widest text-white/50 font-inter border-t border-white/20 pt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-200">
            Discover
          </span>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <section ref={containerRef} className="relative pt-40 pb-20 px-4 overflow-hidden">
        {/* Massive Fixed/Parallax Watermark */}
        <div
          ref={watermarkRef}
          className="fixed inset-0 flex items-center justify-center pointer-events-none select-none z-0"
        >
          <span className="font-inter font-black text-[35vw] leading-none tracking-tighter uppercase opacity-[0.03]" style={{ color: "black" }}>
            JAIPUR
          </span>
        </div>

        {/* Triple-Duplicated Grid for Endless Loop */}
        <div className="relative z-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {cols.map((colProjects, i) => (
            <div 
              key={i} 
              className={`mosaic-column flex flex-col ${i % 2 !== 0 ? 'mt-12 md:mt-24' : ''}`}
            >
              {colProjects.map((project, idx) => (
                <Card key={`${project.id}-${i}-${idx}`} project={project} />
              ))}
            </div>
          ))}
        </div>
      </section>

      {selectedProject && (
        <ProjectDetail
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </>
  );
}
