import Hero from "@/components/home/Hero";
import ProductGrid from "@/components/product/ProductGrid";
import AboutSection from "@/components/home/AboutSection";
import ContactSection from "@/components/home/ContactSection";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <ProductGrid />
      <AboutSection />
      <ContactSection />
    </main>
  );
}