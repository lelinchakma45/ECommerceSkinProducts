import PageBackground from '@/components/PageBackground';
import BlogDetailHero from '@/components/BlogDetailHero';
import BlogContent from '@/components/BlogContent';
import TestimonialsSection from '@/components/TestimonialsSection';

export const metadata = {
  title: 'Blog Details - E-Shoping',
  description: 'Read our detailed article about skincare and beauty tips',
};

interface BlogDetailPageProps {
  params: {
    id: string;
  };
}

export default function BlogDetailPage({ params }: BlogDetailPageProps) {
  return (
    <PageBackground>
      <main className="min-h-screen">
        <div data-aos="fade-up">
          <BlogDetailHero />
        </div>
        <div data-aos="fade-up" data-aos-delay="100">
          <BlogContent />
        </div>
        <div data-aos="fade-up" data-aos-delay="200">
          <TestimonialsSection />
        </div>
      </main>
    </PageBackground>
  );
}
