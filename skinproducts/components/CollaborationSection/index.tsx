'use client';

import Image from 'next/image';

const CollaborationSection = () => {
  const brands = [
    { name: 'Dove', logo: 'https://logo.clearbit.com/dove.com' },
    { name: 'Nivea', logo: 'https://logo.clearbit.com/nivea.com' },
    { name: 'Johnson\'s', logo: 'https://logo.clearbit.com/johnsonsbaby.com' },
    { name: 'Vaseline', logo: 'https://logo.clearbit.com/vaseline.com' },
    { name: 'Neutrogena', logo: 'https://logo.clearbit.com/neutrogena.com' },
    { name: 'Bioderma', logo: 'https://logo.clearbit.com/bioderma.com' },
    { name: 'L\'Oréal', logo: 'https://logo.clearbit.com/loreal.com' },
    { name: 'Garnier', logo: 'https://logo.clearbit.com/garnier.com' },
  ];
  const duplicatedBrands = [...brands, ...brands, ...brands];

  return (
    <section className="py-16 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-4">Our collaboration</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">"Let's collaborate to bring the best in natural care to the world. Together, we can create exceptional products and experiences for all!"</p>
        </div>
        <div className="relative">
          <div className="flex gap-12 animate-scroll">
            {duplicatedBrands.map((brand, index) => (
              <div
                key={index}
                className="flex-shrink-0 flex items-center justify-center w-32 h-20 grayscale hover:grayscale-0 transition-all duration-300"
              >
                <img
                  src={brand.logo}
                  alt={brand.name}
                  className="max-w-full max-h-full object-contain"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    const parent = e.currentTarget.parentElement;
                    if (parent) {
                      parent.innerHTML = `<span class="text-2xl font-bold text-gray-700">${brand.name}</span>`;
                    }
                  }}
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
