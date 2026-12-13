import React from "react";
import Navbar from "../Components/Navbar";
import Sidebar from "../Components/Sidebar";
import Footer from "../Components/Footer";
import { Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <div dir="rtl" className="min-h-screen bg-background font-sans flex">
      <Sidebar />

      <div className="flex-1 mr-64 flex flex-col min-h-screen">
        <Navbar />
        
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>

        <Footer />
      </div>
    </div>
  );
}