import React from 'react';
import ProductList from './ProductList';

const Products = () => {
  return (
    <section id="products" className="products-section">
      <h2 className="section-title">Our Collection</h2>
      <ProductList />
    </section>
  );
};

export default Products;