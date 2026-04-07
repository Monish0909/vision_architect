"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { projectsData } from "@/data/projects";
import ProjectDetail from "./ProjectDetail";
import BlurText from "./BlurText";

export default function ProjectGrid({ limit = null }) {
  const [selectedProject, setSelectedProject] = useState(null);
  const gridRef = useRef(null);
  const watermarkRef = useRef(null);

  const displayProjects = limit ? projectsData.slice(0, limit) : projectsData;

  // Split into two columns exactly like Powerhouse — left and right columns
  // with right column offset downward to create asymmetric masonry
  const leftCol = displayProjects.filter((_, i) => i % 2 === 0);
  const rightCol = displayProjects.filter((_, i) => i % 2 !== 0);

  useEffect(() => {
    let gsap, ScrollTrigger;
    const initGSAP = async () => {
      const gsapModule = await import("gsap");
      const stModule = await import("gsap/ScrollTrigger");
      gsap = gsapModule.gsap;
      ScrollTrigger = stModule.ScrollTrigger;
      gsap.registerPlugin(ScrollTrigger);

      // Watermark parallax — moves at ~20% scroll speed (Powerhouse style)
      if (watermarkRef.current) {
        gsap.to(watermarkRef.current, {
          yPercent: -25,
          ease: "none",
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.5,
          },
        });
      }

      // Each card: clip-path mask reveal from bottom (like Powerhouse curtain effect)
      const cards = gsap.utils.toArray(".project-card-inner");
      cards.forEach((card) => {
        // The image inside scales up slightly as it enters — simulating camera pull-back
        const img = card.querySelector(".card-image");
        gsap.fromTo(
          img,
          { scale: 1.15 },
          {
            scale: 1,
            duration: 1.4,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 90%",
              end: "top 20%",
              scrub: false,
              toggleActions: "play none none reverse",
            },
          }
        );

        // Clip-path curtain reveal
        gsap.fromTo(
          card,
          { clipPath: "inset(100% 0% 0% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.2,
            ease: "power3.inOut",
            scrollTrigger: {
              trigger: card,
              start: "top 88%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });

      // Right column has a different vertical starting offset (Powerhouse stagger)
      // and moves at a SLIGHTLY different parallax speed to fake depth
      const leftCards = gsap.utils.toArray(".col-left .project-card-inner");
      const rightCards = gsap.utils.toArray(".col-right .project-card-inner");

      leftCards.forEach((card) => {
        gsap.to(card, {
          y: -40,
          ease: "none",
          scrollTrigger: {
            trigger: card,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      });

      rightCards.forEach((card) => {
        gsap.to(card, {
          y: -80, // right col moves faster — creates layered depth
          ease: "none",
          scrollTrigger: {
            trigger: card,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      });
    };

    initGSAP();
    return () => {
      import("gsap/ScrollTrigger").then(({ ScrollTrigger }) => {
        ScrollTrigger.getAll().forEach((t) => t.kill());
      });
    };
  }, []);

  const ProjectCard = ({ project }) => (
    <div
      className="project-card group mb-10 md:mb-16 cursor-pointer"
      onClick={() => setSelectedProject(project)}
    >
      {/* The mask container with clip-path reveal */}
      <div className="project-card-inner relative overflow-hidden">
        {/* Dark overlay on hover */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-colors duration-700 z-10" />

        {/* The image with zoom-out-on-enter effect */}
        <div
          className="card-image relative w-full"
          style={{ aspectRatio: "4/5" }}
        >
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, 45vw"
            className="object-cover"
            priority
          />
        </div>

        {/* Hover Info — slides up from bottom, minimal like Powerhouse */}
        <div className="absolute bottom-0 left-0 right-0 p-6 z-20 translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
          <span className="text-white/90 text-[10px] tracking-[0.25em] uppercase font-inter">
            View Project
          </span>
        </div>
      </div>

      {/* Caption below image — exactly like Powerhouse */}
      <div className="mt-4 flex items-start justify-between">
        <div>
          <BlurText
            text={project.title}
            delay={60}
            animateBy="words"
            direction="bottom"
            stepDuration={0.35}
            className="font-playfair text-lg text-[var(--text-primary)] leading-tight"
          />
          <p className="text-[11px] tracking-widest uppercase text-[var(--text-secondary)] mt-1 font-inter">
            {project.category}
          </p>
        </div>
        <span className="text-[11px] text-[var(--text-secondary)] font-inter mt-1">
          {project.year}
        </span>
      </div>
    </div>
  );

  return (
    <>
      <section ref={gridRef} className="relative pt-28 pb-20 px-6 md:px-12 lg:px-20 max-w-screen-xl mx-auto overflow-hidden">
        {/* Background Watermark — exactly like Powerhouse */}
        <div
          ref={watermarkRef}
          className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none select-none z-0"
          style={{ top: "5%", willChange: "transform" }}
        >
          <span
            className="block font-inter font-black text-[20vw] leading-none tracking-tighter uppercase"
            style={{ color: "rgba(0,0,0,0.03)", whiteSpace: "nowrap" }}
          >
            JAIPUR
          </span>
          <span
            className="block font-inter font-black text-[20vw] leading-none tracking-tighter uppercase mt-2"
            style={{ color: "rgba(0,0,0,0.03)", whiteSpace: "nowrap" }}
          >
            DESIGN
          </span>
        </div>

        {/* Asymmetric Two-Column Grid */}
        <div className="relative z-10 grid grid-cols-2 gap-x-8 md:gap-x-12">
          {/* Left Column — starts at y=0 */}
          <div className="col-left pt-0">
            {leftCol.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>

          {/* Right Column — offset down by ~180px to create Powerhouse asymmetric stagger */}
          <div className="col-right" style={{ paddingTop: "clamp(80px, 12vw, 180px)" }}>
            {rightCol.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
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
