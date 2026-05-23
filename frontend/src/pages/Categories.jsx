import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { categories, products } from "../data/mockData";
import ProductCard from "../components/ProductCard";
import ProductDetailModal from "../components/ProductDetailModal";
import { ChevronRight, Filter } from "lucide-react";

export default function Categories() {
  const [searchParams, setSearchParams] = useSearchParams();
  const catIdParam = searchParams.get("id") || categories[0].id;

  const [activeCategory, setActiveCategory] = useState(
    categories.find((c) => c.id === catIdParam) || categories[0]
  );
  const [activeSubcategory, setActiveSubcategory] = useState("All");
  const [detailProduct, setDetailProduct] = useState(null);

  // Keep state in sync with URL search params
  useEffect(() => {
    const matched = categories.find((c) => c.id === catIdParam);
    if (matched) {
      setActiveCategory(matched);
      setActiveSubcategory("All");
    }
  }, [catIdParam]);

  const handleCategorySelect = (category) => {
    setSearchParams({ id: category.id });
  };

  // Filter products matching current category and subcategory
  const filteredProducts = products.filter((prod) => {
    const categoryMatches = prod.categoryId === activeCategory.id;
    if (!categoryMatches) return false;
    
    if (activeSubcategory === "All") return true;
    return prod.subcategory === activeSubcategory;
  });

  return (
    <div className="max-w-7xl mx-auto flex h-[calc(100vh-112px)] lg:h-[calc(100vh-80px)] overflow-hidden select-none bg-white">
      {/* Left Sidebar - Scrollable */}
      <aside className="w-[85px] sm:w-[110px] md:w-[220px] bg-neutral-50/50 border-r border-blinkit-border overflow-y-auto flex flex-col shrink-0 custom-scrollbar">
        {categories.map((cat) => {
          const isActive = cat.id === activeCategory.id;
          return (
            <button
              key={cat.id}
              onClick={() => handleCategorySelect(cat)}
              className={`w-full text-left py-3 px-2 md:px-4 border-b border-neutral-100 flex flex-col md:flex-row items-center gap-1.5 md:gap-3 transition-colors ${
                isActive
                  ? "bg-white border-l-4 border-blinkit-green font-extrabold text-blinkit-green"
                  : "hover:bg-neutral-50/80 font-bold text-blinkit-dark"
              }`}
            >
              <div className="w-8 h-8 sm:w-10 sm:h-10 shrink-0 bg-neutral-100 rounded-lg p-1.5 flex items-center justify-center">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="object-contain max-h-full max-w-full"
                />
              </div>
              <span className="text-[10px] sm:text-xs leading-tight text-center md:text-left">
                {cat.name}
              </span>
            </button>
          );
        })}
      </aside>

      {/* Right Content Panel */}
      <main className="flex-1 flex flex-col overflow-hidden bg-white">
        {/* Top Header & Subcategory horizontal bar */}
        <div className="p-3 sm:p-4 border-b border-blinkit-border shrink-0 bg-white">
          <div className="flex justify-between items-center mb-3">
            <h2 className="font-extrabold text-blinkit-dark text-base sm:text-lg md:text-xl">
              {activeCategory.name}
            </h2>
            <span className="text-xs text-blinkit-gray font-semibold">
              {filteredProducts.length} items available
            </span>
          </div>

          {/* Subcategory scroll pills */}
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
            <button
              onClick={() => setActiveSubcategory("All")}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg whitespace-nowrap transition-colors border ${
                activeSubcategory === "All"
                  ? "bg-blinkit-green border-blinkit-green text-white"
                  : "bg-neutral-50 border-neutral-200 text-blinkit-gray hover:bg-neutral-100"
              }`}
            >
              All
            </button>
            {activeCategory.subcategories.map((sub) => (
              <button
                key={sub}
                onClick={() => setActiveSubcategory(sub)}
                className={`px-3 py-1.5 text-xs font-bold rounded-lg whitespace-nowrap transition-colors border ${
                  activeSubcategory === sub
                    ? "bg-blinkit-green border-blinkit-green text-white"
                    : "bg-neutral-50 border-neutral-200 text-blinkit-gray hover:bg-neutral-100"
                }`}
              >
                {sub}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid Panel - Scrollable */}
        <div className="flex-1 overflow-y-auto p-4 custom-scrollbar bg-neutral-50/30">
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5 justify-items-center">
              {filteredProducts.map((prod) => (
                <ProductCard
                  key={prod.id}
                  product={prod}
                  onOpenDetails={setDetailProduct}
                />
              ))}
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center p-8 text-center text-blinkit-gray">
              <p className="font-extrabold text-sm">No items found</p>
              <p className="text-xs mt-1">We couldn't find any products in this subcategory.</p>
            </div>
          )}
        </div>
      </main>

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
