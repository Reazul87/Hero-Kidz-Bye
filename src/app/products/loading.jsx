import ProductCardSkeleton from "@/components/Skeleton/ProductCardSkeleton";
import React from "react";

const ProductsLoading = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
      {Array(9)
        .fill(null)
        .map((_, index) => (
          <ProductCardSkeleton key={index}></ProductCardSkeleton>
        ))}
    </div>
  );
};

export default ProductsLoading;
