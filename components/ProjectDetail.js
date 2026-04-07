"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";

export default function ProjectDetail({ project, onClose }) {
  const overlayRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    // Lock body scroll
    document.body.style.overflow = "hidden";
    
    // Animate overlay in
    gsap.to(overlayRef.current, {
      y: "0%",
      duration: 0.8,
      ease: "power3.inOut"
    });

    // Animate content items on scroll reveal
    const initScrollTrigger = async () => {
      const stModule = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(stModule.ScrollTrigger);

      // Reveal all blocks as they enter
      const blocks = gsap.utils.toArray(".reveal-block");
      blocks.forEach((block) => {
        gsap.fromTo(block, 
          { opacity: 0, y: 30 },
          { 
            opacity: 1, 
            y: 0, 
            duration: 0.8, 
            ease: "power2.out",
            scrollTrigger: {
              trigger: block,
              start: "top 90%",
              toggleActions: "play none none reverse",
              scroller: overlayRef.current // Important: scroller is the modal
            }
          }
        );
      });
    };

    initScrollTrigger();

    return () => {
      document.body.style.overflow = "auto";
      import("gsap/ScrollTrigger").then(({ ScrollTrigger }) => {
        ScrollTrigger.getAll().forEach(t => t.kill());
      });
    };
  }, []);

  const handleClose = () => {
    gsap.to(overlayRef.current, {
      y: "100%",
      duration: 0.7,
      ease: "power3.inOut",
      onComplete: onClose
    });
  };

  if (!project) return null;

  // Split gallery images for interspersed layout
  const firstImage = project.details && project.details.length > 0 ? project.details[0] : null;
  const remainingImages = project.details && project.details.length > 1 ? project.details.slice(1) : [];

  return (
    <div 
      ref={overlayRef}
      className="fixed inset-0 z-[100] bg-[#FAFAF8] w-full h-[100dvh] overflow-y-auto transform translate-y-full"
      style={{ willChange: "transform" }}
      data-lenis-prevent
    >
      {/* Close Button */}
      <button 
        onClick={handleClose}
        className="fixed top-6 right-6 z-50 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg hover:scale-105 transition-transform"
        aria-label="Close project"
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M15 1L1 15" stroke="black" strokeWidth="2" strokeLinecap="round"/>
          <path d="M1 1L15 15" stroke="black" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      </button>

      {/* 1. Main Hero Image */}
      <div className="relative w-full h-[80vh] md:h-[90vh]">
        <Image
          src={project.image}
          alt={project.title}
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
        <div className="absolute bottom-10 left-10 md:left-20 text-white">
          <h1 className="font-playfair text-4xl md:text-7xl mb-4">{project.title}</h1>
          <p className="font-inter text-sm md:text-lg uppercase tracking-widest bg-[#C4956A] inline-block px-4 py-1">
            {project.category}
          </p>
        </div>
      </div>

      {/* 2. First Detail Image (Interspersed Before Text) */}
      {firstImage && (
        <div className="reveal-block w-full py-12 md:py-24 px-6 md:px-20 max-w-[1800px] mx-auto">
          <div className="relative w-full h-[50vh] md:h-[80vh] bg-gray-100">
            <Image
              src={firstImage.img}
              alt={firstImage.title}
              fill
              className="object-cover"
            />
          </div>
          <p className="text-sm text-gray-500 uppercase tracking-widest mt-4 ml-2">{firstImage.title}</p>
        </div>
      )}

      {/* 3. Narrative Text Content Area */}
      <div className="reveal-block container mx-auto py-12 md:py-24 px-6 md:px-20 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-24">
          
          {/* Details Sidebar */}
          <div className="md:col-span-4 order-2 md:order-1">
            <div className="border-t border-black/10 pt-6">
              <h3 className="text-xs uppercase tracking-widest text-gray-400 mb-6">Information</h3>
              
              <div className="space-y-4 font-inter text-sm md:text-base">
                <div className="flex justify-between border-b border-black/5 pb-2">
                  <span className="text-gray-500">Location</span>
                  <span className="font-medium text-right text-[var(--text-primary)]">{project.location}</span>
                </div>
                <div className="flex justify-between border-b border-black/5 pb-2">
                  <span className="text-gray-500">Year</span>
                  <span className="font-medium text-right text-[var(--text-primary)]">{project.year}</span>
                </div>
                <div className="flex justify-between border-b border-black/5 pb-2">
                  <span className="text-gray-500">Area</span>
                  <span className="font-medium text-right text-[var(--text-primary)]">{project.size}</span>
                </div>
                <div className="flex justify-between border-b border-black/5 pb-2">
                  <span className="text-gray-500">Services</span>
                  <span className="font-medium text-right text-[var(--text-primary)]">{project.category}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Description Text */}
          <div className="md:col-span-8 order-1 md:order-2">
            <h2 className="font-playfair text-2xl md:text-4xl leading-tight mb-8 text-[var(--text-primary)]">
              Transforming this environment through dedicated craftsmanship and refined architectural vision.
            </h2>
            <p className="font-inter text-gray-700 leading-relaxed text-lg lg:text-xl">
              {project.description}
            </p>
          </div>
        </div>
      </div>

      {/* 4. Remaining Gallery Images */}
      {remainingImages.length > 0 && (
        <div className="pb-32 space-y-12 md:space-y-24 px-6 md:px-20 max-w-[1800px] mx-auto">
          {remainingImages.map((detail, idx) => (
            <div key={idx} className="reveal-block w-full">
              <div className="relative w-full h-[50vh] md:h-[80vh] bg-gray-100">
                <Image
                  src={detail.img}
                  alt={detail.title}
                  fill
                  className="object-cover"
                />
              </div>
              <p className="text-sm text-gray-500 uppercase tracking-widest mt-4 ml-2">{detail.title}</p>
            </div>
          ))}
        </div>
      )}
      
      {/* Conclusion / Back to Grid Button */}
      <div className="reveal-block pb-32 flex flex-col items-center justify-center cursor-pointer group" onClick={handleClose}>
        <span className="text-xs uppercase tracking-widest text-[#C4956A] mb-4">Back to Portfolio</span>
        <h2 className="font-playfair text-4xl group-hover:scale-105 transition-transform duration-500">Close Project</h2>
      </div>
    </div>
  );
}
