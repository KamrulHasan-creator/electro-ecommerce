"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Hero() {
  const images = ["/images/bann2.png", "/images/bann1.png", "/images/bann3.png"];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 5000);

    return () => clearInterval(interval);
  }, [current]);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % images.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <section className="relative w-full h-[350px] sm:h-[400px] md:h-[450px] lg:h-[550px] rounded-lg overflow-hidden shadow">
      
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-all duration-1000"
        style={{ backgroundImage: `url(${images[current]})` }}
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Centered Content */}
      <div className="relative h-full flex flex-col justify-center items-center px-4 sm:px-6 md:px-10 lg:px-20 text-center text-white">
        <p className="text-xs sm:text-sm uppercase">
          Under Favorable Smartwatches
        </p>

        <h2 className="text-yellow-400 text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mt-2">
          The New Standard
        </h2>

        <p className="text-lg sm:text-xl md:text-2xl font-semibold mt-3 md:mt-4">
          From <span className="text-yellow-400">$749.99</span>
        </p>

        <button className="mt-4 sm:mt-5 md:mt-6 bg-yellow-400 text-black px-5 sm:px-6 py-2 sm:py-3 rounded-full font-semibold hover:bg-yellow-500 transition text-sm sm:text-base md:text-lg">
          Start Buying
        </button>
      </div>

      {/* Carousel Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 p-2 sm:p-3 rounded-full text-white transition"
      >
        <ChevronLeft size={20} className="sm:!w-6 sm:!h-6" />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 p-2 sm:p-3 rounded-full text-white transition"
      >
        <ChevronRight size={20} className="sm:!w-6 sm:!h-6" />
      </button>

      {/* Pagination Dots */}
      <div className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 flex gap-2 sm:gap-3">
        {images.map((_, index) => (
          <div
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-2 sm:w-3 h-2 sm:h-3 rounded-full cursor-pointer transition ${
              current === index ? "bg-yellow-400" : "bg-white/50"
            }`}
          />
          
        ))}
      </div>
    </section>
  );
}
