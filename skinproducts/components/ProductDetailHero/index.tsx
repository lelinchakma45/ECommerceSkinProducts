'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useCart } from '@/context/CartContext';

const ProductDetailHero = () => {
  const [selectedImage, setSelectedImage] = useState(0);
  const [activeTab, setActiveTab] = useState('description');
  const [quantity, setQuantity] = useState(1);
  const { openCart } = useCart();

  const productImages = [
    { id: 0, url: '/products/afad24938f31f68f020d942a62f62b1a49a8f035.png', alt: 'Product view 1' },
    { id: 1, url: '/products/bcb9bfc0925c05eec252a7be2f363f4fb585d506.png', alt: 'Product view 2' },
    { id: 2, url: '/products/bcf33adbbae0769aa26ebcdb121718032f376ceb.png', alt: 'Product view 3' },
    { id: 3, url: '/products/e3576d18dc2515ba3dc4069b0b0ba3b36f55b022.png', alt: 'Product view 4' },
    { id: 4, url: '/products/2c806abb8f6a7a995e55e3e8c19e7e8e97f2cfb2.png', alt: 'Product view 5' },
  ];

  const tabs = [
    { id: 'description', label: 'Description' },
    { id: 'reviews', label: 'Reviews' },
    { id: 'qa', label: 'Q&A' },
    { id: 'faq', label: 'FAQ' },
  ];

  const handleAddToCart = () => {
    openCart();
  };

  return (
    <section className="py-12 bg-gradient-to-b from-[#f9f8f5] to-transparent">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Left - Product Images */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="relative h-[400px] bg-gray-50 rounded-2xl shadow-md overflow-hidden flex items-center justify-center" data-aos="fade-up">
              <Image
                src={productImages[selectedImage].url}
                alt={productImages[selectedImage].alt}
                fill
                className="object-contain p-8"
              />
            </div>

            {/* Thumbnail Images - 2x2 Grid */}
            <div className="grid grid-cols-2 gap-4" data-aos="fade-up" data-aos-delay="100">
              {productImages.slice(0, 4).map((image, index) => (
                <button
                  key={image.id}
                  onClick={() => setSelectedImage(index)}
                  className={`relative h-64 bg-gray-50 rounded-2xl shadow-md overflow-hidden flex items-center justify-center border transition-all ${
                    selectedImage === index
                      ? 'border-orange-500'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <Image
                    src={image.url}
                    alt={image.alt}
                    fill
                    className="object-contain p-4"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Right - Product Info */}
          <div className="space-y-4" data-aos="fade-up" data-aos-delay="100">
            {/* Rating */}
            <div className="flex items-center gap-2">
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-4 h-4 text-orange-400"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="text-sm text-gray-600">50 Reviews</span>
            </div>

            {/* Product Name */}
            <h1 className="text-2xl font-semibold text-gray-900">
              Zayn & Myza Body Lotion 500ml
            </h1>

            {/* Description */}
            <p className="text-sm text-gray-600 leading-relaxed">
              Lorem ipsum dolor sit amet consectetur. Proin sit et enim ipsum proin malesuada cursus vel aliquet. Lobortis turpis tellus amet laoreet eu magna lectus bibendum.
            </p>

            {/* Price */}
            <div className="flex items-center gap-3">
              <span className="text-xl font-bold text-gray-900">BDT 230</span>
              <span className="text-sm text-gray-400 line-through">BDT 250</span>
            </div>

            {/* Quantity Selector and Stock */}
            <div className="flex items-center gap-4">
              <div className="flex items-center border border-gray-300 rounded-md">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-1 text-gray-600 hover:bg-gray-100 transition-colors text-lg"
                >
                  -
                </button>
                <span className="px-4 py-1 border-x border-gray-300 text-sm">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-1 text-gray-600 hover:bg-gray-100 transition-colors text-lg"
                >
                  +
                </button>
              </div>
              <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded">Out of stock</span>
            </div>

            {/* Add to Cart Button */}
            <button
              onClick={handleAddToCart}
              className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-md font-semibold transition-colors"
            >
              Add To Cart
            </button>

            {/* Tabs */}
            <div className="pt-6">
              <div className="border-b border-gray-200">
                <div className="flex gap-8">
                  {tabs.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`pb-4 text-sm font-medium transition-colors relative ${
                        activeTab === tab.id
                          ? 'text-orange-500'
                          : 'text-gray-600 hover:text-orange-500'
                      }`}
                    >
                      {tab.label}
                      {activeTab === tab.id && (
                        <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-orange-500"></span>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Tab Content */}
              <div className="pt-6 space-y-4 text-gray-600 text-sm">
                {activeTab === 'description' && (
                  <div className="space-y-4">
                    <p className="leading-relaxed">
                      Lorem ipsum dolor sit amet consectetur. Faucibus ornare suspendisse
                      feugiat praesent tellus consequat. Eu quis in quis ac consectetur in.
                      Non sem urna mauris et sed tristique amet. Euismod ullamcorper tincidunt
                      velit fames.
                    </p>
                    <ul className="space-y-2 list-disc list-inside">
                      <li>Arcu purus facilisi donec ullamcorper tristique</li>
                      <li>Augue aenean feugiat</li>
                      <li>Vitae tellus pellentesque ultrices</li>
                      <li>Justo sit malesuada hendrerit in proin</li>
                    </ul>
                    <p className="leading-relaxed">
                      Lorem ipsum dolor sit amet consectetur. Faucibus ornare suspendisse
                      feugiat praesent tellus consequat. Eu quis in quis ac consectetur in.
                    </p>
                    <ul className="space-y-2 list-disc list-inside">
                      <li>Et arcu velit morbi purus hendrerit</li>
                      <li>Condimentum lectus auctor eu eget faucibus</li>
                      <li>Lorem mauris a auctor nunc urna id</li>
                      <li>Cursus pellentesque tortor ornare</li>
                      <li>Mauris vitae elit velit sapien masuada</li>
                      <li>A libero sed Malesuda Suspendise</li>
                      <li>Vitae arcu velit id ultrices habitasse</li>
                      <li>Enim volutpat dolor proin tortor varius</li>
                      <li>Morbi Malesuda</li>
                    </ul>
                  </div>
                )}
                {activeTab === 'reviews' && (
                  <p>Customer reviews will be displayed here.</p>
                )}
                {activeTab === 'qa' && (
                  <p>Questions and answers will be displayed here.</p>
                )}
                {activeTab === 'faq' && (
                  <p>Frequently asked questions will be displayed here.</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductDetailHero;
