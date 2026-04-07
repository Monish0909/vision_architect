"use client";

import Image from "next/image";
import BlurText from "@/components/BlurText";

export default function ContactPage() {
  return (
    <main className="page-wrapper bg-[var(--bg-color)]">
      <div className="container mx-auto px-6 max-w-7xl">

        {/* Header Section */}
        <div className="pt-10 mb-20 md:mb-32">
          <p className="text-sm uppercase tracking-widest text-gray-500 mb-8">Contact</p>
          <BlurText
            text="Get in touch"
            delay={120}
            animateBy="words"
            direction="top"
            stepDuration={0.5}
            className="font-playfair text-5xl md:text-8xl leading-none text-[var(--text-primary)]"
          />
        </div>

        {/* Quick Links Pills */}
        <div className="flex flex-wrap gap-4 mb-32">
          {[
            { label: "Email", href: "mailto:info@jaipurdesign.com" },
            { label: "Give us a call", href: "tel:09782533092" },
            { label: "Google Maps", href: "https://share.google/O883YKGK7EJEWMgTs", external: true },
            { label: "Instagram", href: "#" },
          ].map(({ label, href, external }) => (
            <a
              key={label}
              href={href}
              target={external ? "_blank" : undefined}
              rel={external ? "noreferrer" : undefined}
              className="px-6 py-3 bg-black/5 hover:bg-black/10 rounded-full font-inter text-sm font-medium transition-colors"
            >
              {label}
            </a>
          ))}
        </div>

        {/* Office Details */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 mb-24">
          <div className="border-t border-black/10 pt-8">
            <BlurText
              text="Jaipur HQ"
              delay={100}
              animateBy="words"
              direction="top"
              stepDuration={0.4}
              className="font-playfair text-3xl mb-8 text-[var(--text-primary)]"
            />
            <div className="font-inter space-y-2 text-gray-600 mb-8">
              <p>69, Ashok Vihar, New Sanganer Rd</p>
              <p>Near Varun Path, Shiv Parwati Nagar</p>
              <p>Mansarovar, Jaipur, Rajasthan 302020</p>
            </div>
            <div className="font-inter space-y-2">
              <a href="tel:09782533092" className="block text-black hover:text-[#C4956A] transition-colors font-medium">
                097825 33092
              </a>
              <p className="text-gray-500 text-sm">Open until 8:00 PM</p>
            </div>
          </div>

          <div className="md:col-span-2 relative h-[50vh] md:h-auto w-full bg-gray-200">
            <Image
              src="https://images.unsplash.com/photo-1497215842964-222b430dc094?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80"
              alt="Jaipur Design Office"
              fill
              className="object-cover"
            />
          </div>
        </div>

        {/* Google Reviews Snippet */}
        <div className="border-t border-black/10 py-24">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12">
            <BlurText
              text="What our clients say about us."
              delay={60}
              animateBy="words"
              direction="top"
              stepDuration={0.38}
              className="font-playfair text-3xl md:text-4xl max-w-md text-[var(--text-primary)]"
            />
            <div className="flex gap-1 text-[#C4956A] mt-4 md:mt-0 text-xl">
              <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
              <span className="text-black font-inter text-sm ml-2 self-center">4.8 Average</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { quote: "Best interior designer service in jaipur.", author: "Meena Rani" },
              { quote: "I absolutely loved and extremely pleased with their work.", author: "DM LAKSHMI" },
              { quote: "Proper Space utility, ventilation & lights provision.", author: "Sanjay Gohari" },
            ].map(({ quote, author }) => (
              <div key={author} className="p-8 bg-white border border-black/5">
                <p className="font-inter text-gray-600 mb-6 italic">&ldquo;{quote}&rdquo;</p>
                <p className="font-inter text-sm font-medium uppercase tracking-wider">— {author}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </main>
  );
}
