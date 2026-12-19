
import React from "react";
import { Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full border-t border-border bg-surface px-5 py-4">
      <div className="flex flex-col items-center justify-between gap-3 text-sm text-text-muted md:flex-row">
        <p>
          © {new Date().getFullYear()} JoyI Shop. All rights reserved.
        </p>

        <div className="flex items-center gap-1.5">
          <span>Developed with</span>
          <Heart size={15} className="fill-red-500 text-red-500" />
          <span>for JoyI Shop</span>
        </div>

        <span className="text-xs">Admin Dashboard v1.0.0</span>
      </div>
    </footer>
  );
}
