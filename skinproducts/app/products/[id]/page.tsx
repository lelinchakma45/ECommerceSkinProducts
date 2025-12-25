import PageBackground from '@/components/PageBackground';
import ProductDetailHero from '@/components/ProductDetailHero';
import RelatedProducts from '@/components/RelatedProducts';

export const metadata = {
  title: 'Product Details - E-Shoping',
  description: 'View product details and specifications',
};

interface ProductDetailPageProps {
  params: {
    id: string;
  };
}

export default function ProductDetailPage({ params }: ProductDetailPageProps) {
  return (
    <PageBackground>
      <main className="min-h-screen">
        <div data-aos="fade-up">
          <ProductDetailHero />
        </div>
        <div data-aos="fade-up" data-aos-delay="100">
          <RelatedProducts />
        </div>
      </main>
    </PageBackground>
  );
}
