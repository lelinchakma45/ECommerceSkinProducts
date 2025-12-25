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
        <BlogDetailHero />
        <BlogContent />
        <TestimonialsSection />
      </main>
    </PageBackground>
  );
}
