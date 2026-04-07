import ProjectCatalog from "@/components/ProjectCatalog";
import BlurText from "@/components/BlurText";

export const metadata = {
  title: "Projects | Jaipur Design & Architect",
  description: "Our projects reflect our dedication to timelessness, beauty and the enrichment of everyday life.",
};

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-[var(--bg-color)] pt-32 md:pt-48">
      {/* Hero Section — Powerhouse Style */}
      <section className="px-6 md:px-12 lg:px-20 mb-16 md:mb-24 max-w-[1800px] mx-auto">
        <span className="text-[10px] tracking-[0.4em] uppercase text-[var(--accent-color)] font-inter mb-6 block">
          Projects
        </span>
        <h1 className="max-w-4xl">
          <BlurText
            text="Our projects reflect our dedication to timelessness, beauty and the enrichment of everyday life."
            delay={50}
            animateBy="words"
            direction="top"
            className="font-playfair text-4xl md:text-5xl lg:text-7xl text-[var(--text-primary)] leading-[1.1]"
          />
        </h1>
      </section>

      {/* Filter / Search Bar — Powerhouse Style */}
      <section className="px-6 md:px-12 lg:px-20 mb-12 max-w-[1800px] mx-auto border-t border-black/5 pt-8 flex items-center justify-between">
        <div className="flex gap-8 items-center">
          <span className="text-xs uppercase tracking-widest text-[var(--text-primary)] font-medium cursor-pointer flex items-center gap-2">
            Filter
            <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </span>
        </div>
        <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[var(--text-secondary)] font-medium cursor-pointer hover:text-[var(--text-primary)] transition-colors">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="6" cy="6" r="5" stroke="currentColor" strokeWidth="1.2"/>
            <path d="M10 10L13 13" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
          </svg>
          <span>Search</span>
        </div>
      </section>

      {/* Unified 4-Column Grid */}
      <ProjectCatalog />
    </main>
  );
}
