'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import BlurText from '@/components/BlurText';

export default function ContactPage() {
  const formRef = useRef(null);

  useEffect(() => {
    gsap.from(formRef.current, {
      opacity: 0,
      y: 50,
      duration: 1.5,
      delay: 0.5,
      ease: 'power3.out'
    });
  }, []);

  return (
    <main className="bg-[var(--bg-color)] pt-48 pb-32">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
          
          {/* Left: Info */}
          <div>
            <h1 className="text-6xl md:text-8xl font-playfair font-bold mb-12">
              Join our <span className="text-[var(--accent-gold)]">Vision</span>.
            </h1>
            
            <div className="space-y-16">
              {/* Malviya Nagar Studio */}
              <div>
                <h4 className="text-xs uppercase tracking-[0.5em] text-[var(--accent-gold)] mb-6">The Studio</h4>
                <p className="text-[var(--text-primary)] text-2xl md:text-3xl font-playfair leading-relaxed">
                  First Floor, 6/200, Sector 7<br />
                  Malviya Nagar, Jaipur<br />
                  Rajasthan 302017
                </p>
                <div className="mt-8 flex gap-4">
                  <span className="text-[var(--accent-gold)] text-[10px] uppercase tracking-widest border border-[var(--accent-gold)] px-3 py-1 rounded-full">
                    9:00 AM — 6:00 PM
                  </span>
                  <span className="text-[var(--text-primary)]/40 text-[10px] uppercase tracking-widest px-3 py-1">
                    Jaipur & Nearby Areas
                  </span>
                </div>
              </div>

              {/* Communication Layer */}
              <div>
                <h4 className="text-xs uppercase tracking-[0.5em] text-[var(--accent-gold)] mb-6">Speak to Chetanji</h4>
                <div className="space-y-4">
                  <p className="text-[var(--text-primary)] text-xl hover:text-[var(--accent-gold)] transition-colors cursor-pointer tracking-wider">
                    +91 96640 63699
                  </p>
                  <p className="text-[var(--text-primary)] text-xl hover:text-[var(--accent-gold)] transition-colors cursor-pointer tracking-wider">
                    visionarchitects@studio.in
                  </p>
                </div>
              </div>

              {/* Reputation */}
              <div className="pt-12 border-t border-[var(--text-primary)]/10">
                <p className="text-[var(--text-primary)]/50 text-xs uppercase tracking-widest leading-loose max-w-sm">
                  From regular site supervision to CCTV-monitored construction progress, we ensure your project is built exactly as envisioned.
                </p>
              </div>
            </div>
          </div>

          {/* Right: Interaction Form */}
          <div ref={formRef} className="bg-black/5 p-12 md:p-16 border border-[var(--text-primary)]/5">
            <h3 className="text-2xl font-playfair font-bold mb-12 uppercase tracking-tighter">Inquiry Module</h3>
            <form className="space-y-10" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="relative group">
                  <input type="text" placeholder="Name" className="w-full bg-transparent border-b border-[var(--text-primary)]/10 py-4 outline-none focus:border-[var(--accent-gold)] transition-colors uppercase text-xs tracking-widest" />
                </div>
                <div className="relative group">
                  <input type="email" placeholder="Email" className="w-full bg-transparent border-b border-[var(--text-primary)]/10 py-4 outline-none focus:border-[var(--accent-gold)] transition-colors uppercase text-xs tracking-widest" />
                </div>
              </div>
              <div className="relative group">
                <input type="text" placeholder="Interest (e.g., Villa, Penthouse, Office)" className="w-full bg-transparent border-b border-[var(--text-primary)]/10 py-4 outline-none focus:border-[var(--accent-gold)] transition-colors uppercase text-xs tracking-widest" />
              </div>
              <div className="relative group">
                <textarea placeholder="Tell us your dreams" rows="4" className="w-full bg-transparent border-b border-[var(--text-primary)]/10 py-4 outline-none focus:border-[var(--accent-gold)] transition-colors uppercase text-xs tracking-widest resize-none"></textarea>
              </div>
              
              <button className="w-full md:w-auto bg-[var(--accent-gold)] text-[var(--bg-color)] px-12 py-5 uppercase text-[10px] tracking-[0.4em] font-bold hover:brightness-110 transition-all">
                Send Transmission
              </button>
            </form>
          </div>

        </div>
      </div>
    </main>
  );
}
