"use client";

import { useEffect, useState, useMemo } from "react";

type Product = {
  _id?: string;
  name: string;
  price: number;
  image: string;
  category: string;
  description?: string;
};

export default function AdminDashboard() {
  const [products, setProducts] = useState<Product[]>([]);
  const [activeTab, setActiveTab] = useState<
    "dashboard" | "products" | "add" | "reports"
  >("dashboard");

  const [newProduct, setNewProduct] = useState<Product>({
    name: "",
    price: 0,
    image: "",
    category: "",
    description: "",
  });

  // ================= FETCH =================
  const fetchProducts = async () => {
    const res = await fetch("/api/products");
    const data = await res.json();
    setProducts(data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // ================= ADD =================
  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();

    await fetch("/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newProduct),
    });

    setNewProduct({
      name: "",
      price: 0,
      image: "",
      category: "",
      description: "",
    });

    fetchProducts();
    setActiveTab("products");
  };

  // ================= DELETE =================
  const handleDelete = async (id: string) => {
    await fetch(`/api/products/${id}`, { method: "DELETE" });
    fetchProducts();
  };

  // ================= REPORT CALCULATION =================
  const reportData = useMemo(() => {
    const totalProducts = products.length;
    const totalValue = products.reduce((sum, p) => sum + p.price, 0);
    const avgPrice = totalProducts ? totalValue / totalProducts : 0;

    const sorted = [...products].sort((a, b) => b.price - a.price);
    const mostExpensive = sorted[0];
    const cheapest = sorted[sorted.length - 1];

    const categoryCount: Record<string, number> = {};
    products.forEach((p) => {
      categoryCount[p.category] =
        (categoryCount[p.category] || 0) + 1;
    });

    return {
      totalProducts,
      totalValue,
      avgPrice,
      mostExpensive,
      cheapest,
      categoryCount,
    };
  }, [products]);

  const displayedProducts =
    activeTab === "dashboard" ? products.slice(0, 6) : products;

  return (
    <div className="flex min-h-screen bg-gray-100 dark:bg-gray-900">
      {/* ===== SIDEBAR ===== */}
      <div className="w-64 bg-white dark:bg-gray-800 shadow-lg p-5">
        <h2 className="text-2xl font-bold mb-6 text-green-600">
          Admin Panel
        </h2>

        <ul className="space-y-3">
          <li onClick={() => setActiveTab("dashboard")} className="cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-700 px-3 py-2 rounded-lg">Dashboard</li>
          <li onClick={() => setActiveTab("products")} className="cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-700 px-3 py-2 rounded-lg">Products</li>
          <li onClick={() => setActiveTab("add")} className="cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-700 px-3 py-2 rounded-lg">Add Product</li>
          <li onClick={() => setActiveTab("reports")} className="cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-700 px-3 py-2 rounded-lg">Reports</li>
        </ul>
      </div>

      {/* ===== MAIN CONTENT ===== */}
      <div className="flex-1 p-8">

        {/* ===== REPORTS ===== */}
        {activeTab === "reports" && (
          <div>
            <h2 className="text-2xl font-bold mb-6">Reports Overview</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

              <div className="bg-white dark:bg-gray-800 p-5 rounded-xl shadow">
                <h3>Total Products</h3>
                <p className="text-2xl font-bold text-green-600">
                  {reportData.totalProducts}
                </p>
              </div>

              <div className="bg-white dark:bg-gray-800 p-5 rounded-xl shadow">
                <h3>Total Product Value</h3>
                <p className="text-2xl font-bold text-green-600">
                  ৳ {reportData.totalValue}
                </p>
              </div>

              <div className="bg-white dark:bg-gray-800 p-5 rounded-xl shadow">
                <h3>Average Price</h3>
                <p className="text-2xl font-bold text-green-600">
                  ৳ {reportData.avgPrice.toFixed(2)}
                </p>
              </div>

            </div>

            {/* Most / Cheapest */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">

              {reportData.mostExpensive && (
                <div className="bg-white dark:bg-gray-800 p-5 rounded-xl shadow">
                  <h3>Most Expensive</h3>
                  <p className="font-bold">{reportData.mostExpensive.name}</p>
                  <p>৳ {reportData.mostExpensive.price}</p>
                </div>
              )}

              {reportData.cheapest && (
                <div className="bg-white dark:bg-gray-800 p-5 rounded-xl shadow">
                  <h3>Cheapest Product</h3>
                  <p className="font-bold">{reportData.cheapest.name}</p>
                  <p>৳ {reportData.cheapest.price}</p>
                </div>
              )}

            </div>

            {/* Category Count */}
            <div className="mt-8">
              <h3 className="text-xl font-semibold mb-4">
                Category Wise Products
              </h3>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {Object.entries(reportData.categoryCount).map(
                  ([cat, count]) => (
                    <div
                      key={cat}
                      className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow"
                    >
                      <p className="font-semibold">{cat}</p>
                      <p className="text-green-600 font-bold">{count}</p>
                    </div>
                  )
                )}
              </div>
            </div>
          </div>
        )}

        {/* ===== DASHBOARD & PRODUCTS same as before ===== */}
        {(activeTab === "dashboard" || activeTab === "products") && (
          <>
            <h2 className="text-2xl font-bold mb-6">
              {activeTab === "dashboard"
                ? "Dashboard (First 6 Products)"
                : "All Products"}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {displayedProducts.map((product) => (
                <div key={product._id} className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow">
                  <img src={product.image} className="w-full h-40 object-cover rounded" />
                  <h3 className="mt-3 font-semibold">{product.name}</h3>
                  <p className="text-green-600 font-bold">৳ {product.price}</p>
                  <p className="text-sm text-gray-500">{product.category}</p>

                  <button
                    onClick={() => handleDelete(product._id!)}
                    className="mt-3 bg-red-500 text-white px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          </>
        )}

        {/* ===== ADD FORM with X Close ===== */}
        {activeTab === "add" && (
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md max-w-xl relative">
            {/* X Button */}
            <button
              onClick={() => setActiveTab("dashboard")}
              className="absolute top-3 right-3 text-gray-500 hover:text-red-500 font-bold text-lg"
            >
              ✕
            </button>

            <h2 className="text-xl font-semibold mb-4 text-green-600">
              Add Product
            </h2>

            <form onSubmit={handleAddProduct} className="space-y-4">
              <input type="text" placeholder="Product Name"
                value={newProduct.name}
                onChange={(e) =>
                  setNewProduct({ ...newProduct, name: e.target.value })
                }
                className="w-full border p-2 rounded" required />

              <input type="number" placeholder="Price"
                value={newProduct.price}
                onChange={(e) =>
                  setNewProduct({ ...newProduct, price: Number(e.target.value) })
                }
                className="w-full border p-2 rounded" required />

              <input type="text" placeholder="Image URL"
                value={newProduct.image}
                onChange={(e) =>
                  setNewProduct({ ...newProduct, image: e.target.value })
                }
                className="w-full border p-2 rounded" required />

              <input type="text" placeholder="Category"
                value={newProduct.category}
                onChange={(e) =>
                  setNewProduct({ ...newProduct, category: e.target.value })
                }
                className="w-full border p-2 rounded" required />

              <textarea placeholder="Description"
                value={newProduct.description}
                onChange={(e) =>
                  setNewProduct({ ...newProduct, description: e.target.value })
                }
                className="w-full border p-2 rounded" />

              <button className="bg-green-600 text-white px-4 py-2 rounded w-full">
                Add Product
              </button>
            </form>
          </div>
        )}

      </div>
    </div>
  );
}