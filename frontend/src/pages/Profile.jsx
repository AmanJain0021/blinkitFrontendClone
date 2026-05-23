import React from "react";
import { useApp } from "../context/AppContext";
import { useCart } from "../context/CartContext";
import { User, Phone, Mail, MapPin, ChevronRight, LogOut, ShoppingBag, Clock, Heart, LifeBuoy, FileText, Share2 } from "lucide-react";

export default function Profile() {
  const { user, setIsLoginModalOpen, logoutUser } = useApp();
  const { showToast } = useCart();

  const mockPastOrders = [
    {
      id: "BLK-98432",
      date: "20 May 2026, 04:12 PM",
      total: 184,
      status: "Delivered",
      items: [
        { name: "Mother Dairy Full Cream Milk", quantity: 2, weight: "1 L" },
        { name: "Fresh Banana (Robusta)", quantity: 1, weight: "1 kg" }
      ]
    },
    {
      id: "BLK-98210",
      date: "14 May 2026, 11:32 AM",
      total: 120,
      status: "Delivered",
      items: [
        { name: "Coca-Cola Zero Sugar Can", quantity: 3, weight: "330 ml" }
      ]
    }
  ];

  const handleSupportClick = (topic) => {
    showToast(`Support ticket created for: ${topic}`);
  };

  if (!user) {
    /* Logged out State UI */
    return (
      <div className="max-w-md mx-auto px-4 py-16 text-center select-none space-y-5">
        <div className="w-20 h-20 bg-neutral-100 rounded-full flex items-center justify-center text-neutral-400 mx-auto border border-blinkit-border">
          <User className="w-10 h-10" />
        </div>
        <div className="space-y-1">
          <h2 className="font-extrabold text-blinkit-dark text-lg">Your Profile</h2>
          <p className="text-xs text-blinkit-gray font-semibold leading-relaxed">
            Log in to view past orders, edit saved addresses, request refunds, and contact live support!
          </p>
        </div>
        <button
          onClick={() => setIsLoginModalOpen(true)}
          className="bg-blinkit-green hover:bg-blinkit-greenHover text-white font-extrabold text-sm px-8 py-3 rounded-xl transition-all shadow-md shadow-green-100"
        >
          Log In / Sign Up
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-4 space-y-6 select-none">
      {/* Profile Card Header */}
      <div className="bg-white rounded-2xl border border-blinkit-border p-5 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
          <div className="w-16 h-16 bg-blinkit-yellowLight text-blinkit-green border border-amber-200 rounded-full flex items-center justify-center font-black text-2xl shadow">
            {user.name.charAt(0)}
          </div>
          <div>
            <h2 className="font-black text-blinkit-dark text-lg">{user.name}</h2>
            <div className="flex flex-col sm:flex-row items-center gap-1.5 sm:gap-3 text-xs text-blinkit-gray font-semibold mt-1">
              <span className="flex items-center gap-1"><Phone className="w-3.5 h-3.5 text-neutral-400" /> +91 {user.phone}</span>
              <span className="hidden sm:inline text-neutral-300">•</span>
              <span className="flex items-center gap-1"><Mail className="w-3.5 h-3.5 text-neutral-400" /> {user.email}</span>
            </div>
          </div>
        </div>

        <button
          onClick={logoutUser}
          className="text-xs font-black text-red-600 hover:bg-red-50 border border-red-100 px-4 py-2.5 rounded-xl flex items-center gap-1.5 transition-colors"
        >
          <LogOut className="w-4 h-4" /> Logout
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left/Main Column - Orders & Addresses */}
        <div className="md:col-span-2 space-y-5">
          {/* Order History */}
          <div className="bg-white rounded-2xl border border-blinkit-border shadow-sm overflow-hidden">
            <div className="px-4 py-3.5 border-b border-neutral-100 flex items-center gap-2">
              <ShoppingBag className="w-4 h-4 text-blinkit-green" />
              <h3 className="font-extrabold text-blinkit-dark text-sm uppercase tracking-wider">Past Orders</h3>
            </div>
            <div className="divide-y divide-neutral-100">
              {mockPastOrders.map((order) => (
                <div key={order.id} className="p-4 space-y-3">
                  <div className="flex justify-between items-center text-xs">
                    <div>
                      <span className="font-extrabold text-blinkit-dark">Order #{order.id}</span>
                      <span className="text-neutral-400 font-bold ml-2">{order.date}</span>
                    </div>
                    <span className="bg-blinkit-greenLight text-blinkit-green text-[10px] font-black px-2 py-0.5 rounded-full">
                      {order.status}
                    </span>
                  </div>

                  <div className="space-y-1">
                    {order.items.map((item, idx) => (
                      <p key={idx} className="text-xs text-neutral-600 font-medium">
                        {item.quantity} x {item.name} ({item.weight})
                      </p>
                    ))}
                  </div>

                  <div className="flex justify-between items-center border-t border-neutral-50 pt-2.5">
                    <span className="text-xs font-bold text-blinkit-gray">Total Amount Paid</span>
                    <span className="text-sm font-black text-blinkit-dark">₹{order.total}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Saved Addresses */}
          <div className="bg-white rounded-2xl border border-blinkit-border shadow-sm overflow-hidden">
            <div className="px-4 py-3.5 border-b border-neutral-100 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-blinkit-green" />
              <h3 className="font-extrabold text-blinkit-dark text-sm uppercase tracking-wider">Saved Addresses</h3>
            </div>
            <div className="divide-y divide-neutral-100">
              {user.savedAddresses.map((addr) => (
                <div key={addr.id} className="p-4 flex items-start gap-3">
                  <div className="bg-neutral-50 text-neutral-400 p-2 rounded-lg shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="inline-block bg-neutral-100 text-neutral-600 text-[9px] font-black px-1.5 py-0.5 rounded uppercase tracking-wide">
                      {addr.type}
                    </span>
                    <p className="text-xs text-blinkit-dark font-bold mt-1.5 leading-relaxed">
                      {addr.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column - Support & Policies */}
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-blinkit-border shadow-sm overflow-hidden">
            <div className="px-4 py-3.5 border-b border-neutral-100">
              <h3 className="font-extrabold text-blinkit-dark text-xs uppercase tracking-wider">Help & Support</h3>
            </div>
            <div className="p-2 space-y-1">
              {[
                { label: "Order & Refund Status", action: "Refund status checked" },
                { label: "Delivery issues", action: "Reporting rider issues" },
                { label: "Items missing / Damaged", action: "Damaged item report sent" },
                { label: "General queries", action: "Chatting with customer support" }
              ].map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSupportClick(item.action)}
                  className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-neutral-50 flex items-center justify-between text-xs font-semibold text-neutral-700 hover:text-blinkit-dark transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <LifeBuoy className="w-4 h-4 text-neutral-400 shrink-0" />
                    {item.label}
                  </span>
                  <ChevronRight className="w-4 h-4 text-neutral-300" />
                </button>
              ))}
            </div>
          </div>

          {/* Quick options */}
          <div className="bg-white rounded-2xl border border-blinkit-border p-2 shadow-sm space-y-1">
            <button
              onClick={() => showToast("Blinkit Clone app link copied to clipboard!")}
              className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-neutral-50 flex items-center justify-between text-xs font-semibold text-neutral-700 hover:text-blinkit-dark transition-colors"
            >
              <span className="flex items-center gap-2">
                <Share2 className="w-4 h-4 text-neutral-400" />
                Share App
              </span>
              <ChevronRight className="w-4 h-4 text-neutral-300" />
            </button>
            <button
              onClick={() => showToast("Opening refund & cancellation policy")}
              className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-neutral-50 flex items-center justify-between text-xs font-semibold text-neutral-700 hover:text-blinkit-dark transition-colors"
            >
              <span className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-neutral-400" />
                Refund Policies
              </span>
              <ChevronRight className="w-4 h-4 text-neutral-300" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
