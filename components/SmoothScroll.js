"use client";

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from '@studio-freight/lenis';

export default function SmoothScroll({ children }) {
  const pathname = usePathname();

  useEffect(() => {
    let gsap;
    let ScrollTrigger;
    let lenis;

    const init = async () => {
      const gsapModule = await import('gsap');
      const stModule = await import('gsap/ScrollTrigger');
      gsap = gsapModule.gsap;
      ScrollTrigger = stModule.ScrollTrigger;
      
      gsap.registerPlugin(ScrollTrigger);

      // Initialize Lenis with premium "weighty" settings
      // Enable infinite scroll ONLY on the homepage
      const isHome = pathname === "/";

      lenis = new Lenis({
        duration: 1.5,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
        wheelMultiplier: 1.1,
        smoothTouch: false,
        touchMultiplier: 2,
        infinite: isHome, // Infinite loop for homepage discovery
      });

      // Synchronize Lenis with GSAP ScrollTrigger
      lenis.on('scroll', ScrollTrigger.update);

      gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
      });

      gsap.ticker.lagSmoothing(0);

      // Connect ScrollTrigger to Lenis scroll
      ScrollTrigger.scrollerProxy(document.body, {
        scrollTop(value) {
          return arguments.length ? lenis.scrollTo(value, { immediate: true }) : lenis.scroll;
        },
        getBoundingClientRect() {
          return { top: 0, left: 0, width: window.innerWidth, height: window.innerHeight };
        },
        pinType: document.body.style.transform ? "transform" : "fixed"
      });

      ScrollTrigger.addEventListener("refresh", () => lenis.raf());
      ScrollTrigger.refresh();

      // If infinite, we might need a small offset to ensure the loop is seamless
      if (isHome) {
        window.scrollTo(0, 0);
      }
    };

    init();

    return () => {
      if (lenis) {
        lenis.destroy();
      }
    };
  }, [pathname]); // Re-init on path change to toggle infinite mode

  return <>{children}</>;
}
