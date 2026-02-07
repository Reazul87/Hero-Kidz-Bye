import { getSingleProduct } from "@/actions/server/products";
import CartButton from "@/components/buttons/CartButton";
import Image from "next/image";
import { FaStar, FaMinus, FaPlus } from "react-icons/fa";

export default async function ProductDetails({ params }) {
  const { id } = await params;
  const product = await getSingleProduct(id);
  const {
    title,
    bangla,
    image,
    price,
    discount,
    ratings,
    sold,
    description,
    info,
  } = product;

  const finalPrice = discount
    ? Math.round(price - (price * discount) / 100)
    : price;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {/* Image Section */}
      <div className="bg-base-100 rounded-lg shadow p-4">
        <div className="relative h-80 md:h-96">
          <Image src={image} alt={title} fill className="object-contain" />
        </div>
      </div>

      {/* Content Section */}
      <div className="space-y-4">
        {/* Title */}
        <div>
          <h1 className="text-2xl font-bold">{title}</h1>
          {bangla && <p className="text-sm text-gray-500 mt-1">{bangla}</p>}
        </div>

        {/* Rating & Sold */}
        <div className="flex items-center gap-4 text-sm">
          <div className="flex items-center gap-1 text-warning">
            <FaStar />
            <span className="text-base-content">{ratings}</span>
          </div>
          <span className="text-gray-500">Sold {sold}</span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-3">
          <span className="text-3xl font-bold text-primary">৳{finalPrice}</span>
          {discount > 0 && (
            <>
              <span className="line-through text-gray-400">৳{price}</span>
              <span className="badge badge-error text-white">-{discount}%</span>
            </>
          )}
        </div>

        {/* Quantity */}
        <div className="flex items-center gap-3">
          <span className="font-medium">Quantity:</span>
          <div className="join">
            <button className="btn btn-sm join-item">
              <FaMinus />
            </button>
            <button className="btn btn-sm join-item pointer-events-none">
              1
            </button>
            <button className="btn btn-sm join-item">
              <FaPlus />
            </button>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <CartButton product={product}></CartButton>
          <button className="btn btn-outline flex-1">Buy Now</button>
        </div>
      </div>

      {/* Description */}
      <div className="md:col-span-2 mt-6">
        <h2 className="text-lg font-semibold mb-2">Description</h2>
        <p className="text-sm leading-relaxed whitespace-pre-line">
          {description}
        </p>
      </div>

      {/* Info List */}
      {info?.length > 0 && (
        <div className="md:col-span-2 mt-4">
          <h2 className="text-lg font-semibold mb-2">Key Features</h2>
          <ul className="list-disc pl-5 space-y-1 text-sm">
            {info.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
