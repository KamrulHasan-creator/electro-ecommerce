"use client";

import { useState, useRef, useEffect } from "react";

const categories = [
  "Value of the Day",
  "Top 100 Offers",
  "Cameras & Accessories",
  "Audio & Video",
  "Mobiles & Tablets",
  "Gaming",
  "Watches",
];

const navItems = [
  { name: "Super Deals", subItems: [
      { title: "Home & Static Pages", links: ["Home v1","Home v2","Home v3","Home v3.1","Home v4","Home v5","Home v6","Home v7","About"] },
      { title: "Shop Pages", links: ["Shop Grid","Shop Grid Extended","Shop List View","Shop List View Small","Shop Left Sidebar","Shop Full width","Shop Right Sidebar"] },
      { title: "Product Categories", links: ["4 Column Sidebar","5 Column Sidebar","6 Column Full width","7 Column Full width"] },
      { title: "Single Product Pages", links: ["Single Product Extended","Single Product Fullwidth","Single Product Sidebar"] },
      { title: "Ecommerce Pages", links: ["Shop","Cart","Checkout","My Account","Track your Order","Compare"] },
      { title: "Blog Pages", links: ["Blog v1","Blog v2","Blog v3","Blog Full Width","Single Blog Post"] },
    ] 
  },
  { name: "Featured Brands" },
  { name: "Trending Styles" },
  { name: "Gift Cards" },
];

export default function Navbar() {
  const [openDepartments, setOpenDepartments] = useState(false);
  const [openSuperDeals, setOpenSuperDeals] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  const superDealsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        superDealsRef.current &&
        !superDealsRef.current.contains(event.target as Node)
      ) {
        setOpenSuperDeals(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [superDealsRef]);

  return (
    <nav className="bg-white shadow relative">
      
      <div className="max-w-7xl mx-auto px-4 py-2 flex items-center justify-between">
        
        {/* Left: Departments Button */}
        <div className="relative">
          <button
            className="flex items-center gap-2 bg-yellow-400 px-4 py-2 rounded font-semibold text-sm lg:text-base"
            onClick={() => setOpenDepartments(!openDepartments)}
          >
            <span>☰</span>
            <span>All Departments</span>
          </button>

          {openDepartments && (
            <ul className="absolute top-full left-0 mt-2 w-64 max-h-64 overflow-y-auto bg-white rounded shadow-lg z-20">
              {categories.map((cat) => (
                <li
                  key={cat}
                  className="px-4 py-2 hover:bg-yellow-100 cursor-pointer whitespace-nowrap"
                >
                  {cat}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Center / Desktop Menu */}
        <ul className="hidden lg:flex items-center gap-6 text-gray-700 font-medium">
          {navItems.map((item) => (
            <li key={item.name} className="relative" ref ={item.name === "Super Deals" ? superDealsRef : null}>
              <button
                className="hover:text-yellow-500 cursor-pointer flex items-center gap-1"
                onClick={() => {
                  if(item.name === "Super Deals") setOpenSuperDeals(!openSuperDeals);
                }}
              >
                {item.name} {item.subItems ? (openSuperDeals ? "▲" : "▼") : null}
              </button>

              {item.subItems && openSuperDeals && (
                <div className="absolute top-full left-0 mt-2 bg-white shadow-lg rounded p-4 w-[600px] grid grid-cols-3 gap-4 z-10">
                  {item.subItems.map((group) => (
                    <div key={group.title}>
                      <h4 className="font-semibold mb-2">{group.title}</h4>
                      <ul className="space-y-1 text-sm">
                        {group.links.map((link) => (
                          <li key={link} className="hover:text-yellow-500 cursor-pointer">
                            {link}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </li>
          ))}
        </ul>

        {/* Mobile Menu Toggle */}
        <button
          className="lg:hidden px-3 py-2 border rounded text-gray-700"
          onClick={() => setMobileMenu(!mobileMenu)}
        >
          {mobileMenu ? "✕" : "☰"}
        </button>

        {/* Right Text */}
        <div className="hidden lg:block text-sm text-gray-500">
          Free Shipping on Orders $50+
        </div>

      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenu && (
        <div className="lg:hidden bg-white border-t shadow-md">
          <ul className="flex flex-col gap-2 px-4 py-3">
            {navItems.map((item) => (
              <li key={item.name}>
                <button
                  className="flex justify-between w-full py-2 text-left hover:text-yellow-500 font-medium"
                  onClick={() => item.name === "Super Deals" && setOpenSuperDeals(!openSuperDeals)}
                >
                  {item.name} {item.subItems ? (openSuperDeals ? "▲" : "▼") : null}
                </button>

                {/* SubItems */}
                {item.subItems && openSuperDeals && (
                  <div className="pl-4 mt-1 border-l border-gray-200 space-y-2">
                    {item.subItems.map((group) => (
                      <div key={group.title}>
                        <h4 className="font-semibold text-sm">{group.title}</h4>
                        <ul className="space-y-1 text-sm">
                          {group.links.map((link) => (
                            <li key={link} className="hover:text-yellow-500 cursor-pointer">
                              {link}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}
              </li>
            ))}
            <li className="text-sm text-gray-500 py-2">
              Free Shipping on Orders $50+
            </li>
          </ul>
        </div>
      )}
      
    </nav>
  );
}
