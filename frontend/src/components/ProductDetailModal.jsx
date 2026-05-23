import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Zap,
  ShieldCheck,
  RefreshCw,
  Plus,
  Minus,
  ChevronDown,
  Heart,
  Search,
  Share2,
  ChevronRight,
  Star
} from "lucide-react";
import { useCart } from "../context/CartContext";
import { useApp } from "../context/AppContext";
import { products } from "../data/mockData";
import ProductCard from "./ProductCard";

// Helper to resolve detailed dynamic highlights based on product category
const getProductSpecs = (product) => {
  const name = product.name.toLowerCase();
  let specs = {
    spec1: { label: "Chilled", value: "Chilled", icon: "❄️", color: "text-blue-600" },
    spec2: { label: "Flavour", value: "Original" },
    spec3: { label: "Shelf Life", value: "90 days" }
  };

  if (name.includes("sprite") || name.includes("lime") || name.includes("lemon")) {
    specs.spec1 = { label: "Chilled", value: "Chilled", icon: "❄️", color: "text-blue-600" };
    specs.spec2 = { label: "Flavour", value: "Lime" };
    specs.spec3 = { label: "Shelf Life", value: "120 days" };
  } else if (name.includes("cola") || name.includes("coke") || name.includes("drink")) {
    specs.spec1 = { label: "Chilled", value: "Chilled", icon: "❄️", color: "text-blue-600" };
    specs.spec2 = { label: "Flavour", value: name.includes("cherry") ? "Cherry" : "Cola" };
    specs.spec3 = { label: "Shelf Life", value: "180 days" };
  } else if (name.includes("milk") || name.includes("butter") || name.includes("cheese") || name.includes("paneer") || name.includes("curd")) {
    specs.spec1 = { label: "Chilled", value: "Chilled", icon: "❄️", color: "text-blue-600" };
    specs.spec2 = { label: "Type", value: name.includes("butter") ? "Salted" : "Fresh" };
    specs.spec3 = { label: "Shelf Life", value: name.includes("milk") ? "3 days" : "10 days" };
  } else if (name.includes("bread")) {
    specs.spec1 = { label: "Fresh", value: "Freshly baked", icon: "🍞", color: "text-amber-600" };
    specs.spec2 = { label: "Type", value: "Whole Wheat" };
    specs.spec3 = { label: "Shelf Life", value: "5 days" };
  } else if (name.includes("chocolate") || name.includes("silk") || name.includes("oreo") || name.includes("chips") || name.includes("munchies")) {
    specs.spec1 = { label: "Sweet", value: "Sweet tooth", icon: "🍫", color: "text-purple-600" };
    specs.spec2 = { label: "Type", value: "Snacks" };
    specs.spec3 = { label: "Shelf Life", value: "270 days" };
  } else if (product.categoryId === "fruits-veg" || name.includes("apple") || name.includes("banana") || name.includes("tomato") || name.includes("potato") || name.includes("onion")) {
    specs.spec1 = { label: "Organic", value: "100% Organic", icon: "🌿", color: "text-green-600" };
    specs.spec2 = { label: "Source", value: "Farm Fresh" };
    specs.spec3 = { label: "Shelf Life", value: "7 days" };
  }
  return specs;
};

// Helper to determine product brand
const getProductBrand = (product) => {
  const name = product.name;
  const firstWord = name.split(" ")[0];
  const brandMap = {
    "Sprite": "Sprite",
    "Amul": "Amul",
    "Cadbury": "Cadbury",
    "Tropicana": "Tropicana",
    "Mi": "Xiaomi",
    "Apple": "Apple",
    "boAt": "boAt",
    "Red": "Red Bull",
    "Coca-Cola": "Coca-Cola",
    "Pepsi": "Pepsi",
    "Lay's": "Lay's",
    "Haldiram's": "Haldiram's"
  };
  return brandMap[firstWord] || firstWord || "Blinkit";
};

// Helper to generate rating information
const getProductRating = (product) => {
  if (product.name.toLowerCase().includes("sprite")) {
    return { rating: "4.6", ratingCount: "1.4 lac" };
  }
  let code = 0;
  for (let i = 0; i < product.id.length; i++) {
    code += product.id.charCodeAt(i);
  }
  const rating = (4.2 + (code % 8) / 10).toFixed(1);
  const ratingCount = `${(10 + (code % 90))}k`;
  return { rating, ratingCount };
};

// Helper to identify veg vs non-veg items
const isVegProduct = (product) => {
  const name = product.name.toLowerCase();
  if (name.includes("egg") || name.includes("chicken") || name.includes("meat") || name.includes("fish")) {
    return false;
  }
  return true;
};

export default function ProductDetailModal({ product, onClose }) {
  if (!product) return null;

  const { cartItems, addToCart, removeFromCart, cartCount, cartTotal } = useCart();
  const { setIsCartOpen } = useApp();

  const [currentProduct, setCurrentProduct] = useState(product);

  // Sync state if product changes from parent context
  useEffect(() => {
    setCurrentProduct(product);
  }, [product]);

  const cartItem = cartItems.find((item) => item.product.id === currentProduct.id);
  const quantity = cartItem ? cartItem.quantity : 0;

  const discount = currentProduct.originalPrice && currentProduct.originalPrice > currentProduct.price
    ? Math.round(((currentProduct.originalPrice - currentProduct.price) / currentProduct.originalPrice) * 100)
    : 0;

  const specs = getProductSpecs(currentProduct);
  const brandName = getProductBrand(currentProduct);
  const ratingInfo = getProductRating(currentProduct);
  const isVeg = isVegProduct(currentProduct);

  const similarProducts = products
    .filter((p) => p.categoryId === currentProduct.categoryId && p.id !== currentProduct.id)
    .slice(0, 6);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-end lg:items-center justify-center p-0 lg:p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm"
        />

        {/* Modal Sheet Container */}
        <motion.div
          initial={{ y: "100%", opacity: 0.5 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "100%", opacity: 0.5 }}
          transition={{ type: "spring", damping: 25, stiffness: 220 }}
          className="relative bg-white w-full lg:max-w-3xl rounded-t-[2.5rem] lg:rounded-2xl h-[95vh] lg:h-auto lg:max-h-[85vh] overflow-hidden z-10 flex flex-col shadow-2xl select-none"
        >
          {/* Mobile View Layout (lg:hidden) */}
          <div className="lg:hidden flex flex-col h-full overflow-hidden bg-[#F4F6FA] relative text-left">
            {/* Scrollable Content wrapper */}
            <div className="flex-1 overflow-y-auto no-scrollbar pb-36">
              {/* Product Image Box (White top banner) */}
              <div className="relative bg-white pt-14 pb-8 px-4 flex flex-col items-center justify-center rounded-b-[2.5rem] shadow-sm border-b border-neutral-100">
                
                {/* Overlay Action Buttons */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
                  <button
                    onClick={onClose}
                    className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-md border border-neutral-100 active:scale-90 transition-transform"
                    aria-label="Close details"
                  >
                    <ChevronDown className="w-6 h-6 text-neutral-800" />
                  </button>

                  <div className="flex items-center gap-2.5">
                    <button className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-md border border-neutral-100 active:scale-90 transition-transform">
                      <Heart className="w-5 h-5 text-neutral-800" />
                    </button>
                    <button className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-md border border-neutral-100 active:scale-90 transition-transform">
                      <Search className="w-5 h-5 text-neutral-800" />
                    </button>
                    <button className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-md border border-neutral-100 active:scale-90 transition-transform">
                      <Share2 className="w-5 h-5 text-neutral-800" />
                    </button>
                  </div>
                </div>

                {/* Product Image display with dynamic badge */}
                <div className="w-52 h-52 flex items-center justify-center my-2 relative">
                  {discount > 0 && (
                    <span className="absolute top-0 left-0 bg-indigo-600 text-white text-[9px] font-black px-1.5 py-0.5 rounded shadow">
                      {discount}% OFF
                    </span>
                  )}
                  <img
                    src={currentProduct.image}
                    alt={currentProduct.name}
                    className="object-contain max-h-full max-w-full hover:scale-105 transition-transform duration-300"
                  />
                </div>

                {/* Dot Carousel Indicators */}
                <div className="flex gap-1.5 justify-center mt-4">
                  <span className="w-1.5 h-1.5 rounded-full bg-neutral-800" />
                  <span className="w-1.5 h-1.5 rounded-full bg-neutral-300" />
                  <span className="w-1.5 h-1.5 rounded-full bg-neutral-300" />
                  <span className="w-1.5 h-1.5 rounded-full bg-neutral-300" />
                  <span className="w-1.5 h-1.5 rounded-full bg-neutral-300" />
                  <span className="w-1.5 h-1.5 rounded-full bg-neutral-300" />
                </div>

                {/* Veg / Non-Veg Indicator badge */}
                <div className="absolute bottom-4 right-4">
                  <div className={`w-5 h-5 border ${isVeg ? 'border-green-600' : 'border-red-600'} flex items-center justify-center p-0.5 bg-white rounded`}>
                    <div className={`w-2.5 h-2.5 rounded-full ${isVeg ? 'bg-green-600' : 'bg-red-600'}`} />
                  </div>
                </div>
              </div>

              {/* Scrollable details container */}
              <div className="px-4 py-4 space-y-3.5">
                
                {/* Horizontal Highlights slider */}
                <div className="flex gap-2.5 overflow-x-auto no-scrollbar pb-1">
                  
                  {/* Card 1: Chilled / Organic Badge */}
                  <div className="bg-white rounded-2xl p-3 border border-neutral-100 flex flex-col justify-between min-w-[100px] h-20 shadow-sm shrink-0">
                    <span className="text-base leading-none">{specs.spec1.icon}</span>
                    <span className={`text-[12px] font-black leading-none mt-auto ${specs.spec1.color || 'text-neutral-800'}`}>
                      {specs.spec1.value}
                    </span>
                  </div>

                  {/* Card 2: Flavour */}
                  <div className="bg-white rounded-2xl p-3 border border-neutral-100 flex flex-col justify-between min-w-[100px] h-20 shadow-sm shrink-0">
                    <span className="text-[10px] text-neutral-400 font-bold leading-none">{specs.spec2.label}</span>
                    <span className="text-[12px] text-neutral-800 font-black leading-none mt-auto">
                      {specs.spec2.value}
                    </span>
                  </div>

                  {/* Card 3: Shelf Life */}
                  <div className="bg-white rounded-2xl p-3 border border-neutral-100 flex flex-col justify-between min-w-[100px] h-20 shadow-sm shrink-0">
                    <span className="text-[10px] text-neutral-400 font-bold leading-none">{specs.spec3.label}</span>
                    <span className="text-[12px] text-neutral-800 font-black leading-none mt-auto">
                      {specs.spec3.value}
                    </span>
                  </div>

                  {/* Card 4: View Details trigger */}
                  <button
                    onClick={() => {
                      const descEl = document.getElementById("mobile-product-desc");
                      if (descEl) descEl.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="bg-[#F0FAF0] border border-green-600/20 rounded-2xl p-3 flex items-center justify-center min-w-[95px] h-20 shadow-sm shrink-0 active:scale-95 transition-transform"
                  >
                    <span className="text-xs text-blinkit-green font-black leading-tight text-center">
                      View<br />details
                    </span>
                  </button>
                </div>

                {/* Main Product Info Card */}
                <div className="bg-white rounded-3xl p-4 shadow-sm border border-neutral-100/40 flex flex-col gap-2">
                  
                  {/* Delivery & Rating Header */}
                  <div className="flex items-center gap-3 text-[11px] text-neutral-500 font-bold leading-none">
                    <div className="flex items-center gap-1">
                      <div className="w-3.5 h-3.5 rounded-full border-2 border-neutral-400 flex items-center justify-center relative shrink-0">
                        <div className="absolute top-[1.5px] left-[4.5px] w-[1.5px] h-[4px] bg-neutral-400 origin-bottom transform rotate-45" />
                        <div className="absolute top-[1.5px] left-[4.5px] w-[4px] h-[1.5px] bg-neutral-400 origin-left" />
                      </div>
                      <span>{currentProduct.timeToDeliver || "23 mins"}</span>
                    </div>

                    <div className="w-1 h-1 rounded-full bg-neutral-300" />

                    <div className="flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      <span className="text-neutral-800 font-extrabold">{ratingInfo.rating}</span>
                      <span className="text-neutral-400 font-bold">({ratingInfo.ratingCount})</span>
                    </div>
                  </div>

                  <h1 className="text-[17px] font-black text-neutral-900 leading-snug mt-1">
                    {currentProduct.name}
                  </h1>

                  <p className="text-[13px] font-black text-neutral-400 leading-none">
                    {currentProduct.weight}
                  </p>

                  <div className="flex items-baseline gap-2 mt-2 leading-none">
                    <span className="text-xl font-black text-neutral-900">₹{currentProduct.price}</span>
                    {discount > 0 && (
                      <span className="text-xs text-neutral-400 line-through font-extrabold">
                        MRP ₹{currentProduct.originalPrice}
                      </span>
                    )}
                  </div>
                </div>

                {/* Brand Page Link */}
                <div className="bg-white rounded-3xl p-3 shadow-sm border border-neutral-100/40 flex items-center justify-between active:bg-neutral-50/50 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 border border-neutral-200/50 rounded-2xl overflow-hidden flex items-center justify-center p-1.5 bg-neutral-50 shrink-0">
                      <span className="text-xs font-black text-blinkit-green uppercase tracking-tighter">
                        {brandName.substring(0, 3)}
                      </span>
                    </div>
                    <div className="text-left">
                      <h4 className="text-[13px] font-black text-neutral-800 leading-tight">{brandName}</h4>
                      <p className="text-[11px] text-neutral-400 font-bold leading-tight mt-0.5">Explore all products</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-neutral-400" />
                </div>

                {/* Policy Assurance */}
                <div className="bg-white rounded-3xl p-3.5 shadow-sm border border-neutral-100/40 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-neutral-100 flex items-center justify-center text-neutral-600 shrink-0">
                      <RefreshCw className="w-4.5 h-4.5" />
                    </div>
                    <span className="text-[12px] font-extrabold text-neutral-800 leading-none">
                      72 hours only replacement
                    </span>
                  </div>
                  <ChevronRight className="w-5 h-5 text-neutral-400" />
                </div>

                {/* Detailed descriptions */}
                <div id="mobile-product-desc" className="bg-white rounded-3xl p-4 shadow-sm border border-neutral-100/40 space-y-4">
                  <div>
                    <h4 className="font-extrabold text-neutral-800 text-[11px] uppercase tracking-wider">
                      Product Description
                    </h4>
                    <p className="text-neutral-500 mt-1.5 text-[13px] leading-relaxed font-semibold">
                      {currentProduct.description}
                    </p>
                  </div>

                  {currentProduct.nutritionalInfo && (
                    <div className="border-t border-neutral-50 pt-3">
                      <h4 className="font-extrabold text-neutral-800 text-[11px] uppercase tracking-wider">
                        Nutritional Value
                      </h4>
                      <p className="text-neutral-500 mt-1.5 text-[13px] leading-relaxed font-semibold italic font-sans">
                        {currentProduct.nutritionalInfo}
                      </p>
                    </div>
                  )}

                  {currentProduct.manufacturerInfo && (
                    <div className="border-t border-neutral-50 pt-3">
                      <h4 className="font-extrabold text-neutral-800 text-[11px] uppercase tracking-wider">
                        Manufacturer Details
                      </h4>
                      <p className="text-neutral-400 mt-1.5 text-[11px] leading-normal font-medium">
                        {currentProduct.manufacturerInfo}
                      </p>
                    </div>
                  )}
                </div>

                {/* Similar Products */}
                {similarProducts.length > 0 && (
                  <div className="space-y-3 pt-2">
                    <h3 className="font-black text-neutral-900 text-[15px] px-1">
                      Similar products
                    </h3>
                    <div className="flex overflow-x-auto gap-3 pb-2 px-1 no-scrollbar scroll-smooth">
                      {similarProducts.map((simProd) => (
                        <div key={simProd.id} className="w-[145px] shrink-0">
                          <ProductCard
                            product={simProd}
                            onOpenDetails={(p) => {
                              setCurrentProduct(p);
                              // Scroll details view back to top
                              const container = document.querySelector(".overflow-y-auto");
                              if (container) {
                                container.scrollTo({ top: 0, behavior: "smooth" });
                              }
                            }}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Floating Oval View Cart Bar */}
            {cartCount > 0 && (
              <button
                onClick={() => {
                  onClose();
                  setIsCartOpen(true);
                }}
                className="absolute bottom-24 left-4 right-4 z-40 bg-[#1c7811] text-white p-3 rounded-full flex items-center justify-between shadow-xl border border-green-800/30 active:scale-[0.99] transition-transform select-none"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-white rounded-full overflow-hidden flex items-center justify-center p-1 shadow-inner shrink-0">
                    <img
                      src={cartItems[cartItems.length - 1].product.image}
                      alt="cart items thumb"
                      className="object-contain max-h-full max-w-full rounded"
                    />
                  </div>
                  <div className="text-left">
                    <p className="text-[13px] font-black text-white leading-none">View cart</p>
                    <p className="text-[10px] font-bold text-green-200/90 mt-0.5 leading-none">
                      {cartCount} item{cartCount > 1 ? "s" : ""}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-black text-white">₹{cartTotal}</span>
                  <ChevronRight className="w-4 h-4 text-white" />
                </div>
              </button>
            )}

            {/* Sticky Mobile Bottom Action Bar */}
            <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-neutral-100 px-4 py-3 pb-safe-bottom flex items-center justify-between z-30 shrink-0 shadow-[0_-4px_16px_rgba(0,0,0,0.04)]">
              <div className="flex flex-col text-left">
                <span className="text-[11px] font-black text-neutral-400 leading-none">{currentProduct.weight}</span>
                <div className="flex items-center gap-1.5 mt-1 leading-none">
                  <span className="text-[16px] font-black text-neutral-950">₹{currentProduct.price}</span>
                  {discount > 0 && (
                    <span className="text-[11px] text-neutral-400 line-through font-extrabold">
                      MRP ₹{currentProduct.originalPrice}
                    </span>
                  )}
                </div>
                <span className="text-[9px] text-neutral-400 font-bold mt-1 leading-none">Inclusive of all taxes</span>
              </div>

              {quantity > 0 ? (
                <div className="flex items-center bg-[#1c7811] text-white rounded-xl h-11 shadow-sm overflow-hidden select-none px-1">
                  <button
                    onClick={() => removeFromCart(currentProduct.id)}
                    className="px-4 hover:bg-green-800/20 h-full transition-colors flex items-center justify-center active:scale-90"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-4 h-4 stroke-[3px]" />
                  </button>
                  <span className="text-sm font-black px-2.5 text-center min-w-[28px]">{quantity}</span>
                  <button
                    onClick={() => addToCart(currentProduct)}
                    className="px-4 hover:bg-green-800/20 h-full transition-colors flex items-center justify-center active:scale-90"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-4 h-4 stroke-[3px]" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => addToCart(currentProduct)}
                  className="bg-[#1c7811] hover:bg-green-800 text-white font-extrabold text-[14px] px-10 py-3 rounded-xl transition-all shadow-md active:scale-95 shadow-green-100"
                >
                  Add to cart
                </button>
              )}
            </div>
          </div>

          {/* Desktop View Layout (hidden lg:flex) */}
          <div className="hidden lg:flex flex-col w-full overflow-y-auto max-h-[85vh] text-left">
            {/* Desktop Header */}
            <div className="sticky top-0 right-0 bg-white p-4 flex justify-between items-center border-b border-neutral-100 z-20 shrink-0">
              <h3 className="font-extrabold text-blinkit-dark text-base lg:text-lg">Product Details</h3>
              <button
                onClick={onClose}
                className="p-1.5 rounded-full hover:bg-neutral-100 transition-colors text-blinkit-dark"
                aria-label="Close details"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Desktop Body Content */}
            <div className="flex flex-col lg:flex-row gap-6 p-5">
              
              {/* Desktop Left Column: Image & Delivery */}
              <div className="flex-1 flex flex-col items-center">
                <div className="w-full aspect-square max-h-[300px] flex items-center justify-center bg-neutral-50 rounded-2xl p-4 border border-neutral-100 relative">
                  {discount > 0 && (
                    <span className="absolute top-4 left-4 bg-indigo-600 text-white text-xs font-black px-2 py-0.5 rounded-md shadow">
                      {discount}% OFF
                    </span>
                  )}
                  <img
                    src={currentProduct.image}
                    alt={currentProduct.name}
                    className="object-contain max-h-full max-w-full hover:scale-105 transition-transform duration-300"
                  />
                </div>

                {/* Delivery Badge */}
                <div className="flex items-center gap-2 mt-4 bg-blinkit-yellowLight text-blinkit-yellow border border-amber-200 px-4 py-2.5 rounded-xl w-full justify-center">
                  <Zap className="w-5 h-5 text-blinkit-green fill-blinkit-green" />
                  <span className="text-xs font-black text-neutral-800 tracking-wider uppercase">
                    Superfast Delivery in {currentProduct.timeToDeliver || "8 Mins"}
                  </span>
                </div>
              </div>

              {/* Desktop Right Column: Descriptions & Cart */}
              <div className="flex-1 flex flex-col">
                <h2 className="text-xl lg:text-2xl font-black text-blinkit-dark leading-tight">
                  {currentProduct.name}
                </h2>
                <p className="text-sm font-semibold text-blinkit-gray mt-1.5">{currentProduct.weight}</p>

                {/* Action details */}
                <div className="flex items-center justify-between border-y border-neutral-100 py-4 my-4">
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-black text-blinkit-dark">₹{currentProduct.price}</span>
                    {discount > 0 && (
                      <span className="text-sm text-blinkit-gray line-through font-semibold">
                        ₹{currentProduct.originalPrice}
                      </span>
                    )}
                  </div>

                  {quantity > 0 ? (
                    <div className="flex items-center bg-blinkit-green text-white rounded-xl h-10 border border-blinkit-green shadow-sm overflow-hidden select-none px-1">
                      <button
                        onClick={() => removeFromCart(currentProduct.id)}
                        className="px-3 hover:bg-blinkit-greenHover h-full transition-colors flex items-center justify-center"
                      >
                        <Minus className="w-4 h-4 stroke-[3px]" />
                      </button>
                      <span className="text-sm font-black px-2 text-center min-w-[28px]">{quantity}</span>
                      <button
                        onClick={() => addToCart(currentProduct)}
                        className="px-3 hover:bg-blinkit-greenHover h-full transition-colors flex items-center justify-center"
                      >
                        <Plus className="w-4 h-4 stroke-[3px]" />
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => addToCart(currentProduct)}
                      className="bg-blinkit-green hover:bg-blinkit-greenHover text-white font-extrabold text-sm px-6 py-2.5 rounded-xl transition-colors shadow shadow-green-200/50"
                    >
                      ADD TO CART
                    </button>
                  )}
                </div>

                {/* Descriptions specs */}
                <div className="space-y-4 text-blinkit-dark text-sm">
                  <div>
                    <h4 className="font-extrabold text-neutral-800 text-sm uppercase tracking-wide">
                      Product Description
                    </h4>
                    <p className="text-neutral-600 mt-1 leading-relaxed">{currentProduct.description}</p>
                  </div>

                  {currentProduct.nutritionalInfo && (
                    <div>
                      <h4 className="font-extrabold text-neutral-800 text-sm uppercase tracking-wide">
                        Nutritional Value
                      </h4>
                      <p className="text-neutral-600 mt-1 leading-relaxed italic">
                        {currentProduct.nutritionalInfo}
                      </p>
                    </div>
                  )}

                  {currentProduct.manufacturerInfo && (
                    <div>
                      <h4 className="font-extrabold text-neutral-800 text-sm uppercase tracking-wide">
                        Manufacturer Details
                      </h4>
                      <p className="text-neutral-500 mt-1 text-xs leading-normal">
                        {currentProduct.manufacturerInfo}
                      </p>
                    </div>
                  )}
                </div>

                {/* Assurances */}
                <div className="grid grid-cols-3 gap-2.5 border-t border-neutral-100 pt-5 mt-5">
                  <div className="flex flex-col items-center text-center p-2 rounded-xl bg-neutral-50 border border-neutral-100/50">
                    <ShieldCheck className="w-5 h-5 text-blinkit-green" />
                    <span className="text-[10px] font-bold text-neutral-700 mt-1">100% Genuine</span>
                  </div>
                  <div className="flex flex-col items-center text-center p-2 rounded-xl bg-neutral-50 border border-neutral-100/50">
                    <Zap className="w-5 h-5 text-blinkit-green" />
                    <span className="text-[10px] font-bold text-neutral-700 mt-1">Superfast Del</span>
                  </div>
                  <div className="flex flex-col items-center text-center p-2 rounded-xl bg-neutral-50 border border-neutral-100/50">
                    <RefreshCw className="w-5 h-5 text-blinkit-green" />
                    <span className="text-[10px] font-bold text-neutral-700 mt-1">Easy Return</span>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
