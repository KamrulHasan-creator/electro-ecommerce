"use client";

import { useState, ChangeEvent, useEffect } from "react";
import { saveAs } from "file-saver"; 
import { Chart } from "react-chartjs-2";
import { CategoryScale, Chart as ChartJS, LinearScale, BarElement, Title, Tooltip, Legend } from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

type ProductType = {
  _id?: string;
  name: { type: String, required: true },            // Required
  price: string;            // Required
  description: string;      // Optional হলে string | null
  category: string;         // Required (schema অনুযায়ী)
  image?: File | null;      // যদি ফাইল আপলোড হয়
  imageUrl?: string | null; // যদি URL হয়
};

type OrderType = {
  _id?: string;
  product: ProductType | null;
  user: string;
  quantity: number;
  paymentStatus: "Paid" | "Pending";
  date: string;
};

export default function AdminDashboardBox() {
  const [form, setForm] = useState({
  name: "",
  price: "",
  description: "",
  category: "",
  image: null as File | null,
  imageUrl: "",
});

  const [products, setProducts] = useState<ProductType[]>([]);
  const [orders, setOrders] = useState<OrderType[]>([]);
  const [searchOrder, setSearchOrder] = useState("");
  const [filterStatus, setFilterStatus] = useState<"All" | "Paid" | "Pending">("All");
  const [darkMode, setDarkMode] = useState(false);
  const [toast, setToast] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [showAddProduct, setShowAddProduct] = useState(false);

  // Toast
  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2000);
  };

  // Image change
  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setForm({ ...form, image: e.target.files[0] });
    }
  };

  // Load Products & Orders
  useEffect(() => {
    fetch('/api/products')
      .then(res => res.json())
      .then(data => setProducts(data));

    fetch('/api/orders')
      .then(res => res.json())
      .then(data => setOrders(data));
  }, []);

  // Save Product
  const saveData = async () => {
    if (!form.name || !form.price) {
      showToast("Name, Price are required!");
      return;
    }

    const imageUrl = form.image ? URL.createObjectURL(form.image) : null;

    const res = await fetch('/api/products', {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ 
        name: form.name,  
        price: form.price, 
        description: form.description, 
        imageUrl 
      })
    });
    const newProduct = await res.json();
    setProducts(prev => [...prev, newProduct]);
    setForm({ name: "", price: "", description: "", image: null });
    showToast("Product Added Successfully!");
  };

  // Add Order
  const addOrder = async (product: ProductType) => {
    const res = await fetch('/api/orders', {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        product,
        user: "Kamrul Hasan",
        quantity: 1,
        paymentStatus: "Pending",
        date: new Date().toLocaleString()
      })
    });
    const newOrder = await res.json();
    setOrders(prev => [newOrder, ...prev]);
    showToast("New Order Added!");
  };

  // Approve Order
  const approveOrder = async (orderId: string) => {
    await fetch('/api/orders', {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: orderId, paymentStatus: "Paid" })
    });

    setOrders(prev => prev.map(o => o._id === orderId ? { ...o, paymentStatus: "Paid" } : o));
    showToast("Order Approved!");
  };

  // Cancel Order
  const cancelOrder = async (orderId: string) => {
    await fetch('/api/orders', {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: orderId })
    });

    setOrders(prev => prev.filter(o => o._id !== orderId));
    showToast("Order Cancelled!");
  };

  // Export CSV
  const exportOrdersCSV = () => {
    const csvContent =
      ["Order ID,Product Name,User,Quantity,Price,Status,Date"]
        .concat(
          orders.map(
            (o) =>
              `${o._id},${o.product?.name ?? "Unknown"},${o.user},${o.quantity},${Number(o.product?.price ?? 0) * o.quantity},${o.paymentStatus},${o.date}`
          )
        )
        .join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    saveAs(blob, "orders.csv");
  };

  // Calculations
  const totalOrders = orders.length;
  const totalRevenue = orders
    .filter(o => o.paymentStatus === "Paid" && o.product)
    .reduce((sum, o) => sum + Number(o.product!.price) * o.quantity, 0);

  const pendingOrders = orders.filter(o => o.paymentStatus === "Pending").length;

  const filteredOrders = orders
    .filter(o => o.product) // skip if product is null
    .filter(o => {
      const matchSearch = o.product!.name.toLowerCase().includes(searchOrder.toLowerCase());
      const matchFilter = filterStatus === "All" || o.paymentStatus === filterStatus;
      return matchSearch && matchFilter;
    });

  const chartData = {
    labels: ["Paid Orders", "Pending Orders"],
    datasets: [
      {
        label: "Orders",
        data: [totalOrders - pendingOrders, pendingOrders],
        backgroundColor: ["#16a34a", "#f97316"],
      },
    ],
  };

  return (
    <div className={`${darkMode ? "dark" : ""} min-h-screen flex flex-col md:flex-row`}>
      {/* Sidebar */}
      {sidebarOpen && (
        <div className="w-full md:w-64 bg-white dark:bg-gray-900 p-6 shadow-lg flex-shrink-0 flex flex-col justify-between transition-all">
          <div>
            <h2 className="text-xl font-bold mb-6 text-gray-900 dark:text-gray-100">Dashboard Menu</h2>
            <ul className="flex flex-col gap-4 text-gray-700 dark:text-gray-300">
              <li className="hover:bg-gray-200 dark:hover:bg-gray-700 px-3 py-2 rounded-lg cursor-pointer">Dashboard</li>
              <li 
                className="hover:bg-gray-200 dark:hover:bg-gray-700 px-3 py-2 rounded-lg cursor-pointer"
                onClick={() => setShowAddProduct(true)}
              >
                Add Product
              </li>
              <li className="hover:bg-gray-200 dark:hover:bg-gray-700 px-3 py-2 rounded-lg cursor-pointer">Products</li>
              <li className="hover:bg-gray-200 dark:hover:bg-gray-700 px-3 py-2 rounded-lg cursor-pointer">Orders</li>
              <li className="hover:bg-gray-200 dark:hover:bg-gray-700 px-3 py-2 rounded-lg cursor-pointer">Reports</li>
              <li 
                className="hover:bg-gray-200 dark:hover:bg-gray-700 px-3 py-2 rounded-lg cursor-pointer"
                onClick={() => setDarkMode(!darkMode)}
              >
                {darkMode ? "Light Mode" : "Dark Mode"}
              </li>
            </ul>
          </div>
          <div className="mt-6 text-center text-gray-400 dark:text-gray-500 text-sm truncate">@kamrul creat it</div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 p-4 md:p-8 bg-gradient-to-br from-purple-100 via-green-50 to-green-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-all">
        {/* Sidebar Toggle */}
        <button
          className="mb-4 bg-gray-300 dark:bg-gray-700 px-3 py-2 rounded-xl hover:bg-gray-400 dark:hover:bg-gray-600 transition"
          onClick={() => setSidebarOpen(!sidebarOpen)}
        >
          {sidebarOpen ? "Hide Menu" : "Show Menu"}
        </button>

        {/* Toast */}
        {toast && (
          <div className="fixed top-5 right-5 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg z-50 animate-bounce">
            {toast}
          </div>
        )}

        {/* Summary Cards */}
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-8">
          {[{
            title: "Total Orders",
            value: totalOrders,
            color: "text-gray-900 dark:text-gray-100",
          }, {
            title: "Total Revenue",
            value: `৳ ${totalRevenue}`,
            color: "text-green-600 dark:text-green-400",
          }, {
            title: "Pending Orders",
            value: pendingOrders,
            color: "text-orange-500 dark:text-orange-400",
          }].map((card, i) => (
            <div key={i} className="bg-white dark:bg-gray-800 p-6 rounded-2xl flex flex-col items-center shadow-lg hover:scale-105 transform transition-all">
              <h3 className="text-gray-500 dark:text-gray-400 font-semibold mb-2">{card.title}</h3>
              <p className={`text-2xl font-bold ${card.color}`}>{card.value}</p>
            </div>
          ))}
        </div>

   {/* Add Product Form */}
{showAddProduct && (
  <div className="max-w-3xl mx-auto bg-white dark:bg-gray-800 p-6 md:p-8 rounded-2xl shadow-xl mb-8 relative transition">
    <button
      onClick={() => setShowAddProduct(false)}
      className="absolute top-4 right-4 text-gray-500 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white font-bold text-xl"
    >
      ✕
    </button>
    <h2 className="text-xl md:text-2xl font-bold mb-6 text-gray-900 dark:text-gray-100">
      Add New Product
    </h2>

    {/* Name */}
    <input
      className="w-full border border-gray-300 dark:border-gray-600 p-3 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-green-400 dark:bg-gray-700 dark:text-gray-100"
      placeholder="Product Name"
      value={form.name}
      onChange={e => setForm({ ...form, name: e.target.value })}
    />

    {/* Price */}
    <input
      className="w-full border border-gray-300 dark:border-gray-600 p-3 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-green-400 dark:bg-gray-700 dark:text-gray-100"
      placeholder="Price"
      type="number"
      value={form.price}
      onChange={e => setForm({ ...form, price: e.target.value })}
    />

    {/* Description */}
    <textarea
      className="w-full border border-gray-300 dark:border-gray-600 p-3 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-green-400 dark:bg-gray-700 dark:text-gray-100"
      placeholder="Description"
      value={form.description}
      onChange={e => setForm({ ...form, description: e.target.value })}
    />

    {/* Category */}
    <select
      className="w-full border border-gray-300 dark:border-gray-600 p-3 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-green-400 dark:bg-gray-700 dark:text-gray-100"
      value={form.category || ""}
      onChange={e => setForm({ ...form, category: e.target.value })}
    >
      <option value="">Select Category</option>
      <option value="laptop">Laptop</option>
      <option value="mobile">Mobile</option>
      <option value="audio">Audio & Video</option>
      <option value="gaming">Gaming</option>
      <option value="watch">Watches</option>
      <option value="others">Others</option>
    </select>

    {/* Image Upload */}
    <input
      type="file"
      accept="image/*"
      onChange={e => setForm({ ...form, image: e.target.files?.[0], imageUrl: "" })}
      className="mb-4"
    />

    {/* Or Image URL */}
    <input
      type="text"
      placeholder="Or paste image URL here"
      value={form.imageUrl || ""}
      onChange={e => setForm({ ...form, imageUrl: e.target.value, image: null })}
      className="w-full border border-gray-300 dark:border-gray-600 p-3 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-green-400 dark:bg-gray-700 dark:text-gray-100"
    />

    {/* Show Preview */}
    {(form.image || form.imageUrl) && (
      <div className="mb-4 w-full h-48 relative">
        <img
          src={form.image ? URL.createObjectURL(form.image) : form.imageUrl!}
          className="w-full h-full object-cover rounded-xl"
        />
      </div>
    )}

    {/* Save Button */}
    <button
      onClick={async () => {
        if (!form.name || !form.price || !form.category || (!form.image && !form.imageUrl)) {
          alert("Name, Price, Category এবং Image/URL অবশ্যই দিতে হবে!");
          return;
        }

        try {
          const res = await fetch("/api/products", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              name: form.name,
              price: Number(form.price),
              description: form.description,
              category: form.category.toLowerCase(),
              image: form.imageUrl || null, // server expects URL
            }),
          });

          if (!res.ok) {
            const errorText = await res.text();
            console.log("Server error:", errorText);
            alert("Server Error!");
            return;
          }

          const result = await res.json();
          console.log(result);
          alert("Product added successfully!");

          // Reset form
          setForm({
            name: "",
            price: "",
            description: "",
            category: "",
            image: null,
            imageUrl: "",
          });
          setShowAddProduct(false);
        } catch (err) {
          console.error(err);
          alert("Error adding product!");
        }
      }}
      className="w-full bg-gradient-to-r from-green-400 to-green-600 hover:from-green-500 hover:to-green-700 text-white py-3 rounded-xl shadow-md transition"
    >
      Save Product
    </button>
  </div>
)}



        {/* Products List */}
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <h2 className="text-xl md:text-2xl font-bold mb-4 text-gray-900 dark:text-gray-100">Products</h2>
            {products.length === 0 ? (
              <p className="text-gray-400 dark:text-gray-500">No products added yet.</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {products.map(product => (
                  <div key={product._id} className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden transform hover:scale-105 transition flex flex-col">
                    {product.imageUrl && <img src={product.imageUrl} alt={product.name} className="w-full h-40 object-cover" />}
                    <div className="p-4 flex-grow">
                      <h3 className="text-gray-900 dark:text-gray-100 font-bold">{product.name}</h3>
                      <p className="text-green-600 dark:text-green-400 font-semibold mb-1">৳ {product.price}</p>
                      <p className="text-gray-500 dark:text-gray-400 italic mb-2">{product.shortTitle}</p>
                      <p className="text-gray-700 dark:text-gray-300 text-sm">{product.description}</p>
                    </div>
                    <button
                      onClick={() => addOrder(product)}
                      className="m-4 bg-gradient-to-r from-blue-400 to-blue-600 hover:from-blue-500 hover:to-blue-700 text-white py-2 rounded-xl transition"
                    >
                      Add Order
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Orders & Chart */}
        <div className="max-w-7xl mx-auto mt-10">
          <div className="flex flex-col md:flex-row md:justify-between items-center mb-4 gap-2">
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-gray-100">User Orders</h2>
            <div className="flex gap-2 flex-wrap w-full md:w-auto">
              <input
                placeholder="Search Order..."
                value={searchOrder}
                onChange={e => setSearchOrder(e.target.value)}
                className="border border-gray-300 dark:border-gray-600 p-2 rounded-xl dark:bg-gray-700 dark:text-gray-100 flex-1"
              />
              <select
                value={filterStatus}
                onChange={e => setFilterStatus(e.target.value as "All" | "Paid" | "Pending")}
                className="border border-gray-300 dark:border-gray-600 p-2 rounded-xl dark:bg-gray-700 dark:text-gray-100"
              >
                <option value="All">All</option>
                <option value="Paid">Paid</option>
                <option value="Pending">Pending</option>
              </select>
              <button
                onClick={exportOrdersCSV}
                className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded-xl transition"
              >
                Export CSV
              </button>
            </div>
          </div>

          {filteredOrders.length === 0 ? (
            <p className="text-gray-400 dark:text-gray-500">No orders found.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredOrders.map(o => (
                <div key={o._id} className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden p-4 transform hover:scale-105 transition flex flex-col">
                  {o.product?.imageUrl && <img src={o.product.imageUrl} alt={o.product.name} className="w-full h-40 object-cover rounded-xl mb-3" />}
                  <h3 className="text-gray-900 dark:text-gray-100 font-bold">{o.product?.name ?? "Unknown Product"}</h3>
                  <p className="text-gray-500 dark:text-gray-400 text-sm mb-1">User: {o.user}</p>
                  <p className="text-gray-600 dark:text-gray-300 mb-1">Quantity: {o.quantity}</p>
                  <p className="text-green-600 dark:text-green-400 font-semibold mb-1">Price: ৳ {Number(o.product?.price ?? 0) * o.quantity}</p>
                  <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${o.paymentStatus === "Paid" ? "bg-green-100 dark:bg-green-700 text-green-700 dark:text-green-200" : "bg-orange-100 dark:bg-orange-700 text-orange-700 dark:text-orange-200"}`}>
                    {o.paymentStatus}
                  </span>
                  <p className="text-gray-400 dark:text-gray-500 text-xs mt-1">{o.date}</p>
                  <div className="flex gap-2 mt-3">
                    {o.paymentStatus === "Pending" && (
                      <button
                        onClick={() => approveOrder(o._id!)}
                        className="flex-1 bg-gradient-to-r from-green-400 to-green-600 hover:from-green-500 hover:to-green-700 text-white py-2 rounded-xl transition"
                      >
                        Approve
                      </button>
                    )}
                    <button
                      onClick={() => cancelOrder(o._id!)}
                      className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2 rounded-xl transition"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Chart */}
          <div className="mt-10 bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg">
            <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-gray-100">Orders Overview</h2>
            <Chart type="bar" data={chartData} />
          </div>
        </div>

      </div>
    </div>
  );
}
