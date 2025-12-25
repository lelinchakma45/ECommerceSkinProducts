import PageBackground from '@/components/PageBackground';
import Link from 'next/link';

export const metadata = {
  title: 'Order Confirmed - E-Shoping',
  description: 'Your order has been confirmed successfully',
};

export default function OrderConfirmationPage() {
  return (
    <PageBackground>
      <main className="min-h-screen flex items-center justify-center py-16">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl mx-auto bg-white rounded-lg p-12 text-center">
            {/* Success Illustration */}
            <div className="mb-8 flex justify-center">
              <div className="relative w-64 h-64">
                {/* Placeholder for illustration */}
                <div className="w-full h-full bg-gradient-to-br from-green-100 to-blue-100 rounded-full flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-7xl mb-4">✅</div>
                    <div className="text-6xl">📦</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Success Message */}
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Your order is confirmed
            </h1>
            <p className="text-gray-600 text-base leading-relaxed mb-8 max-w-xl mx-auto">
              Lorem ipsum dolor sit amet consectetur. Blandit neque non tristique ac purus imperdiet
              tellus condimentum elemen dictumst eu. In vitae pulvinar nullis malesuada condimentum
              donec facilisi auctor quam sit elementum odio.
            </p>

            {/* Return to Shop Button */}
            <Link
              href="/products"
              className="inline-block bg-orange-500 hover:bg-orange-600 text-white px-12 py-3 rounded-md font-semibold transition-colors"
            >
              Return to shop
            </Link>
          </div>
        </div>
      </main>
    </PageBackground>
  );
}
