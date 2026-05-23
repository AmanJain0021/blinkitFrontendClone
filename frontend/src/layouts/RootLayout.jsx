import React from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";
import BottomNavigation from "../components/BottomNavigation";
import LoginModal from "../components/LoginModal";
import CartDrawer from "../components/CartDrawer";
import { useCart } from "../context/CartContext";
import { useApp } from "../context/AppContext";
import { Info, Bell, ChevronRight } from "lucide-react";

export default function RootLayout() {
  const { toastMessage, cartCount, cartTotal, cartItems } = useCart();
  const { isCartOpen, setIsCartOpen } = useApp();

  const location = useLocation();
  const isWalletRoute = location.pathname === "/wallet";

  return (
    <div className="flex flex-col min-h-screen bg-[#FDFCF7] relative font-sans">
      {/* Top Navbar */}
      {location.pathname !== "/print" && !isWalletRoute && <Navbar />}

      {/* Main Page Area */}
      {/* On mobile, we add pb-16 to avoid bottom-nav overlap. On desktop, no pb-16. */}
      <main className="flex-1 pb-24 lg:pb-8">
        <Outlet />
      </main>

      {/* Floating Green View Cart Bar */}
      {cartCount > 0 && !isCartOpen && !isWalletRoute && (
        <button
          onClick={() => setIsCartOpen(true)}
          className="lg:hidden fixed bottom-20 left-4 right-4 z-45 bg-[#0C831F] text-white p-3 rounded-2xl flex items-center justify-between shadow-xl border border-green-600/30 active:scale-[0.99] transition-transform select-none"
        >
          <div className="flex items-center gap-3">
            {cartItems.length > 0 && (
              <div className="w-10 h-10 bg-white rounded-xl overflow-hidden flex items-center justify-center p-1.5 shrink-0 shadow-inner">
                <img
                  src={cartItems[cartItems.length - 1].product.image}
                  alt="cart item"
                  className="object-contain max-h-full max-w-full rounded"
                />
              </div>
            )}
            <div className="text-left">
              <p className="text-[14px] font-black text-white leading-none">View cart</p>
              <p className="text-[11px] font-bold text-green-200/90 mt-0.5 leading-none">
                {cartCount} item{cartCount > 1 ? "s" : ""}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm font-black text-white">₹{cartTotal}</span>
            <div className="w-7 h-7 rounded-full bg-green-800/80 flex items-center justify-center text-white shrink-0">
              <ChevronRight className="w-4.5 h-4.5" />
            </div>
          </div>
        </button>
      )}

      {/* Bottom Mobile Tab Bar */}
      {!isWalletRoute && <BottomNavigation />}

      {/* Overlays */}
      <LoginModal />
      <CartDrawer />

      {/* Floating Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-24 lg:bottom-6 left-1/2 -translate-x-1/2 z-50 bg-blinkit-dark text-white px-4 py-3 rounded-2xl shadow-xl flex items-center gap-2 max-w-sm border border-neutral-800 animate-slide-up text-xs font-bold">
          <Bell className="w-4 h-4 text-blinkit-yellow animate-swing" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
