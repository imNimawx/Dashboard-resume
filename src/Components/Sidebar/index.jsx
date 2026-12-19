
import React from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FaHome,
  FaTags,
  FaThLarge,
  FaBoxOpen,
  FaUsers,
  FaStore,
  FaPlus,
  FaComments,
  FaBoxes,
  FaImages,
  FaSlidersH,
} from "react-icons/fa";

const menu = [
  { label: "داشبورد", to: "/dashboard", icon: FaHome },

  { label: "برندها", to: "/dashboard/brand", icon: FaTags },
  { label: "ایجاد برند", to: "/dashboard/brand/create", icon: FaPlus },

  { label: "دسته‌بندی‌ها", to: "/dashboard/category", icon: FaThLarge },
  { label: "ایجاد دسته‌بندی", to: "/dashboard/category/create", icon: FaPlus },

  { label: "محصولات", to: "/dashboard/product", icon: FaBoxOpen },
  { label: "ایجاد محصول", to: "/dashboard/product/create", icon: FaPlus },

  { label: "کاربران", to: "/dashboard/users", icon: FaUsers },

  { label: "دیدگاه‌ها", to: "/dashboard/comments", icon: FaComments },
  { label: "ایجاد دیدگاه", to: "/dashboard/comments/create", icon: FaPlus },

  { label: "ویژگی‌های محصول", to: "/dashboard/variants", icon: FaSlidersH },
  { label: "ایجاد ویژگی", to: "/dashboard/variants/create", icon: FaPlus },

  { label: "تنوع محصولات", to: "/dashboard/product-variant", icon: FaBoxes },
  { label: "ایجاد تنوع محصول", to: "/dashboard/product-variant/create", icon: FaPlus },

  { label: "اسلایدرها", to: "/dashboard/slider", icon: FaImages },
  { label: "ایجاد اسلایدر", to: "/dashboard/slider/create", icon: FaPlus },
];

export default function SideBar() {
  const location = useLocation();

  const menuItems = menu.map(({ label, to, icon: Icon }) => {
    const active =
      location.pathname === to ||
      (to !== "/dashboard" && location.pathname.startsWith(to + "/"));

    return (
      <Link
        key={to}
        to={to}
        className={`
          group flex items-center gap-3
          rounded-xl px-4 py-3
          text-sm font-semibold
          transition-all duration-300
          ${
            active
              ? "bg-primary text-white shadow-lg shadow-primary/30"
              : "text-text-muted hover:bg-primary-soft hover:text-primary hover:ps-6"
          }
        `}
      >
        <Icon
          className={`
            text-lg
            transition-all duration-300
            ${
              active
                ? "text-white"
                : "text-text-muted group-hover:text-primary"
            }
          `}
        />

        <span>{label}</span>
      </Link>
    );
  });

  return (
    <>
      <style>{`
        .sidebar-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .sidebar-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .sidebar-scrollbar::-webkit-scrollbar-thumb {
          background-color: var(--color-border);
          border-radius: 10px;
        }
        .sidebar-scrollbar:hover::-webkit-scrollbar-thumb {
          background-color: var(--color-text-muted);
        }
      `}</style>

      <aside
        dir="rtl"
        className="fixed top-0 right-0 w-64 h-screen bg-surface/90 backdrop-blur-xl border-l border-border flex flex-col font-sans transition-colors duration-300 z-50"
      >
        <div className="h-20 flex items-center gap-3 px-6 border-b border-border/50 shrink-0">
          <div className="w-11 h-11 rounded-xl bg-primary text-white flex items-center justify-center shadow-lg shadow-primary/30">
            <FaStore size={23} />
          </div>

          <div>
            <h1 className="text-base font-bold text-text">جویی شاپ</h1>
            <p className="text-[10px] text-text-muted mt-0.5">
              پنل مدیریت فروشگاه
            </p>
          </div>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto sidebar-scrollbar">
          <p className="text-xs font-bold text-text-muted px-4 mb-4 tracking-wider">
            منوی اصلی
          </p>
          {menuItems}
        </nav>

        <div className="p-4 border-t border-border/50 shrink-0">
          <div className="bg-primary-soft rounded-xl p-4 border border-primary/10 relative overflow-hidden group">
            <div className="absolute -top-4 -right-4 w-12 h-12 bg-primary/20 rounded-full blur-xl group-hover:bg-primary/30 transition-all duration-500"></div>
            <p className="text-sm font-bold text-primary relative z-10">
              Joyi Shop Admin
            </p>
            <p className="text-[11px] text-text-muted mt-1 relative z-10">
              نسخه مدیریت فروشگاه
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}
