import Navigation from "@/components/landing/Navigation";
import HeroSection from "@/components/landing/HeroSection";
import PhilosophySection from "@/components/landing/PhilosophySection";
import MenuSection from "@/components/landing/MenuSection";
import GallerySection from "@/components/landing/GallerySection";
import VisitSection from "@/components/landing/VisitSection";
import Footer from "@/components/landing/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#F5F0E8]">
      <Navigation />
      <HeroSection />
      <PhilosophySection />
      <MenuSection />
      <GallerySection />
      <VisitSection />
      <Footer />
    </div>
  );
}
