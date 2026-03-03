"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import PaymentComponent from "@/app/components/PaymentComponent";

type Product = {
  _id: string;
  name: string;
  price: number;
  image: string;
  category: string;
};

export default function DealProductCard() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>(["All"]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  // ✅ Cart Context
  const { addToCart, cart, totalPrice } = useCart(); // শুধু cart info ও addToCart লাগছে

  // Load products
  useEffect(() => {
    fetch("/api/products")
      .then((res) => res.json())
      .then((data: Product[]) => {
        setProducts(data);
        const uniqueCategories = Array.from(new Set(data.map((p) => p.category)));
        setCategories(["All", ...uniqueCategories]);
      })
      .catch((err) => console.error("Fetch error:", err));
  }, []);

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  const leftProducts = filteredProducts.slice(0, 4);
  const mainProduct = filteredProducts[4];
  const rightProducts = filteredProducts.slice(5, 9);

  return (
    <div className="bg-gray-100 min-h-screen py-10 relative">
      <div className="container mx-auto">
        {/* Category Menu */}
        <div className="flex justify-center gap-3 mb-10 text-sm font-medium flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 rounded-md transition ${
                selectedCategory === cat
                  ? "bg-yellow-500 text-white"
                  : "hover:bg-yellow-300"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left */}
          <div className="grid gap-6">
            {leftProducts.map((p) => (
              <ProductCard
                key={p._id}
                product={p}
                addToCart={() =>
                  addToCart({
                    id: p._id,
                    name: p.name,
                    price: p.price,
                    image: p.image,
                  })
                }
              />
            ))}
          </div>

          {/* Main Product */}
          <div className="bg-white p-6 rounded-lg shadow flex flex-col items-center justify-center text-center">
            {mainProduct && (
              <>
                <div className="flex items-center justify-center h-72 w-full mb-6">
                  <Image
                    src={mainProduct.image}
                    alt={mainProduct.name}
                    width={300}
                    height={300}
                    className="object-contain"
                  />
                </div>
                <h2 className="text-xl font-semibold">{mainProduct.name}</h2>
                <p className="text-lg font-bold mt-2">${mainProduct.price}</p>
                <button
                  onClick={() =>
                    addToCart({
                      id: mainProduct._id,
                      name: mainProduct.name,
                      price: mainProduct.price,
                      image: mainProduct.image,
                    })
                  }
                  className="mt-4 bg-yellow-400 hover:bg-yellow-500 px-8 py-2 rounded"
                >
                  Add to Cart
                </button>
              </>
            )}
          </div>

          {/* Right */}
          <div className="grid gap-6">
            {rightProducts.map((p) => (
              <ProductCard
                key={p._id}
                product={p}
                addToCart={() =>
                  addToCart({
                    id: p._id,
                    name: p.name,
                    price: p.price,
                    image: p.image,
                  })
                }
              />
            ))}
          </div>
        </div>
      </div>

      {/* Payment Overlay */}
      {checkoutOpen && (
        <PaymentComponent
          cartItems={cart}
          total={totalPrice}
          onClose={() => setCheckoutOpen(false)}
        />
      )}
    </div>
  );
}

/* Product Card */
function ProductCard({
  product,
  addToCart,
}: {
  product: Product;
  addToCart: () => void;
}) {
  return (
    <div className="bg-white border rounded-lg p-4 hover:shadow-md transition flex flex-col items-center">
      <div className="w-full h-24 mb-3 relative">
        <Image src={product.image} alt={product.name} fill className="object-contain" />
      </div>
      <h4 className="text-xs font-medium">{product.name}</h4>
      <div className="flex justify-between items-center mt-2 w-full">
        <span className="text-sm font-semibold">${product.price}</span>
        <button
          onClick={addToCart} // ✅ drawer open হবেনা, শুধু cart-এ যোগ হবে
          className="bg-yellow-400 w-7 h-7 rounded-full text-sm flex items-center justify-center"
        >
          +
        </button>
      </div>
    </div>
  );
}