import PageBackground from '@/components/PageBackground';
import CheckoutForm from '@/components/CheckoutForm';
import CheckoutSummary from '@/components/CheckoutSummary';

export const metadata = {
  title: 'Checkout - E-Shoping',
  description: 'Complete your order and checkout',
};

export default function CheckoutPage() {
  return (
    <PageBackground>
      <main className="min-h-screen py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left Side - Checkout Form (2 columns) */}
            <div className="lg:col-span-2">
              <CheckoutForm />
            </div>

            {/* Right Side - Order Summary (1 column) */}
            <div className="lg:col-span-1">
              <CheckoutSummary />
            </div>
          </div>
        </div>
      </main>
    </PageBackground>
  );
}
