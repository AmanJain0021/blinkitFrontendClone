import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useApp } from "../context/AppContext";
import { useCart } from "../context/CartContext";
import {
  Search,
  ShoppingCart,
  User,
  MapPin,
  ChevronDown,
  Clock,
  LogOut,
  Mic,
  Sparkles,
  Sofa,
  Gift,
  Globe,
  Umbrella,
  Headphones,
  ShoppingBag,
  Smile,
  TrendingUp
} from "lucide-react";

export default function Navbar() {
  const {
    selectedLocation,
    locations,
    setSelectedLocation,
    searchQuery,
    setSearchQuery,
    user,
    setIsLoginModalOpen,
    setIsCartOpen,
    isLocationSelectorOpen,
    setIsLocationSelectorOpen,
    logoutUser,
    activeMobileTab,
    setActiveMobileTab,
  } = useApp();

  const { cartCount, cartTotal } = useCart();
  const navigate = useNavigate();
  const location = useLocation();

  const handleSearchFocus = () => {
    if (location.pathname !== "/search") {
      navigate("/search");
    }
  };

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    if (location.pathname !== "/search") {
      navigate("/search");
    }
  };

  const mobileTabs = [
    { id: "All", name: "All", icon: ShoppingBag },
    { id: "Vacations", name: "Vacations", icon: Umbrella },
    { id: "Electronics", name: "Electronics", icon: Headphones },
    { id: "Beauty", name: "Beauty", icon: Sparkles },
    { id: "Decor", name: "Decor", icon: Sofa },
    { id: "Kids", name: "Kids", icon: Smile },
    { id: "Gifting", name: "Gifting", icon: Gift },
    { id: "Imported", name: "Imported", icon: Globe },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 bg-white border-b border-blinkit-border shadow-header">
        {/* Desktop Navbar */}
        <div className="hidden lg:flex items-center justify-between max-w-7xl mx-auto px-4 py-3 gap-6">
          {/* Logo */}
          <Link to="/" className="flex items-center shrink-0">
            <span className="text-3xl font-extrabold tracking-tight select-none">
              <span className="text-blinkit-yellow">blink</span>
              <span className="text-blinkit-green">it</span>
            </span>
          </Link>

          {/* Location Selector */}
          <div className="relative shrink-0">
            <button
              onClick={() => setIsLocationSelectorOpen(!isLocationSelectorOpen)}
              className="flex flex-col text-left group"
            >
              <span className="text-xs font-extrabold text-blinkit-dark flex items-center gap-1">
                Delivering in 9 mins
              </span>
              <span className="text-sm text-blinkit-gray flex items-center gap-0.5 max-w-[200px] truncate font-medium">
                {selectedLocation.name}
                <ChevronDown className="w-4 h-4 text-blinkit-green transition-transform duration-200 group-hover:translate-y-0.5" />
              </span>
            </button>

            {isLocationSelectorOpen && (
              <div className="absolute top-full left-0 mt-2 w-80 bg-white rounded-xl shadow-xl border border-blinkit-border py-2 z-50">
                <div className="px-4 py-2 border-b border-blinkit-border">
                  <h3 className="font-bold text-blinkit-dark text-sm">Select Delivery Location</h3>
                </div>
                <div className="max-h-60 overflow-y-auto custom-scrollbar">
                  {locations.map((loc) => (
                    <button
                      key={loc.id}
                      onClick={() => setSelectedLocation(loc)}
                      className={`w-full text-left px-4 py-3 hover:bg-neutral-50 flex items-start gap-2.5 transition-colors ${
                        selectedLocation.id === loc.id ? "bg-blinkit-yellowLight" : ""
                      }`}
                    >
                      <MapPin className="w-5 h-5 text-blinkit-green shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-semibold text-blinkit-dark">{loc.name}</p>
                        <p className="text-xs text-blinkit-gray leading-tight mt-0.5">{loc.address}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-2xl relative">
            <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
              <Search className="w-5 h-5 text-blinkit-gray" />
            </div>
            <input
              type="text"
              placeholder='Search "milk", "bread", "banana" or "chips"...'
              value={searchQuery}
              onChange={handleSearchChange}
              onFocus={handleSearchFocus}
              className="w-full bg-neutral-50 hover:bg-neutral-100 focus:bg-white text-sm text-blinkit-dark pl-11 pr-4 py-3 rounded-xl border border-neutral-200 focus:border-blinkit-green focus:outline-none transition-all"
            />
          </div>

          {/* Right Action buttons */}
          <div className="flex items-center gap-6 shrink-0">
            {user ? (
              <div className="relative group">
                <button className="flex items-center gap-2 text-blinkit-dark font-semibold hover:text-blinkit-green">
                  <User className="w-5 h-5" />
                  <span>{user.name}</span>
                </button>
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-blinkit-border py-1 hidden group-hover:block z-50">
                  <Link to="/profile" className="block px-4 py-2 text-sm text-blinkit-dark hover:bg-neutral-50">
                    My Account
                  </Link>
                  <button
                    onClick={logoutUser}
                    className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
                  >
                    <LogOut className="w-4 h-4" />
                    Logout
                  </button>
                </div>
              </div>
            ) : (
              <button
                onClick={() => setIsLoginModalOpen(true)}
                className="text-blinkit-dark font-extrabold hover:text-blinkit-green text-base"
              >
                Login
              </button>
            )}

            {/* Cart Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="bg-blinkit-green hover:bg-blinkit-greenHover text-white px-4 py-3 rounded-xl flex items-center gap-3 transition-colors font-bold shadow-md hover:shadow-lg animate-yellow-glow"
            >
              <div className="flex items-center gap-1.5">
                <ShoppingCart className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="bg-blinkit-yellow text-blinkit-dark text-xs font-black px-1.5 py-0.5 rounded-full shrink-0 min-w-[20px] text-center">
                    {cartCount}
                  </span>
                )}
              </div>
              <div className="border-l border-green-600/50 pl-3 text-left">
                {cartCount > 0 ? (
                  <>
                    <p className="text-[10px] uppercase font-bold text-green-200 leading-none">My Cart</p>
                    <p className="text-sm font-extrabold leading-none mt-0.5">₹{cartTotal}</p>
                  </>
                ) : (
                  <span className="text-sm">My Cart</span>
                )}
              </div>
            </button>
          </div>
        </div>

        {/* Mobile Header */}
        {(() => {
          const tabThemes = {
            All: {
              gradient: "from-[#8C6715] via-[#A68025] to-[#785918]",
              textColor: "text-white",
              subtextColor: "text-white/80",
              chevronColor: "text-white",
              placeholder: 'Search "gift bag"',
              tabTextActive: "text-white font-extrabold",
              tabTextInactive: "text-white/70",
              indicatorBg: "bg-white",
              walletBgClass: "bg-black/20 border border-white/10 text-white",
              profileBgClass: "bg-black/20 border border-white/10 text-white"
            },
            Vacations: {
              gradient: "from-[#82D9FF] via-[#BBEBFF] to-[#ECF9FF]",
              textColor: "text-[#0F3047]",
              subtextColor: "text-[#2B5672]",
              chevronColor: "text-[#0F3047]",
              placeholder: 'Search "travel essentials"',
              tabTextActive: "text-[#0F3047]",
              tabTextInactive: "text-[#2B5672]/80",
              indicatorBg: "bg-[#0F3047]"
            },
            Electronics: {
              gradient: "from-[#FFECA7] via-[#FFF3C3] to-[#FFFBEB]",
              textColor: "text-[#5C4505]",
              subtextColor: "text-[#83630A]",
              chevronColor: "text-[#5C4505]",
              placeholder: 'Search "kitchen appliances"',
              tabTextActive: "text-[#5C4505]",
              tabTextInactive: "text-[#83630A]/80",
              indicatorBg: "bg-[#5C4505]"
            },
            Beauty: {
              gradient: "from-[#F7C8FF] via-[#FAD6FF] to-[#FFF0FF]",
              textColor: "text-[#4A0E4E]",
              subtextColor: "text-[#75267B]",
              chevronColor: "text-[#4A0E4E]",
              placeholder: 'Search "lipstick", "perfume", "skincare"...',
              tabTextActive: "text-[#4A0E4E]",
              tabTextInactive: "text-[#75267B]/80",
              indicatorBg: "bg-[#4A0E4E]"
            },
            Decor: {
              gradient: "from-[#F5C7B0] via-[#FBDBCB] to-[#FFF5F0]",
              textColor: "text-[#5E3219]",
              subtextColor: "text-[#874A27]",
              chevronColor: "text-[#5E3219]",
              placeholder: 'Search "decorative lamp"',
              tabTextActive: "text-[#5E3219]",
              tabTextInactive: "text-[#874A27]/80",
              indicatorBg: "bg-[#5E3219]"
            },
            Kids: {
              gradient: "from-[#B5E5FF] via-[#D8F2FF] to-[#F2FAFF]",
              textColor: "text-[#0B3C58]",
              subtextColor: "text-[#1C5D85]",
              chevronColor: "text-[#0B3C58]",
              placeholder: 'Search "baby bottle steriliser"',
              tabTextActive: "text-[#0B3C58]",
              tabTextInactive: "text-[#1C5D85]/80",
              indicatorBg: "bg-[#0B3C58]"
            },
            Gifting: {
              gradient: "from-[#FFDE99] via-[#FFF0CD] to-[#FFFDF5]",
              textColor: "text-[#634205]",
              subtextColor: "text-[#8D5F0D]",
              chevronColor: "text-[#634205]",
              placeholder: 'Search "jewellery"',
              tabTextActive: "text-[#634205]",
              tabTextInactive: "text-[#8D5F0D]/80",
              indicatorBg: "bg-[#634205]"
            },
            Imported: {
              gradient: "from-[#E2E8F0] via-[#EDF2F7] to-[#F7FAFC]",
              textColor: "text-[#334155]",
              subtextColor: "text-[#475569]",
              chevronColor: "text-[#334155]",
              placeholder: 'Search "imported chocolates", "chips"...',
              tabTextActive: "text-[#334155]",
              tabTextInactive: "text-[#475569]/80",
              indicatorBg: "bg-[#334155]"
            }
          };

          const theme = tabThemes[activeMobileTab] || tabThemes.All;

          return (
            <div className="relative flex lg:hidden flex-col px-4 pt-4 pb-2.5 shadow-md overflow-hidden bg-white">
              {/* Background gradient animated via Framer Motion */}
              <AnimatePresence>
                <motion.div
                  key={activeMobileTab}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45, ease: "easeInOut" }}
                  className={`absolute inset-0 bg-gradient-to-b ${theme.gradient}`}
                />
              </AnimatePresence>

              {/* Main Content Wrapper (relative z-10 to sit above background) */}
              <div className="relative z-10 flex flex-col gap-3">
                {/* Top Line: Delivery Speed, Location & Wallet/Profile */}
              <div className="flex items-center justify-between">
                {/* Delivery Details */}
                <div className="flex flex-col text-left">
                  <span className={`text-[11px] font-black uppercase tracking-wider ${theme.subtextColor} leading-none transition-colors duration-300`}>
                    Blinkit in
                  </span>
                  <button
                    onClick={() => setIsLocationSelectorOpen(true)}
                    className="flex items-center gap-1.5 mt-0.5 text-left active:opacity-80 transition-opacity"
                  >
                    <span className={`text-2xl font-black font-sans leading-none tracking-tight ${theme.textColor} transition-colors duration-300`}>
                      18 minutes
                    </span>
                    {activeMobileTab === "All" && (
                      <span className="flex items-center gap-1 bg-white/20 border border-white/25 px-2 py-0.5 rounded-full text-[9px] font-black text-white tracking-wide uppercase leading-none select-none">
                        <TrendingUp className="w-3 h-3 text-white shrink-0" />
                        High demand
                      </span>
                    )}
                  </button>
                  <button
                    onClick={() => setIsLocationSelectorOpen(true)}
                    className="flex items-center gap-0.5 mt-1 text-left active:opacity-80 transition-opacity"
                  >
                    <span className={`text-[12px] font-black max-w-[200px] truncate leading-none ${theme.textColor} transition-colors duration-300`}>
                      {selectedLocation.name}
                    </span>
                    <ChevronDown className={`w-3.5 h-3.5 shrink-0 ${theme.chevronColor} transition-colors duration-300`} />
                  </button>
                </div>

                {/* Wallet & Profile */}
                <div className="flex items-center gap-2">
                  {/* Wallet Pill */}
                  <Link to="/wallet" className={`flex items-center gap-1.5 px-2.5 py-1 rounded-xl shadow-sm select-none transition-all duration-300 hover:opacity-80 active:scale-95 ${theme.walletBgClass || "bg-white border border-neutral-200/40 text-neutral-800"}`}>
                    <div className="bg-[#4CAF50] px-1 py-0.5 rounded text-[8px] font-black text-white leading-none shadow-sm flex items-center justify-center min-w-[15px]">
                      ₹
                    </div>
                    <span className="text-xs font-black tracking-wide">₹0</span>
                  </Link>

                  {/* Profile Button */}
                  {user ? (
                    <Link
                      to="/profile"
                      className={`w-8.5 h-8.5 rounded-full flex items-center justify-center active:scale-95 transition-all duration-300 shadow-sm ${theme.profileBgClass || "bg-white border border-neutral-200/45 text-neutral-800 hover:bg-neutral-50"}`}
                    >
                      <User className="w-4.5 h-4.5" />
                    </Link>
                  ) : (
                    <button
                      onClick={() => setIsLoginModalOpen(true)}
                      className={`w-8.5 h-8.5 rounded-full flex items-center justify-center active:scale-95 transition-all duration-300 shadow-sm ${theme.profileBgClass || "bg-white border border-neutral-200/45 text-neutral-800 hover:bg-neutral-50"}`}
                    >
                      <User className="w-4.5 h-4.5" />
                    </button>
                  )}
                </div>
              </div>

              {/* Search Bar Line with Microphone */}
              <div className="relative w-full shadow-sm rounded-xl" onClick={handleSearchFocus}>
                <div className="absolute inset-y-0 left-3.5 flex items-center pointer-events-none">
                  <Search className="w-4.5 h-4.5 text-neutral-400" />
                </div>
                <input
                  type="text"
                  readOnly={location.pathname !== "/search"}
                  placeholder={theme.placeholder}
                  value={searchQuery}
                  onChange={handleSearchChange}
                  className="w-full bg-white border border-neutral-100 rounded-xl py-2.5 pl-11 pr-12 text-[13px] focus:outline-none text-blinkit-dark font-semibold placeholder:text-neutral-400 shadow-inner"
                />
                {/* Microphone Icon with Left Border */}
                <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center gap-2">
                  <div className="h-4 w-[1px] bg-neutral-200" />
                  <button 
                    type="button" 
                    onClick={(e) => {
                      e.stopPropagation();
                      alert("Voice search is not implemented in this demo.");
                    }}
                    className="text-neutral-600 hover:text-blinkit-green active:scale-90 transition-transform p-0.5"
                  >
                    <Mic className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Horizontal Category Tab Scroll */}
              <div className="flex overflow-x-auto gap-4 pt-1 pb-0.5 no-scrollbar scroll-smooth">
                {mobileTabs.map((tab) => {
                  const TabIcon = tab.icon;
                  const isActive = activeMobileTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => {
                        setActiveMobileTab(tab.id);
                        if (location.pathname !== "/") {
                          navigate("/");
                        }
                      }}
                      className="flex flex-col items-center justify-center shrink-0 relative pb-1.5 group"
                    >
                      <div className={`p-1.5 rounded-xl transition-all duration-200 ${isActive ? 'bg-black/5' : 'group-hover:bg-black/5'}`}>
                        <TabIcon className={`w-5 h-5 transition-transform duration-200 ${isActive ? 'scale-110 ' + theme.tabTextActive : theme.tabTextInactive}`} />
                      </div>
                      <span className={`text-[11px] mt-0.5 font-extrabold tracking-tight transition-all duration-200 ${isActive ? 'scale-105 ' + theme.tabTextActive : theme.tabTextInactive}`}>
                        {tab.name}
                      </span>
                      
                      {isActive && (
                        <motion.div 
                          layoutId="mobileTabIndicator"
                          className={`absolute bottom-0 left-0 right-0 h-[3px] rounded-full transition-colors duration-300 ${theme.indicatorBg}`} 
                        />
                      )}
                    </button>
                  );
                 })}
              </div>
            </div>
          </div>
          );
        })()}
      </header>

      {/* Mobile Location Bottom Drawer */}
      {isLocationSelectorOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-black/60 flex items-end">
          <div
            className="fixed inset-0"
            onClick={() => setIsLocationSelectorOpen(false)}
          />
          <div className="relative w-full bg-white rounded-t-2xl max-h-[80vh] overflow-y-auto flex flex-col z-10 animate-slide-up shadow-2xl">
            <div className="w-12 h-1.5 bg-neutral-300 rounded-full mx-auto my-3 shrink-0" />
            <div className="px-4 pb-4 border-b border-blinkit-border flex justify-between items-center shrink-0">
              <h3 className="font-extrabold text-blinkit-dark text-lg">Change Address</h3>
              <button
                onClick={() => setIsLocationSelectorOpen(false)}
                className="text-blinkit-green font-bold text-sm"
              >
                Close
              </button>
            </div>
            <div className="py-2 overflow-y-auto">
              {locations.map((loc) => (
                <button
                  key={loc.id}
                  onClick={() => setSelectedLocation(loc)}
                  className={`w-full text-left px-5 py-4 border-b border-neutral-50 flex items-start gap-3 transition-colors ${
                    selectedLocation.id === loc.id ? "bg-blinkit-yellowLight" : ""
                  }`}
                >
                  <MapPin className="w-5 h-5 text-blinkit-green shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-extrabold text-blinkit-dark">{loc.name}</p>
                    <p className="text-xs text-blinkit-gray leading-normal mt-1">{loc.address}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
