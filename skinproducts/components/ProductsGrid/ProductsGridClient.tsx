'use client';

import { useState } from 'react';
import ProductCard from './ProductCard';
import ProductFilters from './ProductFilters';
import Pagination from './Pagination';
import { ProductWithCategory } from '@/lib/data';

interface ProductsGridClientProps {
  products: ProductWithCategory[];
  tabs: string[];
}

export default function ProductsGridClient({ products, tabs }: ProductsGridClientProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const [activeTab, setActiveTab] = useState('All');

  const filteredProducts = activeTab === 'All'
    ? products
    : products.filter(p => p.category === activeTab);

  const productsPerPage = 12;
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  const startIndex = (currentPage - 1) * productsPerPage;
  const currentProducts = filteredProducts.slice(startIndex, startIndex + productsPerPage);

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    setCurrentPage(1);
  };

  return (
    <>
      {/* Section Header */}
      <div className="text-center mb-8" data-aos="fade-up">
        {/* Tabs */}
        <ProductFilters
          tabs={tabs}
          activeTab={activeTab}
          onTabChange={handleTabChange}
        />
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {currentProducts.map((product, index) => (
          <div key={product.id} data-aos="fade-up" data-aos-delay={index * 50}>
            <ProductCard product={product} />
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div data-aos="fade-up" data-aos-delay="100">
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      </div>
    </>
  );
}
