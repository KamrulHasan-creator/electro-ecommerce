import React from "react";

const Footer: React.FC = () => {
  return (
    <div className="w-full">

      {/* ================= Newsletter Section ================= */}
      <div className="bg-yellow-400 py-6 px-6 md:px-16 flex flex-col md:flex-row items-center justify-between gap-4">
        
        <div className="flex items-center gap-3 text-lg font-medium text-gray-800 text-center md:text-left">
          <span className="text-2xl">✈️</span>
          <p>
            Sign up to Newsletter{" "}
            <span className="font-semibold">
              ...and receive $20 coupon for first shopping.
            </span>
          </p>
        </div>

        <div className="flex w-full md:w-[420px]">
          <input
            type="email"
            placeholder="Email address"
            className="flex-1 px-4 py-3 rounded-l-full border border-amber-800 focus:outline-none focus:ring-2 focus:ring-amber-400 text-sm"

          />
          <button className="bg-slate-800 text-white px-6 py-3 rounded-r-full text-sm font-medium hover:bg-slate-900 transition">
            Sign Up
          </button>
        </div>
      </div>

      {/* ================= Footer Section ================= */}
      <footer className="bg-gray-100 px-6 md:px-16 pt-14 pb-8">
        <div className="grid md:grid-cols-3 gap-10">

          {/* Logo + Contact */}
          <div>
            <h2 className="text-4xl font-bold">
              electro<span className="text-yellow-400">.</span>
            </h2>

            <p className="mt-4 text-gray-600 text-sm">
              Got questions? Call us +112!
            </p>

            <p className="font-semibold mt-1 text-gray-800">
              01793462900
            </p>

            <h4 className="mt-6 font-semibold">Contact info</h4>
            <p className="text-gray-600 text-sm mt-2">
              1 Number Road, Dhaka, DOHS-Baridhara House-75, BD
            </p>

            {/* Social Icons */}
            <div className="flex gap-4 mt-5 text-gray-500 text-lg">
              <i className="fa-brands fa-facebook cursor-pointer hover:text-black"></i>
              <i className="fa-brands fa-google cursor-pointer hover:text-black"></i>
              <i className="fa-brands fa-twitter cursor-pointer hover:text-black"></i>
              <i className="fa-brands fa-github cursor-pointer hover:text-black"></i>
            </div>
          </div>

          {/* Find it Fast */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Find it Fast</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="hover:text-black cursor-pointer">Laptops & Computers</li>
              <li className="hover:text-black cursor-pointer">Cameras & Photography</li>
              <li className="hover:text-black cursor-pointer">Smart Phones & Tablets</li>
              <li className="hover:text-black cursor-pointer">Video Games & Consoles</li>
              <li className="hover:text-black cursor-pointer">TV & Audio</li>
              <li className="hover:text-black cursor-pointer">Gadgets</li>
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Customer Care</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="hover:text-black cursor-pointer">My Account</li>
              <li className="hover:text-black cursor-pointer">Order Tracking</li>
              <li className="hover:text-black cursor-pointer">Wish List</li>
              <li className="hover:text-black cursor-pointer">Customer Service</li>
              <li className="hover:text-black cursor-pointer">Returns / Exchange</li>
              <li className="hover:text-black cursor-pointer">FAQs</li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t mt-10 pt-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-600 gap-4">
          <p>© Electro - All rights Reserved by <span className=" hover:text-amber-500">Kamrul hasan</span></p>

          <div className="flex gap-3">
            <img src="/images/footter1.png" alt="visa" className="h-6" />
            <img src="/images/footter2.png" alt="mastercard" className="h-6" />
            <img src="/images/footter3.png" alt="paypal" className="h-6" />
            <img src="/images/footter4.png" alt="skrill" className="h-6" />
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
