'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Icon } from '@iconify/react';

interface Product {
  id: number;
  name: string;
  price: string;
  image: string;
}

const RelatedProducts = () => {
  const products: Product[] = [
    { id: 1, name: 'Night cosmetic gel', price: 'BDT 250', image: '/products/0d158cdebfb9dd7fda8d93e12a3b94a636feeb7f.png' },
    { id: 2, name: 'Night cosmetic gel', price: 'BDT 250', image: '/products/16e4e7ae0266dc471520e48cf3341ce86dd1f5b8.png' },
    { id: 3, name: 'Night cosmetic gel', price: 'BDT 250', image: '/products/289a540ae55b44b51ef20f9695e5f2cc5dc6f8eb.png' },
    { id: 4, name: 'Night cosmetic gel', price: 'BDT 250', image: '/products/2c806abb8f6a7a995e55e3e8c19e7e8e97f2cfb2.png' },
    { id: 5, name: 'Night cosmetic gel', price: 'BDT 250', image: '/products/31b7c0b0e2dc1022d6b7299d943393b602942544.png' },
  ];

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-4">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            Related products
          </h2>
          <p className="text-gray-600 text-sm max-w-2xl mx-auto">
            Discover the future of beauty with our upcoming list, showcasing bold, sustainable, and indulgent formulations
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 mt-12">
          {products.map((product) => (
            <Link
              key={product.id}
              href={`/products/${product.id}`}
              className="bg-white rounded-lg shadow-sm hover:shadow-lg transition-all duration-300 p-6 group relative overflow-hidden block cursor-pointer"
            >
              <div className='relative group-hover:blur-sm'>
                <div className="mb-4">
                  <h3 className="text-sm font-medium text-gray-900 mb-1">{product.name}</h3>
                  <p className="text-sm text-gray-600">{product.price}</p>
                </div>
                <div className="relative h-40 mb-4 flex items-center justify-center transition-all duration-300">
                  <Image
                    src={product.image}
                    alt={product.name}
                    width={160}
                    height={160}
                    className="object-contain"
                  />
                </div>
                <div className="absolute inset-0 bg-white/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
              </div>

              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 flex flex-col items-center gap-3">
                <div className="mb-2 text-center">
                  <h3 className="text-sm font-medium text-gray-900 mb-1">{product.name}</h3>
                  <p className="text-sm text-gray-600">{product.price}</p>
                </div>
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Icon
                      key={i}
                      icon="solar:star-bold"
                      className="w-5 h-5 text-orange-400"
                    />
                  ))}
                </div>
                <button
                  onClick={(e) => e.preventDefault()}
                  className="w-10 h-10 rounded-lg border border-gray-800 flex items-center justify-center shadow-md cursor-pointer transition-colors"
                >
                  <Icon
                    icon="hugeicons:shopping-cart-01"
                    className="w-5 h-5 text-gray-800"
                  />
                </button>
              </div>

              <div className="absolute bottom-4 right-4 z-10">
                <button className="w-8 h-8 rounded-full border border-gray-300 bg-white flex items-center justify-center group-hover:opacity-0 transition-opacity duration-300 cursor-pointer">
                  <Icon
                    icon="hugeicons:view"
                    className="w-4 h-4 text-gray-600"
                  />
                </button>
                <button className="w-8 h-8 rounded-full border border-gray-300 bg-white flex items-center justify-center absolute bottom-0 right-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 cursor-pointer">
                  <Icon
                    icon="hugeicons:cancel-01"
                    className="w-4 h-4 text-gray-600"
                  />
                </button>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RelatedProducts;
