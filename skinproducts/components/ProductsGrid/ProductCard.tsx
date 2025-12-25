'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Icon } from '@iconify/react';
import { useCart } from '@/context/CartContext';
import { ProductWithCategory } from '@/lib/data';

export default function ProductCard({ product }: { product: ProductWithCategory }) {
  const { openCart } = useCart();

  return (
    <Link
      href={`/products/${product.id}`}
      className="bg-white rounded-lg shadow-sm hover:shadow-lg transition-all duration-300 p-6 group relative overflow-hidden block"
    >
      <div className='relative group-hover:blur-sm'>
        <div className="mb-4">
          <h3 className="text-sm font-medium text-gray-900 mb-1">{product.name}</h3>
          <p className="text-sm text-gray-600">{product.price}</p>
        </div>
        <div className="relative h-48 mb-4 flex items-center justify-center transition-all duration-300">
          <Image
            src={product.image}
            alt={product.name}
            width={180}
            height={180}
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
  );
}
