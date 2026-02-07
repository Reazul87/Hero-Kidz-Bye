import Image from "next/image";
import Link from "next/link";
import { FaStar, FaShoppingCart, FaEye } from "react-icons/fa";

export default function ProductCard({ product }) {
  const { _id, title, image, price, discount, ratings, sold } = product;

  const finalPrice = discount
    ? Math.round(price - (price * discount) / 100)
    : price;

  return (
    <div className="card bg-base-100 shadow-md hover:shadow-xl transition">
      {/* Image */}
      <figure className="relative h-48">
        <Image
          src={image}
          alt={title}
          height={400}
          width={600}
          className="object-cover"
        />

        {discount > 0 && (
          <span className="badge badge-error text-white absolute top-2 left-2">
            -{discount}%
          </span>
        )}
      </figure>

      {/* Body */}
      <div className="card-body p-4">
        {/* Title */}
        <h2 className="card-title text-sm line-clamp-2">{title}</h2>

        {/* Rating & Sold */}
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-1 text-warning">
            <FaStar />
            <span className="text-base-content">{ratings}</span>
          </div>
          <span className="text-xs text-gray-500">Sold {sold}</span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-2">
          <span className="text-lg font-bold text-primary">৳{finalPrice}</span>
          {discount > 0 && (
            <span className="text-sm line-through text-gray-400">৳{price}</span>
          )}
        </div>

        {/* Actions */}
        <div className="card-actions mt-2 flex gap-2">
          <button className="btn btn-sm btn-primary flex-1">
            <FaShoppingCart />
            Add
          </button>
          <Link href={`products/${_id}`} className="btn btn-sm btn-outline flex-1">
            <FaEye />
            View
          </Link>
        </div>
      </div>
    </div>
  );
}
