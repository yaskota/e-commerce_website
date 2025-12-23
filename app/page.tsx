import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { HeroSection } from "@/components/home/hero-section";
import { CategoriesSection } from "@/components/home/categories-section";
import { FeaturedProducts } from "@/components/home/featured-products";
import { DealsBanner } from "@/components/home/deals-banner";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      {/* We add 'px-4' for mobile padding and 'max-w-7xl mx-auto' for desktop centering */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <HeroSection />
        <CategoriesSection />
        <FeaturedProducts />
        <DealsBanner />
      </main>
      <Footer />
    </div>
  );
}
