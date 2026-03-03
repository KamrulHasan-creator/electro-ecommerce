"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLoginBox() {
  const router = useRouter();

  const [isSignUp, setIsSignUp] = useState(false);

  // Login state
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");

  // SignUp state
  const [signupUser, setSignupUser] = useState("");
  const [signupPass, setSignupPass] = useState("");

  // Toast
  const [toast, setToast] = useState("");

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2000);
  };

  // --- LOGIN ---
  const handleLogin = () => {
    // null-safe parse
    const usersString = localStorage.getItem("users");
    const storedUsers: Record<string, string> = usersString ? JSON.parse(usersString) : {};

    if ((user === "admin" && pass === "123456") || storedUsers[user] === pass) {
      localStorage.setItem("admin_auth_token", "verified_admin");
      router.push("/adminpanel");
    } else {
      showToast("Wrong credentials!");
    }
  };

  // --- SIGN UP ---
  const handleSignUp = () => {
    if (!signupUser || !signupPass) {
      showToast("Please fill all fields!");
      return;
    }

    // null-safe parse
    const usersString = localStorage.getItem("users");
    const storedUsers: Record<string, string> = usersString ? JSON.parse(usersString) : {};

    if (storedUsers[signupUser]) {
      showToast("User already exists!");
      return;
    }

    storedUsers[signupUser] = signupPass;
    localStorage.setItem("users", JSON.stringify(storedUsers));
    showToast("Sign Up successful! Please login.");
    setIsSignUp(false);
    setSignupUser("");
    setSignupPass("");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 p-4">
      {/* Toast */}
      {toast && (
        <div className="fixed top-5 right-5 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg z-50 animate-bounce">
          {toast}
        </div>
      )}

      {/* Box */}
      <div className="bg-white w-full max-w-md md:max-w-lg p-10 rounded-3xl shadow-2xl transition-all">
        <h1 className="text-3xl font-extrabold text-center text-gray-800 mb-6">
          {!isSignUp ? "Admin Login" : "Sign Up"}
        </h1>

        {!isSignUp ? (
          <>
            <input
              className="w-full border-2 border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 p-3 rounded-lg mb-4 transition"
              placeholder="User ID"
              value={user}
              onChange={(e) => setUser(e.target.value)}
            />
            <input
              type="password"
              className="w-full border-2 border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 p-3 rounded-lg mb-6 transition"
              placeholder="Password"
              value={pass}
              onChange={(e) => setPass(e.target.value)}
            />
            <button
              onClick={handleLogin}
              className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-3 rounded-xl shadow-lg hover:scale-105 transform transition mb-4"
            >
              Login
            </button>
            <p className="text-center text-sm text-gray-500">
              Don't have an account?{" "}
              <span
                className="text-blue-600 font-semibold cursor-pointer hover:underline"
                onClick={() => setIsSignUp(true)}
              >
                Sign Up
              </span>
            </p>
          </>
        ) : (
          <>
            <input
              className="w-full border-2 border-gray-300 focus:border-green-500 focus:ring-1 focus:ring-green-500 p-3 rounded-lg mb-4 transition"
              placeholder="User ID"
              value={signupUser}
              onChange={(e) => setSignupUser(e.target.value)}
            />
            <input
              type="password"
              className="w-full border-2 border-gray-300 focus:border-green-500 focus:ring-1 focus:ring-green-500 p-3 rounded-lg mb-6 transition"
              placeholder="Password"
              value={signupPass}
              onChange={(e) => setSignupPass(e.target.value)}
            />
            <button
              onClick={handleSignUp}
              className="w-full bg-gradient-to-r from-green-500 to-teal-500 text-white py-3 rounded-xl shadow-lg hover:scale-105 transform transition mb-4"
            >
              Sign Up
            </button>
            <p className="text-center text-sm text-gray-500">
              Already have an account?{" "}
              <span
                className="text-blue-600 font-semibold cursor-pointer hover:underline"
                onClick={() => setIsSignUp(false)}
              >
                Login
              </span>
            </p>
          </>
        )}
      </div>
    </div>
  );
}
