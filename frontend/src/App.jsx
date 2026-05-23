import React from "react";
import { HashRouter, Routes, Route, Navigate } from "react-router-dom";
import { AppProvider } from "./context/AppContext";
import { CartProvider } from "./context/CartContext";
import RootLayout from "./layouts/RootLayout";
import Home from "./pages/Home";
import Categories from "./pages/Categories";
import ProductListing from "./pages/ProductListing";
import Search from "./pages/Search";
import Cart from "./pages/Cart";
import Profile from "./pages/Profile";
import Print from "./pages/Print";
import Wallet from "./pages/Wallet";

export default function App() {
  return (
    <AppProvider>
      <CartProvider>
        <HashRouter>
          <Routes>
            <Route path="/" element={<RootLayout />}>
              <Route index element={<Home />} />
              <Route path="categories" element={<Categories />} />
              <Route path="product-listing" element={<ProductListing />} />
              <Route path="search" element={<Search />} />
              <Route path="cart" element={<Cart />} />
              <Route path="profile" element={<Profile />} />
              <Route path="print" element={<Print />} />
              <Route path="wallet" element={<Wallet />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
          </Routes>
        </HashRouter>
      </CartProvider>
    </AppProvider>
  );
}
