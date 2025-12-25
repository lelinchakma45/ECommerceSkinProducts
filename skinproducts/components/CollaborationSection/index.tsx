'use client';

import Image from 'next/image';
import { brands } from '@/lib/data';

const CollaborationSection = () => {
  const duplicatedBrands = [...brands, ...brands, ...brands];

  return (
    <section className="py-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-4" data-aos="fade-down">Our collaboration</h2>
          <p className="text-gray-600 max-w-2xl mx-auto" data-aos="fade-up" data-aos-delay="100">"Let's collaborate to bring the best in natural care to the world. Together, we can create exceptional products and experiences for all!"</p>
        </div>
        <div className="relative" data-aos="fade-up" data-aos-delay="200">
          <div className="flex gap-12 animate-scroll">
            {duplicatedBrands.map((brand, index) => (
              <div
                key={index}
                className="flex-shrink-0 flex items-center justify-center w-32 h-20 transition-all duration-300"
              >
                <Image
                  src={brand.logo}
                  alt={brand.name}
                  width={128}
                  height={80}
                  className="max-w-full max-h-full object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-33.33%);
          }
        }

        .animate-scroll {
          animation: scroll 20s linear infinite;
        }

        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
};

export default CollaborationSection;
