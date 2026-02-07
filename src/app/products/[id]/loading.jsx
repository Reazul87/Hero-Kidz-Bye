import ProductDetailsSkeleton from "@/components/Skeleton/ProductDetailsSkeleton";
import React from "react";

const ProductDetailsLoading = () => {
  return (
    <div>
      {[...Array(1)].map((_, index) => (
        <ProductDetailsSkeleton key={index}></ProductDetailsSkeleton>
      ))}
    </div>
  );
};

export default ProductDetailsLoading;
