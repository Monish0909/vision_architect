"use client";

import { useEffect, useRef, useState } from 'react';

const CountUp = ({
  to,
  from = 0,
  direction = 'up',
  delay = 0,
  duration = 2,
  className = '',
  startWhen = true,
  separator = '',
  onStart,
  onEnd,
  decimals = null
}) => {
  const ref = useRef(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  // Helper to determine decimal places if not provided
  const getDecimalPlaces = (num) => {
    const str = num.toString();
    if (str.includes('.')) {
      const parts = str.split('.');
      return parts[1].length;
    }
    return 0;
  };

  const finalDecimals = decimals !== null ? decimals : Math.max(getDecimalPlaces(from), getDecimalPlaces(to));

  useEffect(() => {
    let gsap;
    let ScrollTrigger;

    const init = async () => {
      const gsapModule = await import('gsap');
      const stModule = await import('gsap/ScrollTrigger');
      gsap = gsapModule.gsap;
      ScrollTrigger = stModule.ScrollTrigger;
      
      gsap.registerPlugin(ScrollTrigger);

      if (!ref.current) return;

      const obj = { value: from };
      
      ScrollTrigger.create({
        trigger: ref.current,
        start: "top 90%",
        onEnter: () => {
          if (hasAnimated) return;
          if (!startWhen) return;
          
          setHasAnimated(true);
          if (onStart) onStart();

          gsap.to(obj, {
            value: to,
            duration: duration,
            delay: delay,
            ease: "power2.out",
            onUpdate: () => {
              if (ref.current) {
                let val = obj.value.toFixed(finalDecimals);
                if (separator) {
                  val = val.replace(/\B(?=(\d{3})+(?!\d))/g, separator);
                }
                ref.current.textContent = val;
              }
            },
            onComplete: () => {
              if (onEnd) onEnd();
            }
          });
        }
      });
    };

    init();

    return () => {
      if (ScrollTrigger) {
        ScrollTrigger.getAll().forEach(t => t.kill());
      }
    };
  }, [to, from, delay, duration, startWhen, separator, finalDecimals, onStart, onEnd, hasAnimated]);

  return <span ref={ref} className={className}>{from}</span>;
};

export default CountUp;
