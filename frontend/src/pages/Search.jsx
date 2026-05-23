import React, { useState, useEffect } from "react";
import { useApp } from "../context/AppContext";
import { products } from "../data/mockData";
import ProductCard from "../components/ProductCard";
import ProductDetailModal from "../components/ProductDetailModal";
import { Search as SearchIcon, X, Clock, TrendingUp, Sparkles, HelpCircle } from "lucide-react";

export default function Search() {
  const {
    searchQuery,
    setSearchQuery,
    searchHistory,
    addSearchToHistory,
    clearSearchHistory,
  } = useApp();

  const [detailProduct, setDetailProduct] = useState(null);

  const trendingItems = ["milk", "banana", "chips", "paneer", "maggi", "shampoo", "dove", "onion", "surf excel"];

  const handleSuggestionClick = (term) => {
    setSearchQuery(term);
    addSearchToHistory(term);
  };

  const handleSearchClear = () => {
    setSearchQuery("");
  };

  // Instant filter products
  const filteredProducts = products.filter((prod) => {
    if (!searchQuery) return false;
    const q = searchQuery.toLowerCase().trim();
    return (
      prod.name.toLowerCase().includes(q) ||
      (prod.description && prod.description.toLowerCase().includes(q)) ||
      prod.subcategory.toLowerCase().includes(q) ||
      prod.categoryId.toLowerCase().includes(q)
    );
  });

  // Track searches when users hit enter
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      addSearchToHistory(searchQuery);
    }
  };

  const handleProductCardClick = (product) => {
    addSearchToHistory(searchQuery);
    setDetailProduct(product);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-4 space-y-6 select-none min-h-[calc(100vh-140px)]">
      {/* Mobile Sticky Search Box Input override inside search page */}
      <div className="relative w-full lg:hidden bg-white z-10">
        <div className="absolute inset-y-0 left-3.5 flex items-center pointer-events-none text-neutral-400">
          <SearchIcon className="w-5 h-5" />
        </div>
        <input
          type="text"
          placeholder='Search "milk", "bread", "banana" or "chips"...'
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          className="w-full bg-neutral-50 hover:bg-neutral-100 focus:bg-white text-sm text-blinkit-dark pl-11 pr-10 py-3.5 rounded-xl border border-neutral-200 focus:border-blinkit-green focus:outline-none transition-all font-bold tracking-wide"
          autoFocus
        />
        {searchQuery && (
          <button
            onClick={handleSearchClear}
            className="absolute inset-y-0 right-3.5 flex items-center text-neutral-400 hover:text-blinkit-dark"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {!searchQuery ? (
        /* Search Recommendations and History view */
        <div className="space-y-6 animate-fade-in pt-2">
          {/* Recent Searches */}
          {searchHistory.length > 0 && (
            <div className="bg-white rounded-2xl border border-blinkit-border p-4 shadow-sm space-y-3">
              <div className="flex justify-between items-center">
                <h3 className="font-extrabold text-blinkit-dark text-xs sm:text-sm uppercase tracking-wider flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-neutral-400" />
                  Recent Searches
                </h3>
                <button
                  onClick={clearSearchHistory}
                  className="text-[11px] font-black text-red-500 hover:text-red-700"
                >
                  Clear All
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {searchHistory.map((term, index) => (
                  <button
                    key={index}
                    onClick={() => handleSuggestionClick(term)}
                    className="flex items-center gap-1.5 bg-neutral-50 hover:bg-neutral-100 text-xs text-blinkit-dark font-bold px-3 py-1.5 rounded-xl transition-colors border border-neutral-200/50"
                  >
                    <span>{term}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Trending items / Suggestions grid */}
          <div className="bg-white rounded-2xl border border-blinkit-border p-4 shadow-sm space-y-3">
            <h3 className="font-extrabold text-blinkit-dark text-xs sm:text-sm uppercase tracking-wider flex items-center gap-1.5">
              <TrendingUp className="w-4 h-4 text-blinkit-green" />
              Trending on Blinkit
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {trendingItems.map((term, index) => (
                <button
                  key={index}
                  onClick={() => handleSuggestionClick(term)}
                  className="text-left bg-neutral-50 hover:bg-blinkit-yellowLight text-xs text-blinkit-dark font-extrabold p-3 rounded-xl transition-all border border-neutral-100 hover:border-amber-200 flex items-center justify-between group"
                >
                  <span>{term}</span>
                  <span className="text-[10px] text-neutral-400 font-bold group-hover:text-blinkit-green">Search</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : (
        /* Search results lists */
        <div className="space-y-4">
          <div className="flex justify-between items-center px-1">
            <h3 className="font-extrabold text-blinkit-dark text-sm sm:text-base">
              Search Results for <span className="text-blinkit-green font-black">"{searchQuery}"</span>
            </h3>
            <span className="text-xs text-blinkit-gray font-semibold">
              {filteredProducts.length} items found
            </span>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 justify-items-center">
              {filteredProducts.map((prod) => (
                <ProductCard
                  key={prod.id}
                  product={prod}
                  onOpenDetails={handleProductCardClick}
                />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-blinkit-border p-8 text-center max-w-md mx-auto shadow-sm space-y-3.5 mt-8">
              <div className="w-16 h-16 bg-neutral-50 rounded-full flex items-center justify-center text-neutral-300 mx-auto border border-neutral-100">
                <HelpCircle className="w-8 h-8" />
              </div>
              <div>
                <h4 className="font-extrabold text-blinkit-dark text-base">No results found</h4>
                <p className="text-xs text-blinkit-gray font-semibold leading-relaxed mt-1">
                  We couldn't find matches for "{searchQuery}". Double check spellings or try looking up popular terms like <span className="text-blinkit-green font-extrabold">"milk"</span> or <span className="text-blinkit-green font-extrabold">"maggi"</span>.
                </p>
              </div>
              <div className="flex flex-wrap justify-center gap-1.5 pt-2">
                {trendingItems.slice(0, 4).map((t) => (
                  <button
                    key={t}
                    onClick={() => handleSuggestionClick(t)}
                    className="text-[11px] font-black text-blinkit-green bg-blinkit-greenLight border border-green-200/50 px-3 py-1 rounded-full hover:bg-green-100 transition-colors"
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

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
