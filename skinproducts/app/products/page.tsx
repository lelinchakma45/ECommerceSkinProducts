import PageBackground from '@/components/PageBackground';
import ProductsHero from '@/components/ProductsHero';
import ProductsGrid from '@/components/ProductsGrid';
import TestimonialsSection from '@/components/TestimonialsSection';

export const metadata = {
  title: 'Products - E-Shoping',
  description: 'Browse our collection of luxury skincare and hair care products',
};

export default function ProductsPage() {
  return (
    <PageBackground>
      <main className="min-h-screen">
        <div data-aos="fade-up">
          <ProductsHero />
        </div>
        <div data-aos="fade-up" data-aos-delay="100">
          <ProductsGrid />
        </div>
        <div data-aos="fade-up" data-aos-delay="200">
          <TestimonialsSection />
        </div>
      </main>
    </PageBackground>
  );
}
