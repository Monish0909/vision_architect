"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { projectsData } from "@/data/projects";
import ProjectDetail from "./ProjectDetail";
import BlurText from "./BlurText";

export default function ProjectCatalog() {
  const [selectedProject, setSelectedProject] = useState(null);
  const gridRef = useRef(null);

  useEffect(() => {
    let gsap, ScrollTrigger;
    const initGSAP = async () => {
      const gsapModule = await import("gsap");
      const stModule = await import("gsap/ScrollTrigger");
      gsap = gsapModule.gsap;
      ScrollTrigger = stModule.ScrollTrigger;
      gsap.registerPlugin(ScrollTrigger);

      // Simple curtain reveal for each card
      const cards = gsap.utils.toArray(".catalog-card-inner");
      cards.forEach((card, i) => {
        gsap.fromTo(
          card,
          { clipPath: "inset(100% 0% 0% 0%)", y: 30, opacity: 0 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            y: 0,
            opacity: 1,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 92%",
              toggleActions: "play none none reverse",
            },
            delay: (i % 4) * 0.1 // Stagger by column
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

  return (
    <div ref={gridRef} className="px-6 md:px-12 lg:px-20 pb-32 max-w-[1800px] mx-auto">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-12">
        {projectsData.map((project) => (
          <div
            key={project.id}
            className="group cursor-pointer"
            onClick={() => setSelectedProject(project)}
          >
            {/* Image Container */}
            <div className="catalog-card-inner relative overflow-hidden bg-gray-100 aspect-[4/5] mb-4">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              />
              {/* Subtle overlay on hover */}
              <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>

            {/* Caption */}
            <div className="flex flex-col">
              <h3 className="font-playfair text-lg md:text-xl text-[var(--text-primary)] group-hover:text-[var(--accent-color)] transition-colors duration-300">
                {project.title}
              </h3>
              <div className="flex justify-between items-center mt-1">
                <span className="text-[10px] tracking-[0.2em] uppercase text-[var(--text-secondary)] font-inter">
                  {project.category}
                </span>
                <span className="text-[10px] text-[var(--text-secondary)] font-inter">
                  {project.year}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {selectedProject && (
        <ProjectDetail
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </div>
  );
}
