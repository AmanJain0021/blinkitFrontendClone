import React, { useState } from "react";
import { useCart } from "../context/CartContext";
import { Plus, Minus, Zap } from "lucide-react";

export default function ProductCard({ product, onOpenDetails }) {
  const { cartItems, addToCart, removeFromCart } = useCart();
  
  const cartItem = cartItems.find((item) => item.product.id === product.id);
  const quantity = cartItem ? cartItem.quantity : 0;

  const discount = product.originalPrice && product.originalPrice > product.price
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div className="bg-white rounded-xl border border-neutral-100 hover:border-neutral-200 shadow-card hover:shadow-md transition-all duration-200 flex flex-col p-2.5 relative group w-[155px] sm:w-[170px] md:w-[185px] shrink-0 select-none">
      {/* Discount Badge */}
      {discount > 0 && (
        <span className="absolute top-2.5 left-2.5 z-10 bg-indigo-600 text-white text-[9px] font-black px-1.5 py-0.5 rounded-md shadow-sm">
          {discount}% OFF
        </span>
      )}

      {/* Product Image */}
      <div 
        onClick={() => onOpenDetails(product)}
        className="w-full h-24 sm:h-28 flex items-center justify-center cursor-pointer overflow-hidden rounded-lg bg-neutral-50 mb-2 relative"
      >
        <img
          src={product.image}
          alt={product.name}
          className="object-contain max-h-full max-w-full group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
      </div>

      {/* Delivery Speed */}
      <div className="flex items-center gap-0.5 bg-neutral-100/60 rounded px-1.5 py-0.5 w-fit mb-1.5 shrink-0">
        <Zap className="w-3 h-3 text-amber-500 fill-amber-500" />
        <span className="text-[9px] font-black text-neutral-700 tracking-wide uppercase">
          {product.timeToDeliver || "9 MINS"}
        </span>
      </div>

      {/* Product Name */}
      <h4 
        onClick={() => onOpenDetails(product)}
        className="text-[12px] sm:text-xs font-bold text-blinkit-dark line-clamp-2 h-8 leading-snug cursor-pointer hover:text-blinkit-green hover:underline decoration-1 decoration-blinkit-green"
      >
        {product.name}
      </h4>

      {/* Weight */}
      <p className="text-[10px] text-blinkit-gray font-medium mt-1 mb-2">
        {product.weight}
      </p>

      {/* Footer (Price & Add Button) */}
      <div className="mt-auto flex items-center justify-between gap-1">
        <div className="flex flex-col">
          <span className="text-sm font-extrabold text-blinkit-dark leading-tight">
            ₹{product.price}
          </span>
          {discount > 0 && (
            <span className="text-[10px] text-blinkit-gray line-through leading-none">
              ₹{product.originalPrice}
            </span>
          )}
        </div>

        {/* Counter or ADD Button */}
        {quantity > 0 ? (
          <div className="flex items-center bg-blinkit-green text-white rounded-lg h-[30px] sm:h-8 border border-blinkit-green shadow-sm overflow-hidden shrink-0 select-none">
            <button
              onClick={() => removeFromCart(product.id)}
              className="px-2 hover:bg-blinkit-greenHover h-full transition-colors flex items-center justify-center"
              aria-label="Decrease quantity"
            >
              <Minus className="w-3 h-3 sm:w-3.5 sm:h-3.5 stroke-[3px]" />
            </button>
            <span className="text-xs sm:text-sm font-black px-1 text-center min-w-[20px]">
              {quantity}
            </span>
            <button
              onClick={() => addToCart(product)}
              className="px-2 hover:bg-blinkit-greenHover h-full transition-colors flex items-center justify-center"
              aria-label="Increase quantity"
            >
              <Plus className="w-3 h-3 sm:w-3.5 sm:h-3.5 stroke-[3px]" />
            </button>
          </div>
        ) : (
          <button
            onClick={() => addToCart(product)}
            className="border border-blinkit-green hover:bg-blinkit-greenLight text-blinkit-green font-extrabold text-xs sm:text-sm px-4 py-1 sm:py-1.5 rounded-lg h-[30px] sm:h-8 flex items-center justify-center transition-colors bg-white shadow-sm"
          >
            ADD
          </button>
        )}
      </div>
    </div>
  );
}
