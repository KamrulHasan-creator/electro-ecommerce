"use client";

import Header from "@/app/components/Header";
import CartDrawer from "@/app/components/CartDrawer";
import CategorySidebar from "@/app/components/CategorySidebar";
import Hero from "@/app/components/Hero";
import ProductGrid from "@/app/components/ProductGrid";
import Navbar from "@/app/components/Navbar";
import DealProductCard from "@/app/components/DealProductCard";
import ProductSection from "@/app/components/ProductSection";
import Footer from "@/app/components/Footer";

export default function Home() {
  return (
    <div>
      <Header />
      <CartDrawer /> {/* Drawer now controlled via context */}
      <CategorySidebar />
      <Hero />
      <ProductGrid />
      <Navbar />
      <DealProductCard />
      <ProductSection />
      <Footer />
    </div>
  );
}