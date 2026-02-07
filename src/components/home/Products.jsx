import React from "react";
// import products from "@/data/toys.json";
import ProductCard from "../cards/Products/ProductCard";
import { getProducts } from "@/actions/server/products";


const products = await getProducts();
const Products = () => {
  return (
    <div>
      <h2 className="text-center font-bold text-4xl mb-10">
        Products{products.length}
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
        {products.map((product) => (
          <ProductCard key={product.title} product={product}></ProductCard>
        ))}
      </div>
    </div>
  );
};

export default Products;
