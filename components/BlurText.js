"use client";

import { useEffect, useRef, useState } from 'react';

const BlurText = ({
  text = '',
  delay = 200,
  className = '',
  animateBy = 'words',
  direction = 'top',
  threshold = 0.1,
  rootMargin = '0px',
  onAnimationComplete,
  stepDuration = 0.35,
}) => {
  const elements = animateBy === 'words' ? text.split(' ') : text.split('');
  const [inView, setInView] = useState(false);
  const containerRef = useRef(null);
  const spansRef = useRef([]);

  useEffect(() => {
    let gsap;
    let ScrollTrigger;

    const init = async () => {
      // Import GSAP dynamically since we are in a client component
      const gsapModule = await import('gsap');
      const stModule = await import('gsap/ScrollTrigger');
      gsap = gsapModule.gsap;
      ScrollTrigger = stModule.ScrollTrigger;
      
      gsap.registerPlugin(ScrollTrigger);

      if (!containerRef.current) return;

      // Clean up any existing animations
      gsap.set(spansRef.current, {
        opacity: 0,
        filter: 'blur(10px)',
        y: direction === 'top' ? -50 : 50,
      });

      ScrollTrigger.create({
        trigger: containerRef.current,
        start: `top+=${threshold * 100}% bottom`,
        onEnter: () => {
          setInView(true);
          gsap.to(spansRef.current, {
            opacity: 1,
            filter: 'blur(0px)',
            y: 0,
            duration: stepDuration * 2,
            stagger: delay / 1000,
            ease: "power2.out",
            onComplete: onAnimationComplete
          });
        },
        once: true // Only animate once as it enters view
      });
    };

    init();

    return () => {
      if (ScrollTrigger) {
        ScrollTrigger.getAll().forEach(t => t.kill());
      }
    };
  }, [text, direction, delay, threshold, stepDuration, onAnimationComplete]);

  return (
    <p ref={containerRef} className={`blur-text flex flex-wrap ${className}`}>
      {elements.map((segment, index) => (
        <span
          key={index}
          ref={(el) => (spansRef.current[index] = el)}
          style={{
            display: 'inline-block',
            willChange: 'transform, filter, opacity',
          }}
        >
          {segment === ' ' ? '\u00A0' : segment}
          {animateBy === 'words' && index < elements.length - 1 && '\u00A0'}
        </span>
      ))}
    </p>
  );
};

export default BlurText;
