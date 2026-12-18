import React from "react";
import Navbar from "../Components/Navbar";
import Sidebar from "../Components/Sidebar";
import Footer from "../Components/Footer";
import { Navigate, Outlet } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "@/Store/Slices/AuthSlice/AuthSlice";

export default function Layout() {
  const { token, user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  if (!token || (user?.role !== "admin" && user?.role !== "superAdmin")) {
    console.log(token, user);
    dispatch(logout());
    return <Navigate to={"/"} />;
  }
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
