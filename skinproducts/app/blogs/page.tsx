import PageBackground from '@/components/PageBackground';
import BlogsHero from '@/components/BlogsHero';
import BlogsGrid from '@/components/BlogsGrid';

export const metadata = {
  title: 'Blogs - E-Shoping',
  description: 'Read our latest articles about skincare, hair care, tips, and product reviews',
};

export default function BlogsPage() {
  return (
    <PageBackground>
      <main className="min-h-screen">
        <div data-aos="fade-up">
          <BlogsHero />
        </div>
        <div data-aos="fade-up" data-aos-delay="100">
          <BlogsGrid />
        </div>
      </main>
    </PageBackground>
  );
}
