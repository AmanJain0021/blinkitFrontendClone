import React, { useState } from "react";
import { useCart } from "../context/CartContext";
import { useApp } from "../context/AppContext";
import { ShoppingCart, MapPin, Tag, Trash2, ChevronRight, Plus, Minus, ArrowRight, ShieldCheck, Check, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

export default function Cart() {
  const {
    cartItems,
    cartCount,
    addToCart,
    removeFromCart,
    updateQuantity,
    cartSubtotal,
    cartOriginalSubtotal,
    cartSavings,
    deliveryFee,
    handlingFee,
    couponCode,
    setCouponCode,
    couponDiscount,
    cartTotal,
    clearCart,
  } = useCart();

  const { selectedLocation, user, setIsLoginModalOpen } = useApp();

  const [inputCoupon, setInputCoupon] = useState("");
  const [couponError, setCouponError] = useState("");
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    const cleanCoupon = inputCoupon.trim().toUpperCase();
    if (cleanCoupon === "BLINKNEW") {
      setCouponCode(cleanCoupon);
      setCouponError("");
    } else {
      setCouponError("Invalid coupon. Try 'BLINKNEW'");
    }
  };

  const handleRemoveCoupon = () => {
    setCouponCode("");
    setInputCoupon("");
  };

  const handleCheckout = () => {
    if (!user) {
      setIsLoginModalOpen(true);
      return;
    }
    setCheckoutSuccess(true);
    setTimeout(() => {
      clearCart();
      setCheckoutSuccess(false);
    }, 3000);
  };

  if (checkoutSuccess) {
    return (
      <div className="max-w-md mx-auto px-4 py-16 text-center select-none">
        <div className="w-20 h-20 bg-blinkit-green rounded-full flex items-center justify-center text-white mx-auto mb-6 animate-bounce shadow-lg shadow-green-100">
          <Check className="w-10 h-10 stroke-[3px]" />
        </div>
        <h3 className="text-2xl font-black text-blinkit-green">Order Placed Successfully!</h3>
        <p className="text-sm font-semibold text-neutral-700 mt-2 leading-relaxed">
          Your items will be delivered at your address in <span className="text-blinkit-green font-black">9 minutes</span>!
        </p>
        <div className="flex items-center gap-2 bg-blinkit-yellowLight text-neutral-800 border border-amber-200 px-4 py-2.5 rounded-xl mt-6 justify-center">
          <Sparkles className="w-4 h-4 text-amber-500 fill-amber-500" />
          <span className="text-xs font-black">A rider is moving to the store...</span>
        </div>
        <Link
          to="/"
          className="inline-block bg-blinkit-green hover:bg-blinkit-greenHover text-white font-extrabold text-sm px-6 py-3 rounded-xl mt-8 transition-colors shadow-md shadow-green-100"
        >
          Back to Shopping
        </Link>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="max-w-md mx-auto px-4 py-16 text-center select-none">
        <div className="w-24 h-24 bg-neutral-50 rounded-full flex items-center justify-center text-neutral-300 mx-auto mb-4 border border-neutral-100">
          <ShoppingCart className="w-12 h-12" />
        </div>
        <h4 className="font-extrabold text-blinkit-dark text-lg">Your cart is empty</h4>
        <p className="text-xs text-blinkit-gray mt-1.5 leading-relaxed font-semibold">
          Add daily necessities, cold drinks, snacks or bread to get superfast 9-min delivery!
        </p>
        <Link
          to="/"
          className="inline-block bg-blinkit-green hover:bg-blinkit-greenHover text-white font-extrabold text-sm px-6 py-3 rounded-xl mt-6 transition-colors shadow-md shadow-green-100"
        >
          Browse Products
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-4 space-y-4 select-none">
      <h1 className="font-black text-blinkit-dark text-lg sm:text-xl lg:text-2xl px-1">Checkout</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* Items List (Left Column) */}
        <div className="md:col-span-2 space-y-4">
          {/* Location details */}
          <div className="bg-white rounded-2xl border border-blinkit-border p-4 shadow-sm flex items-start gap-3">
            <MapPin className="w-5 h-5 text-blinkit-green shrink-0 mt-0.5" />
            <div>
              <h3 className="text-xs font-black text-neutral-400 uppercase tracking-wider">Delivery Location</h3>
              <p className="text-sm font-extrabold text-blinkit-dark mt-1 leading-snug">{selectedLocation.name}</p>
              <p className="text-xs text-blinkit-gray mt-0.5 leading-relaxed">{selectedLocation.address}</p>
            </div>
          </div>

          {/* Cart Items Card */}
          <div className="bg-white rounded-2xl border border-blinkit-border shadow-sm overflow-hidden">
            <div className="px-4 py-3.5 border-b border-neutral-100 flex justify-between items-center">
              <span className="text-xs font-black text-neutral-400 uppercase tracking-wider">Basket Items</span>
              <button
                onClick={clearCart}
                className="text-[10px] font-black text-red-500 hover:text-red-700 flex items-center gap-1"
              >
                <Trash2 className="w-3.5 h-3.5" /> Clear Cart
              </button>
            </div>
            <div className="divide-y divide-neutral-100">
              {cartItems.map((item) => (
                <div key={item.product.id} className="p-4 flex gap-3.5 items-center">
                  <div className="w-12 h-12 rounded-lg bg-neutral-50 border border-neutral-100 flex items-center justify-center p-1 shrink-0">
                    <img src={item.product.image} alt={item.product.name} className="object-contain max-h-full max-w-full" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h5 className="text-xs font-bold text-blinkit-dark truncate">{item.product.name}</h5>
                    <p className="text-[10px] text-blinkit-gray font-medium mt-0.5">{item.product.weight}</p>
                    <div className="flex items-center gap-1.5 mt-1">
                      <span className="text-xs font-extrabold text-blinkit-dark">₹{item.product.price}</span>
                      {item.product.originalPrice > item.product.price && (
                        <span className="text-[10px] text-blinkit-gray line-through">₹{item.product.originalPrice}</span>
                      )}
                    </div>
                  </div>
                  {/* Quantity adjustment */}
                  <div className="flex items-center bg-blinkit-green text-white rounded-lg h-7 border border-blinkit-green shadow-sm overflow-hidden shrink-0 select-none">
                    <button
                      onClick={() => removeFromCart(item.product.id)}
                      className="px-1.5 hover:bg-blinkit-greenHover h-full transition-colors flex items-center justify-center"
                    >
                      <Minus className="w-3 h-3 stroke-[3px]" />
                    </button>
                    <span className="text-xs font-black px-1.5 text-center min-w-[16px]">{item.quantity}</span>
                    <button
                      onClick={() => addToCart(item.product)}
                      className="px-1.5 hover:bg-blinkit-greenHover h-full transition-colors flex items-center justify-center"
                    >
                      <Plus className="w-3 h-3 stroke-[3px]" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Pricing & Checkout Panel (Right Column) */}
        <div className="space-y-4">
          {/* Coupon */}
          <div className="bg-white rounded-2xl border border-blinkit-border p-4 shadow-sm space-y-3">
            <h3 className="text-xs font-black text-neutral-400 uppercase tracking-wider">Offers & Coupons</h3>
            {couponCode ? (
              <div className="bg-blinkit-greenLight border border-green-200 text-blinkit-green px-3 py-2.5 rounded-xl flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Tag className="w-4 h-4 shrink-0" />
                  <div>
                    <p className="text-xs font-extrabold leading-none">Applied: {couponCode}</p>
                    <p className="text-[9px] text-green-700 font-bold mt-1">Saved ₹{couponDiscount}</p>
                  </div>
                </div>
                <button onClick={handleRemoveCoupon} className="text-xs font-black text-red-600 hover:text-red-800">
                  Remove
                </button>
              </div>
            ) : (
              <form onSubmit={handleApplyCoupon} className="flex gap-2">
                <input
                  type="text"
                  placeholder="Promo Code (BLINKNEW)"
                  value={inputCoupon}
                  onChange={(e) => {
                    setInputCoupon(e.target.value);
                    setCouponError("");
                  }}
                  className="flex-1 bg-neutral-50 text-xs font-bold text-blinkit-dark pl-3 pr-2 py-2 rounded-xl border border-neutral-200 focus:border-blinkit-green focus:outline-none transition-all"
                />
                <button
                  type="submit"
                  disabled={!inputCoupon.trim()}
                  className={`text-xs font-extrabold px-3 py-2 rounded-xl transition-colors ${
                    inputCoupon.trim()
                      ? "bg-blinkit-green hover:bg-blinkit-greenHover text-white"
                      : "bg-neutral-100 text-neutral-400 cursor-not-allowed"
                  }`}
                >
                  Apply
                </button>
              </form>
            )}
            {couponError && <p className="text-red-500 text-[10px] font-semibold mt-1">{couponError}</p>}
            {!couponCode && (
              <p className="text-[10px] text-neutral-400 font-semibold italic text-center">
                Use code "BLINKNEW" for 20% discount (up to ₹50)
              </p>
            )}
          </div>

          {/* Pricing summary */}
          <div className="bg-white rounded-2xl border border-blinkit-border p-4 shadow-sm space-y-3">
            <h3 className="text-xs font-black text-neutral-400 uppercase tracking-wider border-b border-neutral-50 pb-2">Bill Summary</h3>
            <div className="flex justify-between items-center text-xs text-neutral-600 font-semibold">
              <span>Items Total</span>
              <span className="font-extrabold text-blinkit-dark">₹{cartSubtotal}</span>
            </div>
            <div className="flex justify-between items-center text-xs text-neutral-600 font-semibold">
              <span>Delivery Charge</span>
              <span className="font-bold text-blinkit-dark">
                {deliveryFee === 0 ? <span className="text-blinkit-green font-extrabold">FREE</span> : `₹${deliveryFee}`}
              </span>
            </div>
            <div className="flex justify-between items-center text-xs text-neutral-600 font-semibold">
              <span>Handling Fee</span>
              <span className="font-bold text-blinkit-dark">₹{handlingFee}</span>
            </div>
            {couponDiscount > 0 && (
              <div className="flex justify-between items-center text-xs text-blinkit-green font-extrabold">
                <span>Coupon Discount</span>
                <span>-₹{couponDiscount}</span>
              </div>
            )}
            <div className="border-t border-neutral-100 pt-3 flex justify-between items-center text-sm font-black text-blinkit-dark">
              <span>Grand Total</span>
              <span className="text-base text-blinkit-green">₹{cartTotal}</span>
            </div>

            {cartSavings > 0 && (
              <div className="bg-blinkit-yellowLight text-amber-800 text-[10px] font-black rounded-lg py-2 px-3 text-center mt-2">
                Saved ₹{cartSavings + couponDiscount} on this order!
              </div>
            )}
          </div>

          {/* Place order CTA */}
          <button
            onClick={handleCheckout}
            className="w-full bg-blinkit-green hover:bg-blinkit-greenHover text-white p-4 rounded-2xl flex items-center justify-between transition-colors font-bold shadow-lg shadow-green-100 group animate-yellow-glow"
          >
            <div className="flex flex-col text-left">
              <span className="text-sm font-black">₹{cartTotal}</span>
              <span className="text-[9px] text-green-200 font-semibold">TOTAL DUE</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-sm font-black">
                {user ? "Confirm Order" : "Login to Pay"}
              </span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
