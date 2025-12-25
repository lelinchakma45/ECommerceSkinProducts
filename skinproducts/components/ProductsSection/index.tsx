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

const ProductsSection = () => {
  const products: Product[] = [
    { id: 1, name: 'Night cosmetic gel', price: 'BDT 250', image: '/products/0d158cdebfb9dd7fda8d93e12a3b94a636feeb7f.png' },
    { id: 2, name: 'Night cosmetic gel', price: 'BDT 250', image: '/products/16e4e7ae0266dc471520e48cf3341ce86dd1f5b8.png' },
    { id: 3, name: 'Night cosmetic gel', price: 'BDT 250', image: '/products/289a540ae55b44b51ef20f9695e5f2cc5dc6f8eb.png' },
    { id: 4, name: 'Night cosmetic gel', price: 'BDT 250', image: '/products/2c806abb8f6a7a995e55e3e8c19e7e8e97f2cfb2.png' },
    { id: 5, name: 'Night cosmetic gel', price: 'BDT 250', image: '/products/31b7c0b0e2dc1022d6b7299d943393b602942544.png' },
    { id: 6, name: 'Night cosmetic gel', price: 'BDT 250', image: '/products/41b0221a5aad63a3ea7dd50e3c5fca7b887cea44.png' },
    { id: 7, name: 'Night cosmetic gel', price: 'BDT 250', image: '/products/9d07983828fd2749dec9728acd666a9f233ae1a5.png' },
    { id: 8, name: 'Night cosmetic gel', price: 'BDT 250', image: '/products/a45724539230cb945dbe41bcfeaaa91986352ad8.png' },
  ];

  return (
    <section className="py-16 relative overflow-hidden">
      {/* Radial Gradient Background */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 w-[150vh] h-[150vh]"
        style={{
          background: 'radial-gradient(circle at center, rgba(255, 199, 57, 0.1) 0%, rgba(255, 199, 57, 0.07) 30%, rgba(255, 255, 255, 0) 60%)',
        }}
      ></div>

      {/* Background Decorative Images */}
      <div className="absolute top-8 right-8 w-32 h-32 opacity-30 rotate-45">
        <Image
          src="/backgrounds/oil.png"
          alt=""
          width={128}
          height={128}
          className="object-contain"
        />
      </div>
      {/* <div className="absolute top-16 right-8 w-32 h-32 opacity-30">
        <Image
          src="/backgrounds/lotion.png"
          alt=""
          width={128}
          height={128}
          className="object-contain"
        />
      </div> */}
      <div className="absolute bottom-8 left-32 w-72 h-72 opacity-30 rotate-45">
        <Image
          src="/backgrounds/handwash.png"
          alt=""
          width={288}
          height={288}
          className="object-contain"
        />
      </div>
      <div className="absolute bottom-12 right-16 w-36 h-36 opacity-30">
        <Image
          src="/backgrounds/lotion.png"
          alt=""
          width={144}
          height={144}
          className="object-contain"
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-4">
            Most selling products
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">"Shop our bestsellers: oils, shampoos, and lotions loved for glowing skin and healthy hair!"</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {products.map((product) => (
            <Link
              key={product.id}
              href={`/products/${product.id}`}
              className="bg-white rounded-lg shadow-sm hover:shadow-lg transition-all duration-300 p-6 group relative overflow-hidden block"
            >
              <div className='relative group-hover:blur-sm'>
                <div className="mb-4">
                  <h3 className="text-sm font-medium text-gray-900 mb-1">{product.name}</h3>
                  <p className="text-sm text-gray-600">{product.price}</p>
                </div>
                <div className="relative h-48 mb-4 flex items-center justify-center transition-all duration-300 ">
                  <Image
                    src={product.image}
                    alt={product.name}
                    width={180}
                    height={180}
                    className="object-contain"
                  />
                </div>
                {/* White blur overlay */}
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
                <button
                  onClick={(e) => e.preventDefault()}
                  className="w-8 h-8 rounded-full border border-gray-300 bg-white flex items-center justify-center group-hover:opacity-0 transition-opacity duration-300 cursor-pointer"
                >
                  <Icon
                    icon="hugeicons:view"
                    className="w-4 h-4 text-gray-600"
                  />
                </button>
                <button
                  onClick={(e) => e.preventDefault()}
                  className="w-8 h-8 rounded-full border border-gray-300 bg-white flex items-center justify-center absolute bottom-0 right-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 cursor-pointer"
                >
                  <Icon
                    icon="hugeicons:cancel-01"
                    className="w-4 h-4 text-gray-600"
                  />
                </button>
              </div>
            </Link>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center">
          <Link href="/products" className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-md text-sm font-medium transition-colors inline-block">
            View all
          </Link>
        </div>
      </div>
      
    </section>
  );
};

export default ProductsSection;
