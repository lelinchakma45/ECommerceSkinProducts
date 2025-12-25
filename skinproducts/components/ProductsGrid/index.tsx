'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Icon } from '@iconify/react';

interface Product {
  id: number;
  name: string;
  price: string;
  image: string;
  category: string;
}

const ProductsGrid = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [activeTab, setActiveTab] = useState('All');

  const productImages = [
    '/products/0d158cdebfb9dd7fda8d93e12a3b94a636feeb7f.png',
    '/products/16e4e7ae0266dc471520e48cf3341ce86dd1f5b8.png',
    '/products/289a540ae55b44b51ef20f9695e5f2cc5dc6f8eb.png',
    '/products/2c806abb8f6a7a995e55e3e8c19e7e8e97f2cfb2.png',
    '/products/31b7c0b0e2dc1022d6b7299d943393b602942544.png',
    '/products/41b0221a5aad63a3ea7dd50e3c5fca7b887cea44.png',
    '/products/9d07983828fd2749dec9728acd666a9f233ae1a5.png',
    '/products/a45724539230cb945dbe41bcfeaaa91986352ad8.png',
    '/products/afad24938f31f68f020d942a62f62b1a49a8f035.png',
    '/products/bcb9bfc0925c05eec252a7be2f363f4fb585d506.png',
    '/products/bcf33adbbae0769aa26ebcdb121718032f376ceb.png',
    '/products/e3576d18dc2515ba3dc4069b0b0ba3b36f55b022.png',
  ];

  // Sample products data - 12 products per page
  const allProducts: Product[] = Array.from({ length: 24 }, (_, i) => ({
    id: i + 1,
    name: 'Night cosmetic gel',
    price: 'BDT 250',
    image: productImages[i % productImages.length],
    category: ['All', 'Lotion', 'Shampoo', 'Oil'][i % 4],
  }));

  const tabs = ['All', 'Lotion', 'Shampoo', 'Oil'];

  const filteredProducts = activeTab === 'All'
    ? allProducts
    : allProducts.filter(p => p.category === activeTab);

  const productsPerPage = 12;
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  const startIndex = (currentPage - 1) * productsPerPage;
  const currentProducts = filteredProducts.slice(startIndex, startIndex + productsPerPage);

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-8">
          {/* Tabs */}
          <div className="flex justify-center gap-2 mb-8">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => {
                  setActiveTab(tab);
                  setCurrentPage(1);
                }}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${
                  activeTab === tab
                    ? 'bg-orange-500 text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-200'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {currentProducts.map((product) => (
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

        {/* Numbered Pagination */}
        <div className="flex justify-center items-center gap-2">
          {Array.from({ length: totalPages }).map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentPage(index + 1)}
              className={`w-8 h-8 rounded flex items-center justify-center text-sm font-medium transition-colors ${
                index + 1 === currentPage
                  ? 'bg-orange-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {index + 1}
            </button>
          ))}
          <button
            onClick={() => setCurrentPage(Math.min(currentPage + 1, totalPages))}
            disabled={currentPage === totalPages}
            className="w-8 h-8 rounded flex items-center justify-center text-sm font-medium bg-gray-100 text-gray-700 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Icon icon="hugeicons:arrow-right-01" className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProductsGrid;
