"use client";
import { useSession } from "next-auth/react";
import { usePathname, useRouter } from "next/navigation";
import React from "react";
import { FaShoppingCart } from "react-icons/fa";

const CartButton = ({ product }) => {
  //   console.log(product);
  const { data } = useSession();
  const path = usePathname();
  const router = useRouter();
  const isLogin = data.user;
  const handleAddToCart = () => {
    if (isLogin) {
      alert(product._id);
    } else {
      router.push(`/login?callbackUrl=${path}`);
    }
  };
  return (
    <div>
      <button onClick={handleAddToCart} className="btn btn-primary flex-1">
        <FaShoppingCart />
        Add to Cart
      </button>
    </div>
  );
};

export default CartButton;
