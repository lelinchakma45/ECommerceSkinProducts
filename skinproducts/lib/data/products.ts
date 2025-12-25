export interface Product {
  id: number;
  name: string;
  price: string;
  image: string;
}

export interface ProductWithCategory extends Product {
  category: string;
}

export const featuredProducts: Product[] = [
  { id: 1, name: 'Night cosmetic gel', price: 'BDT 250', image: '/products/0d158cdebfb9dd7fda8d93e12a3b94a636feeb7f.png' },
  { id: 2, name: 'Night cosmetic gel', price: 'BDT 250', image: '/products/16e4e7ae0266dc471520e48cf3341ce86dd1f5b8.png' },
  { id: 3, name: 'Night cosmetic gel', price: 'BDT 250', image: '/products/289a540ae55b44b51ef20f9695e5f2cc5dc6f8eb.png' },
  { id: 4, name: 'Night cosmetic gel', price: 'BDT 250', image: '/products/2c806abb8f6a7a995e55e3e8c19e7e8e97f2cfb2.png' },
  { id: 5, name: 'Night cosmetic gel', price: 'BDT 250', image: '/products/31b7c0b0e2dc1022d6b7299d943393b602942544.png' },
  { id: 6, name: 'Night cosmetic gel', price: 'BDT 250', image: '/products/41b0221a5aad63a3ea7dd50e3c5fca7b887cea44.png' },
  { id: 7, name: 'Night cosmetic gel', price: 'BDT 250', image: '/products/9d07983828fd2749dec9728acd666a9f233ae1a5.png' },
  { id: 8, name: 'Night cosmetic gel', price: 'BDT 250', image: '/products/a45724539230cb945dbe41bcfeaaa91986352ad8.png' },
];

export const upcomingProducts: Product[] = [
  { id: 1, name: 'Night cosmetic gel', price: 'BDT 250', image: '/products/afad24938f31f68f020d942a62f62b1a49a8f035.png' },
  { id: 2, name: 'Night cosmetic gel', price: 'BDT 250', image: '/products/bcb9bfc0925c05eec252a7be2f363f4fb585d506.png' },
  { id: 3, name: 'Night cosmetic gel', price: 'BDT 250', image: '/products/bcf33adbbae0769aa26ebcdb121718032f376ceb.png' },
  { id: 4, name: 'Night cosmetic gel', price: 'BDT 250', image: '/products/e3576d18dc2515ba3dc4069b0b0ba3b36f55b022.png' },
  { id: 5, name: 'Night cosmetic gel', price: 'BDT 250', image: '/products/2c806abb8f6a7a995e55e3e8c19e7e8e97f2cfb2.png' },
];

export const relatedProducts: Product[] = [
  { id: 1, name: 'Night cosmetic gel', price: 'BDT 250', image: '/products/0d158cdebfb9dd7fda8d93e12a3b94a636feeb7f.png' },
  { id: 2, name: 'Night cosmetic gel', price: 'BDT 250', image: '/products/16e4e7ae0266dc471520e48cf3341ce86dd1f5b8.png' },
  { id: 3, name: 'Night cosmetic gel', price: 'BDT 250', image: '/products/289a540ae55b44b51ef20f9695e5f2cc5dc6f8eb.png' },
  { id: 4, name: 'Night cosmetic gel', price: 'BDT 250', image: '/products/2c806abb8f6a7a995e55e3e8c19e7e8e97f2cfb2.png' },
];

// Product images for grid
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

// Product categories
export const productCategories = ['All', 'Lotion', 'Shampoo', 'Oil'];

// All products for products grid page
export const allProducts: ProductWithCategory[] = Array.from({ length: 24 }, (_, i) => ({
  id: i + 1,
  name: 'Night cosmetic gel',
  price: 'BDT 250',
  image: productImages[i % productImages.length],
  category: productCategories[i % 4],
}));
