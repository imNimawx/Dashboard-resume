import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logout } from "../../Store/Slices/AuthSlice/AuthSlice";

export default function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/", { replace: true });
  };

  return (
    <header
      dir="rtl"
      className="w-full bg-surface border-b border-border h-16 sm:h-20 flex items-center justify-between px-4 sm:px-8 shadow-sm sticky top-0 z-40 font-sans transition-colors duration-300"
    >
      <div className="flex items-center gap-3 sm:gap-4">
        <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-primary-soft text-primary flex items-center justify-center font-bold text-lg sm:text-xl border border-primary/20 shadow-sm shrink-0">
          {user?.fullName?.charAt(0) || "م"}
        </div>

        <div className="flex flex-col justify-center">
          <span className="text-sm sm:text-base font-bold text-text line-clamp-1">
            {user?.fullName || "مدیر سیستم"}
          </span>
          <span
            className="text-xs text-text-muted mt-0.5"
            dir="ltr"
            style={{ textAlign: "right" }}
          >
            {user?.phoneNumber || "---"}
          </span>
        </div>
      </div>

      <button
        onClick={handleLogout}
        className="bg-error/10 text-error hover:bg-error hover:text-white px-4 py-2 sm:px-6 sm:py-2.5 rounded-xl text-sm font-medium transition-all duration-300 border border-error/20 hover:border-transparent shadow-sm hover:shadow-md"
      >
        خروج
      </button>
    </header>
  );
}