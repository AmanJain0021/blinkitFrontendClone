import React, { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    const saved = localStorage.getItem("blinkit_cart");
    return saved ? JSON.parse(saved) : [];
  });
  const [couponCode, setCouponCode] = useState("");
  const [toastMessage, setToastMessage] = useState(null);

  useEffect(() => {
    localStorage.setItem("blinkit_cart", JSON.stringify(cartItems));
  }, [cartItems]);

  const showToast = (message) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 2500);
  };

  const addToCart = (product) => {
    setCartItems((prevItems) => {
      const existing = prevItems.find((item) => item.product.id === product.id);
      if (existing) {
        showToast(`Increased quantity of ${product.name}`);
        return prevItems.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      showToast(`Added ${product.name} to cart`);
      return [...prevItems, { product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId) => {
    setCartItems((prevItems) => {
      const existing = prevItems.find((item) => item.product.id === productId);
      if (!existing) return prevItems;

      if (existing.quantity === 1) {
        showToast(`Removed ${existing.product.name} from cart`);
        return prevItems.filter((item) => item.product.id !== productId);
      }

      showToast(`Decreased quantity of ${existing.product.name}`);
      return prevItems.map((item) =>
        item.product.id === productId
          ? { ...item, quantity: item.quantity - 1 }
          : item
      );
    });
  };

  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      const existing = cartItems.find((item) => item.product.id === productId);
      if (existing) showToast(`Removed ${existing.product.name} from cart`);
      setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
    } else {
      setCartItems((prev) =>
        prev.map((item) =>
          item.product.id === productId ? { ...item, quantity } : item
        )
      );
    }
  };

  const clearCart = () => {
    setCartItems([]);
    setCouponCode("");
    showToast("Cart cleared");
  };

  // Calculations
  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  
  const cartSubtotal = cartItems.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0
  );

  const cartOriginalSubtotal = cartItems.reduce(
    (acc, item) => acc + (item.product.originalPrice || item.product.price) * item.quantity,
    0
  );

  const cartSavings = cartOriginalSubtotal - cartSubtotal;

  // Blinkit typical fees:
  // Delivery Fee: ₹15 (free above ₹199)
  // Handling Fee: ₹4
  const deliveryFee = cartSubtotal > 199 || cartSubtotal === 0 ? 0 : 15;
  const handlingFee = cartSubtotal === 0 ? 0 : 4;
  
  // Coupon deduction
  let couponDiscount = 0;
  if (couponCode.toUpperCase() === "BLINKNEW") {
    couponDiscount = Math.min(50, Math.floor(cartSubtotal * 0.2)); // 20% off up to ₹50
  } else if (couponCode.toUpperCase() === "FREEDEL") {
    couponDiscount = 0; // Handled dynamically in total if needed, or flat discount
  }

  const cartTotal = Math.max(0, cartSubtotal + deliveryFee + handlingFee - couponDiscount);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartCount,
        cartSubtotal,
        cartOriginalSubtotal,
        cartSavings,
        deliveryFee,
        handlingFee,
        couponCode,
        setCouponCode,
        couponDiscount,
        cartTotal,
        toastMessage,
        showToast,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
