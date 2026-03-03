"use client";

import { useState, useEffect } from "react";
import { Search } from "lucide-react";
import { useCart } from "@/context/CartContext";
import CartDrawer from "@/app/components/CartDrawer";

export default function Header({ onSearch }: { onSearch?: (query: string) => void }) {
  const { cart, openCart, isCartOpen, closeCart } = useCart();

  // User states
  const [user, setUser] = useState<{ email: string; id: string } | null>(null);
  const [loginOpen, setLoginOpen] = useState(false);
  const [signupOpen, setSignupOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("loggedInUser");
    if (saved) setUser(JSON.parse(saved));
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    setUser(null);
  };

  const handleLogin = async () => {
    if (!email || !password) return alert("Enter email & password");
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
        headers: { "Content-Type": "application/json" },
      });
      const data = await res.json();
      if (!res.ok) return alert(data.error || "Login failed");

      setUser(data);
      localStorage.setItem("loggedInUser", JSON.stringify(data));
      setLoginOpen(false);
      setEmail("");
      setPassword("");
    } catch (err) {
      console.error(err);
      alert("Login failed");
    }
  };

  const handleSignup = async () => {
    if (!email || !password) return alert("Enter email & password");
    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        body: JSON.stringify({ email, password }),
        headers: { "Content-Type": "application/json" },
      });
      const data = await res.json();
      if (!res.ok) return alert(data.error || "Signup failed");

      alert("Signup successful! Please login now.");
      setSignupOpen(false);
      setLoginOpen(true);
      setEmail("");
      setPassword("");
    } catch (err) {
      console.error(err);
      alert("Signup failed");
    }
  };

  return (
    <header className="bg-gray-100 shadow">
      <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col lg:flex-row items-center gap-4">
        {/* Logo */}
        <h1 className="text-3xl sm:text-4xl font-bold text-yellow-500 cursor-pointer">
          🦪electro
        </h1>

        {/* Search Bar */}
        <div className="flex-1 flex items-center gap-4">
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              placeholder="Search for products..."
              className="w-full border border-gray-300 rounded-l-full pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-400"
              onChange={(e) => onSearch?.(e.target.value)}
            />
          </div>

          {/* Cart Icon */}
          <button
            onClick={openCart}
            className="relative bg-yellow-400 hover:bg-yellow-500 px-4 py-2 rounded-r-full font-semibold"
          >
            🛍️
            {cart.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-xs text-white px-2 py-0.5 rounded-full">
                {cart.length}
              </span>
            )}
          </button>
        </div>

        {/* User Info */}
        {user ? (
          <>
            <span className="text-sm font-bold">Hello, {user.email.split("@")[0]}</span>
            <button
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded text-white text-sm"
            >
              Logout
            </button>
          </>
        ) : (
          <button
            onClick={() => setLoginOpen(true)}
            className="text-sm cursor-pointer font-bold hover:text-yellow-500"
          >
            Login
          </button>
        )}
      </div>

      {/* Cart Drawer */}
      <CartDrawer isOpen={isCartOpen} onClose={closeCart} />

      {/* Login Modal */}
      {loginOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg w-80 relative">
            <button
              onClick={() => setLoginOpen(false)}
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-900 dark:hover:text-white"
            >
              ✕
            </button>
            <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-gray-100">
              Login
            </h2>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full mb-3 p-2 border border-gray-300 rounded focus:outline-none dark:bg-gray-700 dark:text-gray-100"
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full mb-2 p-2 border border-gray-300 rounded focus:outline-none dark:bg-gray-700 dark:text-gray-100"
            />
            <button
              onClick={handleLogin}
              className="w-full bg-yellow-400 hover:bg-yellow-500 text-white py-2 rounded font-semibold transition"
            >
              Login
            </button>
            <p className="text-xs text-gray-500 mt-3 text-center">
              Don't have an account?{" "}
              <span
                className="text-yellow-500 cursor-pointer hover:underline"
                onClick={() => {
                  setLoginOpen(false);
                  setSignupOpen(true);
                }}
              >
                Sign Up
              </span>
            </p>
          </div>
        </div>
      )}

      {/* Signup Modal */}
      {signupOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg w-80 relative">
            <button
              onClick={() => setSignupOpen(false)}
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-900 dark:hover:text-white"
            >
              ✕
            </button>
            <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-gray-100">
              Sign Up
            </h2>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full mb-3 p-2 border border-gray-300 rounded focus:outline-none dark:bg-gray-700 dark:text-gray-100"
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full mb-2 p-2 border border-gray-300 rounded focus:outline-none dark:bg-gray-700 dark:text-gray-100"
            />
            <button
              onClick={handleSignup}
              className="w-full bg-green-400 hover:bg-green-500 text-white py-2 rounded font-semibold transition"
            >
              Sign Up
            </button>
            <p className="text-xs text-gray-500 mt-3 text-center">
              Already have an account?{" "}
              <span
                className="text-yellow-500 cursor-pointer hover:underline"
                onClick={() => {
                  setSignupOpen(false);
                  setLoginOpen(true);
                }}
              >
                Login
              </span>
            </p>
          </div>
        </div>
      )}
    </header>
  );
}