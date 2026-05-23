import React from "react";
import { NavLink, useLocation } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { Home, History, LayoutGrid, Printer } from "lucide-react";

export default function BottomNavigation() {
  const { cartCount, cartTotal } = useCart();
  const location = useLocation();

  const handleZomatoClick = () => {
    alert("Redirection to Zomato App...");
  };

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-neutral-100 shadow-mobile-nav pb-safe-bottom">
      <div className="flex items-center justify-between px-2 h-16">
        {/* Home */}
        <NavLink
          to="/"
          className={({ isActive }) =>
            `flex flex-col items-center justify-center flex-1 h-full transition-all duration-200 ${
              isActive ? "text-[#F5C20A] scale-105" : "text-neutral-400 hover:text-neutral-600"
            }`
          }
        >
          <Home className="w-5.5 h-5.5" />
          <span className="text-[10px] font-black mt-1">Home</span>
        </NavLink>

        {/* Order Again */}
        <NavLink
          to="/profile?tab=orders"
          className={({ isActive }) =>
            `flex flex-col items-center justify-center flex-1 h-full transition-all duration-200 ${
              isActive ? "text-blinkit-green font-bold" : "text-neutral-400 hover:text-neutral-600"
            }`
          }
        >
          <History className="w-5.5 h-5.5" />
          <span className="text-[10px] font-black mt-1 whitespace-nowrap">Order Again</span>
        </NavLink>

        {/* Categories */}
        <NavLink
          to="/categories"
          className={({ isActive }) =>
            `flex flex-col items-center justify-center flex-1 h-full transition-all duration-200 ${
              isActive ? "text-blinkit-green font-bold" : "text-neutral-400 hover:text-neutral-600"
            }`
          }
        >
          <LayoutGrid className="w-5.5 h-5.5" />
          <span className="text-[10px] font-black mt-1">Categories</span>
        </NavLink>

        {/* Print */}
        <NavLink
          to="/print"
          className={({ isActive }) =>
            `flex flex-col items-center justify-center flex-1 h-full transition-all duration-200 ${
              isActive ? "text-[#F5C20A] scale-105" : "text-neutral-400 hover:text-neutral-600"
            }`
          }
        >
          <Printer className="w-5.5 h-5.5" />
          <span className="text-[10px] font-black mt-1">Print</span>
        </NavLink>

        {/* Zomato */}
        <div className="flex-1 flex items-center justify-center h-full">
          <button
            onClick={handleZomatoClick}
            className="bg-[#E23744] hover:bg-[#d12f3b] text-white px-3 py-1.5 rounded-xl font-black text-[12px] italic tracking-tight lowercase flex items-center justify-center shadow-md active:scale-95 transition-all select-none"
          >
            zomato
          </button>
        </div>
      </div>
    </div>
  );
}
