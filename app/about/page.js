'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import BlurText from '@/components/BlurText';
import CountUp from '@/components/CountUp';

const testimonials = [
  {
    name: "Piyush Sikarwal",
    text: "The final design was stunning, and I have received numerous compliments on it. Professional from the initial consultation to final delivery.",
    role: "Home Renovation"
  },
  {
    name: "Ravi Meena",
    text: "Bhut badiya kaam kiya. Penthouse ka interior krwaya tha humne... jo kuch chaiye tha, sbkuch humari needs ke according design kiya. Site supervision was excellent.",
    role: "Penthouse Interior"
  },
  {
    name: "Ayush Bhardwaj",
    text: "Vision Architects has been extremely cooperative and conducted many site visits. They delivered all designs on time with desired modifications.",
    role: "Local Guide"
  },
  {
    name: "Vinod Panchal",
    text: "Building my dream home in Kota was a challenging journey, but Vision Architects made it an effortless and joyful experience. Commitment to excellence is unmatched.",
    role: "Dream Home, Kota"
  }
];

export default function AboutPage() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.about-image', {
        scale: 1.2,
        duration: 2,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.about-image',
          start: 'top bottom',
          scrub: true
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <main ref={sectionRef} className="bg-[var(--bg-color)]">
      {/* Hero Section */}
      <section className="pt-48 pb-24 px-6 md:px-12 container mx-auto">
        <div className="max-w-4xl">
          <h1 className="text-6xl md:text-8xl font-playfair font-bold mb-8 leading-tight">
            Our vision <span className="text-[var(--accent-gold)]">resonates</span> with your dreams.
          </h1>
          <p className="text-[var(--text-primary)]/60 text-lg md:text-xl uppercase tracking-widest leading-relaxed">
            Led by Chetanji's commitment to excellence and a deep understanding of human experience, Vision Architects turns architectural aspirations into enduring realities.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 border-y border-[var(--text-primary)]/10">
        <div className="container mx-auto px-6 md:px-12 grid grid-cols-2 lg:grid-cols-4 gap-12">
          {[
            { label: "Successful Projects", value: 250, suffix: "+" },
            { label: "G-Reviews (5.0 Stars)", value: 106, suffix: "" },
            { label: "Years of Excellence", value: 12, suffix: "+" },
            { label: "Photos of Work", value: 295, suffix: "+" }
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-4xl md:text-6xl font-playfair text-[var(--accent-gold)] mb-4">
                <CountUp to={stat.value} duration={2} />{stat.suffix}
              </div>
              <p className="text-[var(--text-primary)]/40 text-[10px] uppercase tracking-[0.3em]">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-32 px-6 md:px-12 container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div className="about-image relative aspect-[3/4] overflow-hidden grayscale brightness-75">
            <Image 
              src="https://images.unsplash.com/photo-1541824232263-4173aec13927?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
              alt="Philosophy"
              fill
              className="object-cover"
            />
          </div>
          <div className="space-y-12">
            <h2 className="text-4xl md:text-5xl font-playfair font-bold">The Vision Architect Philosophy</h2>
            <div className="space-y-6 text-[var(--text-primary)]/70 text-lg leading-relaxed">
              <p>
                Founded on the principle that architecture is more than just sketches on paper, Vision Architects focuses on regular site visits, continuous supervision, and timely delivery of designs that suit individual needs.
              </p>
              <p>
                From villas in Jaipur to dream homes in Kota, we bridge the gap between imagination and construction through dedicated site visits and personalized design modifications.
              </p>
              <div className="pt-8 border-t border-[var(--text-primary)]/10">
                <p className="text-[var(--accent-gold)] font-playfair italic text-2xl">
                  "Ghar matlab Vision Architect."
                </p>
                <p className="text-sm uppercase tracking-widest mt-2">— Vipul Sharma</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-32 bg-black/5">
        <div className="container mx-auto px-6 md:px-12">
          <h2 className="text-xs uppercase tracking-[0.5em] text-[var(--accent-gold)] mb-16 text-center">Client Voice</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-[var(--bg-color)] p-12 border border-[var(--text-primary)]/5 hover:border-[var(--accent-gold)]/30 transition-colors duration-500">
                <div className="text-[var(--accent-gold)] mb-6">★★★★★</div>
                <p className="text-[var(--text-primary)]/80 italic text-lg mb-8 leading-relaxed">"{t.text}"</p>
                <div>
                  <h4 className="text-[var(--text-primary)] font-playfair font-bold">{t.name}</h4>
                  <p className="text-[var(--text-primary)]/40 text-[10px] uppercase tracking-widest mt-1">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
