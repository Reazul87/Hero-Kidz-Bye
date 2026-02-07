import Products from "@/components/home/Products";
import React from "react";

export const metadata = {
  title: "All Products",
  description:
    "Explore the exciting world of Hero Kidz programs and activities.",
};

const ProductPage = () => {
  return (
    <div>
      <Products></Products>
    </div>
  );
};

export default ProductPage;
