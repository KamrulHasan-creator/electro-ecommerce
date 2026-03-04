"use client";

import { useState, useEffect } from "react";
import { Search } from "lucide-react";
import { useCart } from "@/context/CartContext";
import CartDrawer from "@/app/components/CartDrawer";

type Product = {
  _id: string;
  name: string;
  price: number;
  image: string;
  category: string;
};

export default function Header() {
  const { cart, openCart, isCartOpen, closeCart } = useCart();

  /* ================= USER STATE ================= */
  const [user, setUser] = useState<{ email: string; id: string } | null>(null);
  const [loginOpen, setLoginOpen] = useState(false);
  const [signupOpen, setSignupOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  /* ================= SEARCH STATE ================= */
  const [searchQuery, setSearchQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);

  /* ================= LOAD USER ================= */
  useEffect(() => {
    const saved = localStorage.getItem("loggedInUser");
    if (saved) setUser(JSON.parse(saved));
  }, []);

  /* ================= AUTH ================= */
  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    setUser(null);
  };

  const handleLogin = async () => {
    if (!email || !password) return alert("Enter email & password");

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
  };

  const handleSignup = async () => {
    if (!email || !password) return alert("Enter email & password");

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
  };

  /* ================= SEARCH ================= */
  const handleSearch = async () => {
    if (!searchQuery.trim()) return;

    try {
      setLoading(true);

      const res = await fetch(
        `/api/products/search?query=${searchQuery}`
      );

      const data = await res.json();
      setFilteredProducts(data);
      setSearchOpen(true);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <header className="bg-gray-100 shadow">
      <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col lg:flex-row items-center gap-4">

        {/* Logo */}
        <h1 className="text-3xl font-bold text-yellow-500 cursor-pointer">
          🦪electro
        </h1>

        {/* Search */}
        <div className="flex-1 relative w-full">
          <input
            type="text"
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full border border-gray-300 rounded-full pl-4 pr-12 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-400"
          />

          <button
            onClick={handleSearch}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-yellow-500"
          >
            <Search size={20} />
          </button>
        </div>

        {/* Cart */}
        <button
          onClick={openCart}
          className="relative bg-yellow-400 hover:bg-yellow-500 px-4 py-2 rounded-full font-semibold"
        >
          🛍️
          {cart.length > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-xs text-white px-2 py-0.5 rounded-full">
              {cart.length}
            </span>
          )}
        </button>

        {/* USER SECTION */}
        {user ? (
          <>
            <span className="text-sm font-bold">
              Hello, {user.email.split("@")[0]}
            </span>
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
            className="text-sm font-bold hover:text-yellow-500"
          >
            Login
          </button>
        )}
      </div>

      <CartDrawer isOpen={isCartOpen} onClose={closeCart} />

      {/* ================= SEARCH MODAL ================= */}
      {searchOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-start pt-20 z-50">
          <div className="bg-white p-6 rounded-xl shadow-lg w-[90%] max-w-3xl relative max-h-[80vh] overflow-y-auto">
            <button
              onClick={() => setSearchOpen(false)}
              className="absolute top-3 right-3"
            >
              ✕
            </button>

            <h2 className="text-xl font-bold mb-4">
              Search Results
            </h2>

            {loading ? (
              <p>Loading...</p>
            ) : filteredProducts.length === 0 ? (
              <p>No products found.</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {filteredProducts.map((product) => (
                  <div
                    key={product._id}
                    className="border p-4 rounded-lg hover:shadow-md"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-32 w-full object-cover mb-2 rounded"
                    />
                    <h3 className="font-semibold">{product.name}</h3>
                    <p className="text-gray-500 capitalize">
                      {product.category}
                    </p>
                    <p className="text-yellow-600 font-bold">
                      ৳{product.price}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ================= LOGIN MODAL ================= */}
      {loginOpen && (
        <AuthModal
          title="Login"
          buttonText="Login"
          buttonColor="bg-yellow-400 hover:bg-yellow-500"
          onSubmit={handleLogin}
          onClose={() => setLoginOpen(false)}
          switchText="Don't have an account?"
          switchAction={() => {
            setLoginOpen(false);
            setSignupOpen(true);
          }}
          switchLabel="Sign Up"
          email={email}
          password={password}
          setEmail={setEmail}
          setPassword={setPassword}
        />
      )}

      {/* ================= SIGNUP MODAL ================= */}
      {signupOpen && (
        <AuthModal
          title="Sign Up"
          buttonText="Sign Up"
          buttonColor="bg-green-400 hover:bg-green-500"
          onSubmit={handleSignup}
          onClose={() => setSignupOpen(false)}
          switchText="Already have an account?"
          switchAction={() => {
            setSignupOpen(false);
            setLoginOpen(true);
          }}
          switchLabel="Login"
          email={email}
          password={password}
          setEmail={setEmail}
          setPassword={setPassword}
        />
      )}
    </header>
  );
}

/* ================= REUSABLE AUTH MODAL ================= */

function AuthModal({
  title,
  buttonText,
  buttonColor,
  onSubmit,
  onClose,
  switchText,
  switchAction,
  switchLabel,
  email,
  password,
  setEmail,
  setPassword,
}: any) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded-xl shadow-lg w-80 relative">
        <button onClick={onClose} className="absolute top-3 right-3">
          ✕
        </button>

        <h2 className="text-xl font-bold mb-4">{title}</h2>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full mb-3 p-2 border rounded"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full mb-3 p-2 border rounded"
        />

        <button
          onClick={onSubmit}
          className={`w-full text-white py-2 rounded ${buttonColor}`}
        >
          {buttonText}
        </button>

        <p className="text-xs mt-3 text-center">
          {switchText}{" "}
          <span
            className="text-yellow-500 cursor-pointer"
            onClick={switchAction}
          >
            {switchLabel}
          </span>
        </p>
      </div>
    </div>
  );
}