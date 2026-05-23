import React, { useState, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { categories, products } from "../data/mockData";
import ProductCard from "../components/ProductCard";
import ProductDetailModal from "../components/ProductDetailModal";
import { ChevronRight, ArrowUpDown, SlidersHorizontal, ArrowLeft } from "lucide-react";

export default function ProductListing() {
  const [searchParams] = useSearchParams();
  const catId = searchParams.get("id") || "fruits-veg";

  const currentCategory = categories.find((c) => c.id === catId) || categories[0];
  const [detailProduct, setDetailProduct] = useState(null);
  
  const [sortBy, setSortBy] = useState("popular"); // popular, price-low, price-high
  const [priceFilter, setPriceFilter] = useState("all"); // all, under-50, 50-150, above-150
  
  // Filter and Sort products
  const getFilteredAndSortedProducts = () => {
    let result = products.filter((p) => p.categoryId === catId);

    // Apply Price filter
    if (priceFilter === "under-50") {
      result = result.filter((p) => p.price < 50);
    } else if (priceFilter === "50-150") {
      result = result.filter((p) => p.price >= 50 && p.price <= 150);
    } else if (priceFilter === "above-150") {
      result = result.filter((p) => p.price > 150);
    }

    // Apply sorting
    if (sortBy === "price-low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-high") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === "popular") {
      result.sort((a, b) => b.rating - a.rating); // Sort by highest rating as mock popularity
    }

    return result;
  };

  const listItems = getFilteredAndSortedProducts();

  return (
    <div className="max-w-7xl mx-auto px-4 py-4 space-y-4 select-none">
      {/* Breadcrumbs / Back button */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Link to="/" className="p-2 hover:bg-neutral-100 rounded-full text-blinkit-dark transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div className="flex items-center gap-1 text-xs text-blinkit-gray font-semibold">
            <Link to="/" className="hover:underline">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link to="/categories" className="hover:underline">Categories</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-blinkit-dark font-extrabold">{currentCategory.name}</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Filters Sidebar (Desktop) */}
        <aside className="hidden lg:block w-64 shrink-0 bg-white border border-blinkit-border rounded-2xl p-5 h-fit shadow-sm space-y-6">
          <div>
            <h3 className="font-extrabold text-blinkit-dark text-sm uppercase tracking-wider flex items-center gap-2 mb-3">
              <ArrowUpDown className="w-4 h-4 text-blinkit-green" />
              Sort By
            </h3>
            <div className="space-y-2">
              {[
                { id: "popular", label: "Popularity" },
                { id: "price-low", label: "Price: Low to High" },
                { id: "price-high", label: "Price: High to Low" }
              ].map((opt) => (
                <label key={opt.id} className="flex items-center gap-2.5 cursor-pointer text-sm font-semibold text-neutral-600 hover:text-blinkit-dark select-none">
                  <input
                    type="radio"
                    name="sortBy"
                    checked={sortBy === opt.id}
                    onChange={() => setSortBy(opt.id)}
                    className="accent-blinkit-green w-4 h-4"
                  />
                  <span>{opt.label}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="border-t border-neutral-100 pt-5">
            <h3 className="font-extrabold text-blinkit-dark text-sm uppercase tracking-wider flex items-center gap-2 mb-3">
              <SlidersHorizontal className="w-4 h-4 text-blinkit-green" />
              Price Range
            </h3>
            <div className="space-y-2">
              {[
                { id: "all", label: "All Prices" },
                { id: "under-50", label: "Under ₹50" },
                { id: "50-150", label: "₹50 to ₹150" },
                { id: "above-150", label: "Above ₹150" }
              ].map((opt) => (
                <label key={opt.id} className="flex items-center gap-2.5 cursor-pointer text-sm font-semibold text-neutral-600 hover:text-blinkit-dark select-none">
                  <input
                    type="radio"
                    name="priceFilter"
                    checked={priceFilter === opt.id}
                    onChange={() => setPriceFilter(opt.id)}
                    className="accent-blinkit-green w-4 h-4"
                  />
                  <span>{opt.label}</span>
                </label>
              ))}
            </div>
          </div>
        </aside>

        {/* Mobile Filters Horizontal Drawer Bar */}
        <div className="lg:hidden flex items-center gap-2 overflow-x-auto no-scrollbar shrink-0">
          <div className="flex items-center gap-1 text-[11px] font-black text-neutral-400 uppercase tracking-wide px-1 shrink-0">
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Filters</span>
          </div>
          {/* Sorting */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-white border border-neutral-200 rounded-lg text-xs font-bold px-2.5 py-1.5 focus:outline-none focus:border-blinkit-green"
          >
            <option value="popular">Popularity</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
          </select>
          {/* Price Filters */}
          <select
            value={priceFilter}
            onChange={(e) => setPriceFilter(e.target.value)}
            className="bg-white border border-neutral-200 rounded-lg text-xs font-bold px-2.5 py-1.5 focus:outline-none focus:border-blinkit-green"
          >
            <option value="all">All Prices</option>
            <option value="under-50">Under ₹50</option>
            <option value="50-150">₹50 to ₹150</option>
            <option value="above-150">Above ₹150</option>
          </select>
        </div>

        {/* Product listing items grid */}
        <div className="flex-1 bg-white border border-blinkit-border rounded-2xl p-4 sm:p-6 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h1 className="font-extrabold text-blinkit-dark text-lg sm:text-xl md:text-2xl">
              {currentCategory.name}
            </h1>
            <span className="text-xs text-blinkit-gray font-semibold">
              Showing {listItems.length} products
            </span>
          </div>

          {listItems.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-4 justify-items-center">
              {listItems.map((prod) => (
                <ProductCard
                  key={prod.id}
                  product={prod}
                  onOpenDetails={setDetailProduct}
                />
              ))}
            </div>
          ) : (
            <div className="py-20 flex flex-col items-center justify-center text-center text-blinkit-gray">
              <p className="font-extrabold text-base">No items match your filters</p>
              <p className="text-xs mt-1">Try resetting the sort or price range filters.</p>
              <button
                onClick={() => {
                  setSortBy("popular");
                  setPriceFilter("all");
                }}
                className="mt-4 text-blinkit-green font-extrabold text-sm hover:underline"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Product Detail Modal */}
      {detailProduct && (
        <ProductDetailModal
          product={detailProduct}
          onClose={() => setDetailProduct(null)}
        />
      )}
    </div>
  );
}
