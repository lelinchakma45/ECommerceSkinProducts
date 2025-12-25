import ProductsGridClient from './ProductsGridClient';
import { allProducts, productCategories } from '@/lib/data';

const ProductsGrid = () => {

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-6">
        <ProductsGridClient products={allProducts} tabs={productCategories} />
      </div>
    </section>
  );
};

export default ProductsGrid;
