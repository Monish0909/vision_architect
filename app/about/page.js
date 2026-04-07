"use client";

import Image from "next/image";
import BlurText from "@/components/BlurText";
import CountUp from "@/components/CountUp";

export default function AboutPage() {
  return (
    <main className="page-wrapper bg-[var(--bg-color)]">
      <div className="container mx-auto px-6 max-w-7xl">

        {/* Header Section */}
        <div className="pt-10 mb-24 md:mb-32">
          <p className="text-sm uppercase tracking-widest text-gray-500 mb-8">About</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24">
            <BlurText
              text="We design spaces that tell your story."
              delay={80}
              animateBy="words"
              direction="top"
              stepDuration={0.4}
              className="font-playfair text-4xl md:text-6xl lg:text-7xl leading-tight text-[var(--text-primary)]"
            />
            <div className="flex items-end">
              <BlurText
                text="We are Jaipur Design & Architect, a multidisciplinary firm rooted in the heart of Rajasthan. Since our establishment, we've grown into a forward-thinking team dedicated to bringing luxury, functionality, and heritage into every space we create."
                delay={25}
                animateBy="words"
                direction="bottom"
                stepDuration={0.35}
                className="font-inter text-lg md:text-xl text-gray-700 leading-relaxed max-w-lg pb-2"
              />
            </div>
          </div>
        </div>

        {/* Full Image */}
        <div className="w-full h-[60vh] md:h-[80vh] relative mb-32 bg-gray-200">
          <Image
            src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?ixlib=rb-4.0.3&auto=format&fit=crop&w=2400&q=80"
            alt="Jaipur Design Architects Studio Team"
            fill
            className="object-cover"
          />
        </div>

        {/* Services & Stats */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 mb-24">
          <div className="md:col-span-5">
            <BlurText
              text="Our Expertise"
              delay={100}
              animateBy="words"
              direction="top"
              stepDuration={0.4}
              className="font-playfair text-3xl mb-8 text-[var(--text-primary)]"
            />
            <ul className="space-y-4 font-inter text-lg text-gray-600">
              {["Architecture", "Interior Design", "Estimation", "Project Management", "Valuation"].map((service, i) => (
                <li key={service} className="flex justify-between border-b border-black/10 pb-2">
                  <span>{service}</span>
                  <span className="text-[#C4956A]">0{i + 1}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-1"></div>
          <div className="md:col-span-6 grid grid-cols-2 gap-8">
            <div className="p-8 border border-black/5 bg-white flex flex-col justify-center">
              <h3 className="font-playfair text-5xl md:text-7xl text-[#C4956A] mb-2">
                <CountUp to={12} duration={2} />+
              </h3>
              <p className="font-inter text-sm uppercase tracking-widest text-gray-500">Years of Excellence</p>
            </div>
            <div className="p-8 border border-black/5 bg-white flex flex-col justify-center">
              <h3 className="font-playfair text-5xl md:text-7xl text-[#C4956A] mb-2">
                <CountUp to={58} duration={2} />+
              </h3>
              <p className="font-inter text-sm uppercase tracking-widest text-gray-500">Projects Completed</p>
            </div>
            <div className="p-8 border border-black/5 bg-white flex flex-col justify-center col-span-2">
              <h3 className="font-playfair text-5xl md:text-7xl text-[#C4956A] mb-2">
                <CountUp to={4.8} decimals={1} duration={2} />
              </h3>
              <p className="font-inter text-sm uppercase tracking-widest text-gray-500 mb-4">Average Google Rating</p>
              <div className="flex gap-1 text-[#C4956A]">
                <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </main>
  );
}
