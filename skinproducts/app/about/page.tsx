import PageBackground from '@/components/PageBackground';
import AboutHero from '@/components/AboutHero';
import HowItWork from '@/components/HowItWork';
import AboutUsSection from '@/components/AboutUsSection';
import WhoAreWe from '@/components/WhoAreWe';
import CollaborationSection from '@/components/CollaborationSection';
import TestimonialsSection from '@/components/TestimonialsSection';

export const metadata = {
  title: 'About Us - E-Shoping',
  description: 'Learn more about E-Shoping and our mission to provide luxury care for hair and skin',
};
  
export default function AboutPage() {
  return (
    <PageBackground>
      <main className="min-h-screen">
        <div data-aos="fade-up">
          <AboutHero />
        </div>
        <div data-aos="fade-up" data-aos-delay="100">
          <HowItWork />
        </div>
        <div data-aos="fade-up" data-aos-delay="200">
          <AboutUsSection />
        </div>
        <div data-aos="fade-up" data-aos-delay="100">
          <WhoAreWe />
        </div>
        <div data-aos="fade-up" data-aos-delay="200">
          <CollaborationSection />
        </div>
        <div data-aos="fade-up" data-aos-delay="100">
          <TestimonialsSection />
        </div>
      </main>
    </PageBackground>
  );
}
