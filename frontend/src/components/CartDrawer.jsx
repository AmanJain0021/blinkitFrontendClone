import React, { useState } from "react";
import { useCart } from "../context/CartContext";
import { useApp } from "../context/AppContext";
import { X, ShoppingBag, MapPin, ChevronRight, Plus, Minus, Tag, Check, ArrowRight, Sparkles } from "lucide-react";

export default function CartDrawer() {
  const {
    cartItems,
    cartCount,
    addToCart,
    removeFromCart,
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

  const {
    isCartOpen,
    setIsCartOpen,
    selectedLocation,
    user,
    setIsLoginModalOpen,
  } = useApp();

  const [inputCoupon, setInputCoupon] = useState("");
  const [couponError, setCouponError] = useState("");
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);

  if (!isCartOpen) return null;

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    const cleanCoupon = inputCoupon.trim().toUpperCase();
    if (cleanCoupon === "BLINKNEW") {
      setCouponCode(cleanCoupon);
      setCouponError("");
    } else {
      setCouponError("Invalid coupon code. Try 'BLINKNEW'");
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
    // Simulate payment and checkout
    setCheckoutSuccess(true);
    setTimeout(() => {
      clearCart();
      setCheckoutSuccess(false);
      setIsCartOpen(false);
    }, 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm"
        onClick={() => setIsCartOpen(false)}
      />

      {/* Drawer Panel */}
      <div className="relative bg-white w-full sm:max-w-[420px] h-full shadow-2xl flex flex-col z-10 animate-slide-left select-none">
        {/* Header */}
        <div className="p-4 border-b border-blinkit-border flex justify-between items-center shrink-0">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-blinkit-green" />
            <h3 className="font-extrabold text-blinkit-dark text-lg">My Cart</h3>
            <span className="bg-neutral-100 text-blinkit-gray text-xs font-bold px-2 py-0.5 rounded-full">
              {cartCount} items
            </span>
          </div>
          <button
            onClick={() => setIsCartOpen(false)}
            className="p-1.5 rounded-full hover:bg-neutral-100 transition-colors text-blinkit-dark"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {checkoutSuccess ? (
          /* Success Screen */
          <div className="flex-1 flex flex-col items-center justify-center p-6 text-center bg-blinkit-greenLight/20">
            <div className="w-20 h-20 bg-blinkit-green rounded-full flex items-center justify-center text-white mb-6 animate-bounce shadow-lg shadow-green-100">
              <Check className="w-10 h-10 stroke-[3px]" />
            </div>
            <h3 className="text-2xl font-black text-blinkit-green">Order Confirmed!</h3>
            <p className="text-sm font-semibold text-neutral-700 mt-2 max-w-xs leading-relaxed">
              Hurray! Your order from Blinkit is placed and packing. It will arrive at your address in <span className="text-blinkit-green font-extrabold">9 minutes</span>!
            </p>
            <div className="flex items-center gap-1.5 bg-blinkit-yellowLight text-neutral-800 border border-amber-200 px-4 py-2 rounded-xl mt-6">
              <Sparkles className="w-4 h-4 text-amber-500 fill-amber-500" />
              <span className="text-xs font-black">Preparing fresh order packaging...</span>
            </div>
          </div>
        ) : cartItems.length === 0 ? (
          /* Empty Cart State */
          <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
            <div className="w-24 h-24 bg-neutral-50 rounded-full flex items-center justify-center text-neutral-300 mb-4 border border-neutral-100">
              <ShoppingBag className="w-12 h-12" />
            </div>
            <h4 className="font-extrabold text-blinkit-dark text-lg">Your cart is empty</h4>
            <p className="text-xs text-blinkit-gray max-w-[240px] mt-1.5 leading-relaxed font-semibold">
              Fill it with fresh fruits, cold beverages, dairy essentials, and munchies!
            </p>
            <button
              onClick={() => setIsCartOpen(false)}
              className="bg-blinkit-green hover:bg-blinkit-greenHover text-white font-extrabold text-sm px-6 py-2.5 rounded-xl mt-5 shadow-md shadow-green-100 transition-colors"
            >
              Start Shopping
            </button>
          </div>
        ) : (
          /* Cart Items & Summary Panel */
          <>
            {/* Delivery address header */}
            <div className="bg-neutral-50 p-4 border-b border-blinkit-border flex items-start gap-3 shrink-0">
              <MapPin className="w-5 h-5 text-blinkit-green shrink-0 mt-0.5" />
              <div>
                <p className="text-[11px] uppercase font-bold text-blinkit-gray leading-none">Delivering To</p>
                <p className="text-sm font-extrabold text-blinkit-dark mt-1 leading-tight">
                  {selectedLocation.name}
                </p>
                <p className="text-[11px] text-blinkit-gray mt-0.5 line-clamp-1 leading-normal">
                  {selectedLocation.address}
                </p>
              </div>
            </div>

            {/* Scrollable Items list */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar bg-neutral-50/50">
              <div className="bg-white rounded-2xl border border-blinkit-border shadow-sm overflow-hidden">
                <div className="px-4 py-3 border-b border-neutral-100">
                  <h4 className="text-xs font-black text-neutral-400 uppercase tracking-wider">Items in Basket</h4>
                </div>
                <div className="divide-y divide-neutral-100">
                  {cartItems.map((item) => (
                    <div key={item.product.id} className="p-4 flex gap-3.5 items-center">
                      {/* Image */}
                      <div className="w-12 h-12 rounded-lg bg-neutral-50 border border-neutral-100 flex items-center justify-center p-1 shrink-0">
                        <img src={item.product.image} alt={item.product.name} className="object-contain max-h-full max-w-full" />
                      </div>
                      {/* Description */}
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
                      {/* Counter */}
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

              {/* Coupon Code Section */}
              <div className="bg-white rounded-2xl border border-blinkit-border p-4 shadow-sm">
                <h4 className="text-xs font-black text-neutral-400 uppercase tracking-wider mb-2.5">Offers & Coupons</h4>
                {couponCode ? (
                  <div className="bg-blinkit-greenLight border border-green-200 text-blinkit-green px-3.5 py-3 rounded-xl flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Tag className="w-4 h-4" />
                      <div>
                        <p className="text-xs font-extrabold">Code Applied: {couponCode}</p>
                        <p className="text-[10px] text-green-700 font-semibold mt-0.5">Saved ₹{couponDiscount} on this order</p>
                      </div>
                    </div>
                    <button
                      onClick={handleRemoveCoupon}
                      className="text-xs font-black text-red-600 hover:text-red-800"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleApplyCoupon} className="flex gap-2">
                    <div className="relative flex-1">
                      <input
                        type="text"
                        placeholder="Enter Promo Code (e.g. BLINKNEW)"
                        value={inputCoupon}
                        onChange={(e) => {
                          setInputCoupon(e.target.value);
                          setCouponError("");
                        }}
                        className="w-full bg-neutral-50 text-xs font-bold text-blinkit-dark pl-3 pr-4 py-2.5 rounded-xl border border-neutral-200 focus:border-blinkit-green focus:outline-none transition-all placeholder:font-semibold"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={!inputCoupon.trim()}
                      className={`text-xs font-extrabold px-4 py-2.5 rounded-xl transition-colors ${
                        inputCoupon.trim()
                          ? "bg-blinkit-green hover:bg-blinkit-greenHover text-white"
                          : "bg-neutral-100 text-neutral-400 cursor-not-allowed"
                      }`}
                    >
                      Apply
                    </button>
                  </form>
                )}
                {couponError && <p className="text-red-500 text-[10px] font-semibold mt-1 px-1">{couponError}</p>}
                {!couponCode && (
                  <div className="mt-2.5 bg-neutral-50 px-3 py-2 rounded-lg border border-neutral-100 flex items-center justify-between text-[11px] text-blinkit-dark font-semibold">
                    <span className="flex items-center gap-1.5"><Tag className="w-3.5 h-3.5 text-blinkit-yellow" /> Use code "BLINKNEW" for 20% off</span>
                  </div>
                )}
              </div>

              {/* Bill Details */}
              <div className="bg-white rounded-2xl border border-blinkit-border p-4 shadow-sm space-y-3">
                <h4 className="text-xs font-black text-neutral-400 uppercase tracking-wider mb-1">Bill Summary</h4>
                
                <div className="flex justify-between items-center text-xs text-neutral-600 font-semibold">
                  <span>Item Total</span>
                  <div className="flex items-center gap-1">
                    {cartOriginalSubtotal > cartSubtotal && (
                      <span className="line-through text-neutral-400">₹{cartOriginalSubtotal}</span>
                    )}
                    <span className="font-extrabold text-blinkit-dark">₹{cartSubtotal}</span>
                  </div>
                </div>

                <div className="flex justify-between items-center text-xs text-neutral-600 font-semibold">
                  <span>Delivery Charge</span>
                  <span className="font-bold text-blinkit-dark">
                    {deliveryFee === 0 ? <span className="text-blinkit-green font-extrabold">FREE</span> : `₹${deliveryFee}`}
                  </span>
                </div>

                <div className="flex justify-between items-center text-xs text-neutral-600 font-semibold">
                  <span>Handling Charge</span>
                  <span className="font-bold text-blinkit-dark">₹{handlingFee}</span>
                </div>

                {couponDiscount > 0 && (
                  <div className="flex justify-between items-center text-xs text-blinkit-green font-extrabold">
                    <span>Coupon Discount</span>
                    <span>-₹{couponDiscount}</span>
                  </div>
                )}

                <div className="border-t border-dashed border-neutral-200 pt-3 flex justify-between items-center text-sm text-blinkit-dark font-black">
                  <span>Grand Total</span>
                  <span className="text-base text-blinkit-green">₹{cartTotal}</span>
                </div>

                {cartSavings > 0 && (
                  <div className="bg-blinkit-yellowLight text-amber-800 text-[10px] font-black rounded-lg py-2 px-3 flex items-center justify-between mt-2">
                    <span>Your total savings on this order</span>
                    <span>₹{cartSavings + couponDiscount}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Bottom Checkout Action button */}
            <div className="p-4 border-t border-blinkit-border bg-white shadow-mobile-nav shrink-0">
              <button
                onClick={handleCheckout}
                className="w-full bg-blinkit-green hover:bg-blinkit-greenHover text-white p-4 rounded-2xl flex items-center justify-between transition-colors font-bold shadow-lg shadow-green-100 group animate-yellow-glow"
              >
                <div className="flex flex-col text-left">
                  <span className="text-sm font-black">₹{cartTotal}</span>
                  <span className="text-[10px] text-green-200 font-semibold">TOTAL • Bill Details</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-sm font-black">
                    {user ? "Place Order" : "Login to Checkout"}
                  </span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </div>
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
