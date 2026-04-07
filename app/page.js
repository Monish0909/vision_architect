import MosaicGrid from "@/components/MosaicGrid";

export default function Home() {
  return (
    <main className="min-h-screen bg-[var(--bg-color)]">
      {/* 
        The Mosaic Grid provides an ultra-dense, 5-column layout 
        with parallax staggering and a massive background title.
      */}
      <MosaicGrid />
    </main>
  );
}
