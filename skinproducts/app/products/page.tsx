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
        <ProductsHero />
        <ProductsGrid />
        <TestimonialsSection />
      </main>
    </PageBackground>
  );
}
