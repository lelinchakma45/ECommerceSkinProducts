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
        <div data-aos="fade-up">
          <HeroSection />
        </div>
        <div data-aos="fade-up" data-aos-delay="100">
          <FeaturesSection />
        </div>
        <div data-aos="fade-up" data-aos-delay="200">
          <ProductsSection />
        </div>
        <div data-aos="fade-up" data-aos-delay="100">
          <CollaborationSection />
        </div>
        <div data-aos="fade-up" data-aos-delay="200">
          <TestimonialsSection />
        </div>
        <div data-aos="fade-up" data-aos-delay="100">
          <UpcomingProducts />
        </div>
        <div data-aos="fade-up" data-aos-delay="200">
          <OurBlog />
        </div>
      </main>
    </PageBackground>
  );
}
