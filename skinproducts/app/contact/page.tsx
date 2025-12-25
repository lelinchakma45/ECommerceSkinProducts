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
        <ContactHero />
        <ContactForm />
      </main>
    </PageBackground>
  );
}
