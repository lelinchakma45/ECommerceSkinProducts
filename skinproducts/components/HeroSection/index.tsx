import Image from 'next/image';
import Link from 'next/link';

const HeroSection = () => {
  return (
    <section className="bg-gradient-to-b from-[#f9f8f5] to-transparent py-16 md:py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-gray-900 leading-tight">
              Luxury care for hair and skin
            </h1>
            <p className="text-gray-600 text-lg leading-relaxed max-w-lg">
              Discover luxurious blend of science and nature in every product, ensuring the best care for your skin and hair.
              Experience the transformation with our premium collection.
            </p>
            <Link href="/products" className="bg-white border border-gray-900 hover:bg-gray-900 hover:text-white text-gray-900 px-8 py-3 rounded-md text-sm font-medium transition-all duration-300 inline-block">
              Shop Now
            </Link>
          </div>

          {/* Right Image */}
          <div className="relative h-[400px] md:h-[500px] flex items-center justify-center">
            <div className="relative w-full h-full flex items-center justify-center">
              <Image
                src="/hero/product1.png"
                alt="Luxury skincare product"
                fill
                className="object-contain"
                quality={90}
              />
            </div>
            {/* Elliptical Shadow */}
            <div
              className='absolute bottom-0 w-[350px] h-[40px] rounded-full blur-xl z-9'
              style={{
                background: 'radial-gradient(ellipse, rgba(0, 0, 0, 0.15) 0%, rgba(0, 0, 0, 0.08) 40%, transparent 70%)',
              }}
            ></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
