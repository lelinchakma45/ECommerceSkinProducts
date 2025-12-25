'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Icon } from '@iconify/react';
import { featuredProducts } from '@/lib/data';
import { useCart } from '@/context/CartContext';

const ProductsSection = () => {
  const { openCart } = useCart();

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
          {featuredProducts.map((product) => (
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
                  onClick={(e) => {
                    e.preventDefault();
                    openCart();
                  }}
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
