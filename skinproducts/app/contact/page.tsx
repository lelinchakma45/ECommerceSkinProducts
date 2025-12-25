import PageBackground from '@/components/PageBackground';
import ContactHero from '@/components/ContactHero';
import ContactForm from '@/components/ContactForm';

export const metadata = {
  title: 'Contact Us - E-Shoping',
  description: 'Get in touch with us for any questions or inquiries',
};

export default function ContactPage() {
  return (
    <PageBackground>
      <main className="min-h-screen">
        <div data-aos="fade-up">
          <ContactHero />
        </div>
        <div data-aos="fade-up" data-aos-delay="100">
          <ContactForm />
        </div>
      </main>
    </PageBackground>
  );
}
