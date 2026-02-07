import { fontBangla } from "@/app/layout";
import Image from "next/image";
import React from "react";

const Banner = () => {
  return (
    <div className="flex justify-between items-center">
      <div className="flex-1 space-y-4">
        <h2 className={`${fontBangla.className} text-4xl font-bold leading-11`}>
          প্রতিটি শিশু প্রাপ্য জীবনের সেরা শুরু। ভালোবাসা ও সঠিক দিকনির্দেশনাই
          গড়ে তোলে উজ্জ্বল ভবিষ্যৎ।
        </h2>
        <p>Buy Every Toy with up to 15% Discount</p>
        <button className="btn btn-primary btn-outline">
          Explore Products
        </button>
      </div>
      <div className="flex-1">
        <Image
          src={"/assets/hero.png"}
          width={500}
          height={400}
          alt="Hero Kidz Banner"
        ></Image>
      </div>
    </div>
  );
};

export default Banner;
