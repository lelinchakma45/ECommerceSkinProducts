import PageBackground from '@/components/PageBackground';
import Link from 'next/link';
import Image from 'next/image';

export const metadata = {
  title: 'Order Cancelled - E-Shoping',
  description: 'Your order has been cancelled',
};

export default function OrderCancellationPage() {
  return (
    <PageBackground>
      <main className="min-h-screen flex items-center justify-center pt-16">
        <div className="max-w-7xl mx-auto bg-white rounded-lg p-12 text-center">
          {/* Cancellation Illustration */}
          <div className="mb-8 flex justify-center">
            <div className="relative w-64 h-64">
              <Image
                src="/others/f7ebda168d668f9d892fed521d910381999b0214.png"
                alt="Order Cancelled"
                fill
                className="object-contain"
              />
            </div>
          </div>

          {/* Cancellation Message */}
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Your order is Canceled
          </h1>
          <p className="text-gray-600 text-base leading-relaxed mb-8 mx-auto">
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
      </main>
    </PageBackground>
  );
}
