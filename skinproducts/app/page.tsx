import PageBackground from '@/components/PageBackground';
import HeroSection from '@/components/HeroSection';
import FeaturesSection from '@/components/FeaturesSection';
import ProductsSection from '@/components/ProductsSection';
import CollaborationSection from '@/components/CollaborationSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import UpcomingProducts from '@/components/UpcomingProducts';
import OurBlog from '@/components/OurBlog';

export default function Home() {
  return (
    <PageBackground>
      <main className="min-h-screen">
        <HeroSection />
        <FeaturesSection />
        <ProductsSection />
        <CollaborationSection />
        <TestimonialsSection />
        <UpcomingProducts />
        <OurBlog />
      </main>
    </PageBackground>
  );
}
