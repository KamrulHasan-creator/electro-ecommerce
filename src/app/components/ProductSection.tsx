"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

type Product = {
  _id: string;
  name: string;
  price: number;
  image: string;
  category: string;
};

export default function ProductSection() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    fetch("/api/products")
      .then(res => res.json())
      .then((data: Product[]) => {
        console.log("Products from API:", data); // 🔍 Debug
        setProducts(data);
      })
      .catch(err => console.error("Fetch error:", err));
  }, []);

  // Filter first 3 products for each category (case-insensitive)
  const gamingProducts = products.filter(p => p.category.toLowerCase() === "gaming").slice(0, 3);
  const othersProducts = products.filter(p => p.category.toLowerCase() === "others").slice(0, 3);
  const audioProducts = products.filter(p => p.category.toLowerCase() === "audio").slice(0, 3);

  return (
    <div className="bg-gray-100 py-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-6">

        {/* Gaming */}
        <ProductColumn title="Gaming Products" items={gamingProducts} />

        {/* Others */}
        <ProductColumn title="Others Products" items={othersProducts} />

        {/* Audio */}
        <ProductColumn title="Audio Products" items={audioProducts} />

        {/* Optional Right Banner */}
        <div>
          <div className="bg-white p-4 rounded shadow">
            <Image
              src="/images/headphone3.png"
              alt="Banner"
              width={400}
              height={500}
              className="rounded object-cover"
            />
          </div>
        </div>

      </div>
    </div>
  );
}

function ProductColumn({ title, items }: { title: string; items: Product[] }) {
  return (
    <div>
      <h3 className="text-lg font-semibold border-b pb-2 mb-4">{title}</h3>
      {items.map(item => (
        <ProductItem key={item._id} product={item} />
      ))}
    </div>
  );
}

function ProductItem({ product }: { product: Product }) {
  return (
    <div className="flex items-center gap-4 mb-4">
      <div className="w-16 h-16 relative flex-shrink-0">
        <Image
          src={product.image}
          alt={product.name}
          width={64}
          height={64}
          className="object-contain"
        />
      </div>
      <div>
        <h4 className="text-sm font-medium hover:text-blue-600 cursor-pointer">{product.name}</h4>
        <p className="text-sm font-semibold text-gray-700">${product.price}</p>
      </div>
    </div>
  );
}