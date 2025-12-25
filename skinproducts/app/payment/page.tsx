import PageBackground from '@/components/PageBackground';
import PaymentForm from '@/components/PaymentForm';

export const metadata = {
  title: 'Payment - E-Shoping',
  description: 'Complete your payment securely',
};

export default function PaymentPage() {
  return (
    <PageBackground>
      <main className="min-h-screen py-16">
        <div className="max-w-7xl mx-auto px-6">
          <PaymentForm />
        </div>
      </main>
    </PageBackground>
  );
}
