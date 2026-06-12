import Hero from "@/components/home/Hero";
import HomeAbout from "@/components/home/HomeAbout";
import OfferCards from "@/components/offers/OfferCards";
import GalleryGrid from "@/components/gallery/GalleryGrid";
import Testimonials from "@/components/home/Testimonials";
import ServiceGrid from "@/components/services/ServiceGrid";
import FAQSection from "@/components/home/F&Q";
export default function HomePage() {
  return (
    <>
      <Hero />
      <HomeAbout />
      <ServiceGrid />
      <OfferCards />
      <GalleryGrid />
      <FAQSection />
      <Testimonials />
    
    </>
  );
}