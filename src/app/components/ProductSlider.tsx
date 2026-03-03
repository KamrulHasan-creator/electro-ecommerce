"use client";
import { useEffect, useState } from "react";
import { Product } from "@/context/CartContext";

type Props = { products: Product[] };

export default function ProductSlider({ products }: Props) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null; // SSR safe

  return (
    <div className="flex overflow-x-auto gap-4 p-4">
      {products.map(p => (
        <div key={p._id} className="flex-shrink-0 w-40 bg-white shadow rounded-lg p-3">
          <img src={p.image} alt={p.name} className="w-full h-32 object-cover rounded" />
          <p className="font-semibold mt-2">{p.name}</p>
          <p className="text-gray-600">৳{p.price}</p>
        </div>
      ))}
    </div>
  );
}