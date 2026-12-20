import React from "react";
import ProductCard from "./ProductCard";
import { products } from "../lib/products";

const ProductList = () => {
  return (
    <div className="products-grid">
      {products.map((product) => (
        <ProductCard
          key={product.slug}
          slug={product.slug}
          title={product.title}
          image={product.image}
          price={product.price}
          description={product.description}
        />
      ))}
    </div>
  );
};

export default ProductList;