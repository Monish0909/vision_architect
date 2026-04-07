import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({ 
  subsets: ["latin"], 
  variable: "--font-playfair",
  weight: ["400", "500", "600", "700"]
});

export const metadata = {
  title: "Vision Architects | Our vision to resonance with your dreams",
  description: "Leading architects in Jaipur, Rajasthan. Vision Architects, located in Malviya Nagar, provides expert architectural and interior design services tailored to your needs.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${playfair.variable} ${inter.className}`}>
        <SmoothScroll>
          <Navigation />
          <div className="relative z-10 bg-[var(--bg-color)] min-h-screen">
            {children}
          </div>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
