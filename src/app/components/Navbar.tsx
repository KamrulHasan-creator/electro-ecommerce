"use client";

const categories = [
];

export default function Navbar() {
  return (
    <div className="border-b bg-white">
      <div className="max-w-7xl mx-auto px-4">

        <ul className="
          flex 
          gap-6 
          text-sm 
          py-3 
          text-gray-600 
          overflow-x-auto 
          whitespace-nowrap 
          scrollbar-hide
        ">
          {categories.map((item, i) => (
            <li
              key={i}
              className="hover:text-yellow-500 cursor-pointer transition flex-shrink-0"
            >
              {item}
            </li>
          ))}
        </ul>

      </div>
    </div>
  );
}
