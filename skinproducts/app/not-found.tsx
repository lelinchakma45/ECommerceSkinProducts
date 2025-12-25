import Link from 'next/link';
import Image from 'next/image';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#f9f8f5] flex items-center justify-center px-6">
      <div className="max-w-2xl w-full text-center">
        {/* 404 Illustration */}
        <div className="relative mb-8">
          <h1 className="text-9xl md:text-[200px] font-bold text-gray-200 select-none">
            404
          </h1>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <Image
              src="/logo/logo.svg"
              alt="Logo"
              width={150}
              height={50}
              className="opacity-50"
            />
          </div>
        </div>

        {/* Message */}
        <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-4">
          Page Not Found
        </h2>
        <p className="text-gray-600 text-lg mb-8 max-w-md mx-auto">
          Sorry, the page you are looking for doesn't exist or has been moved.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link
            href="/"
            className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-md text-sm font-medium transition-colors inline-block"
          >
            Go Home
          </Link>
          <Link
            href="/products"
            className="bg-white border border-gray-900 hover:bg-gray-900 hover:text-white text-gray-900 px-8 py-3 rounded-md text-sm font-medium transition-all duration-300 inline-block"
          >
            Shop Products
          </Link>
        </div>

        {/* Decorative Elements */}
        <div className="mt-16 grid grid-cols-3 gap-8 opacity-30">
          <div className="relative h-24">
            <Image
              src="/backgrounds/oil.png"
              alt=""
              fill
              className="object-contain rotate-12"
            />
          </div>
          <div className="relative h-24">
            <Image
              src="/backgrounds/lotion.png"
              alt=""
              fill
              className="object-contain -rotate-12"
            />
          </div>
          <div className="relative h-24">
            <Image
              src="/backgrounds/handwash.png"
              alt=""
              fill
              className="object-contain rotate-12"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
