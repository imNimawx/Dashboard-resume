import React from "react";
import Navbar from "../Components/Navbar";
import Sidebar from "../Components/Sidebar";
import Footer from "../Components/Footer";
import { Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <>
      <Navbar />
      <div>
        <Sidebar />
      </div>
      <div>
        <Outlet />
      </div>
      <Footer />
    </>
  );
}
