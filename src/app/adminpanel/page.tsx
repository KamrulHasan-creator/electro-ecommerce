"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import AdminDashboardBox from "@/app/components/AdminDashboardBox";

export default function AdminPanelPage() {
  const router = useRouter();

  useEffect(() => {
    const auth = localStorage.getItem("admin_auth_token");
    if (!auth) {
      router.push("/adminlogin");
    }
  }, []);

  return (
    <div className="min-h-screen bg-gray-200 p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-orange-600 hover:text-orange-500">🦪Admin Control Panel</h1>
        <button
          onClick={() => {
            localStorage.removeItem("admin_auth_token");
            router.push("/adminlogin");
          }}
          className=" text-gray-600 border-1 px-4 py-2 rounded hover:bg-gray-500 hover:text-white"
        >
          👤Logout
        </button>
      </div>

      <AdminDashboardBox />
    </div>
  );
}