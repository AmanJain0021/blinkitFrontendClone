import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { categories, banners, products } from "../data/mockData";
import ProductCard from "../components/ProductCard";
import ProductDetailModal from "../components/ProductDetailModal";
import { useApp } from "../context/AppContext";
import { ChevronRight, Zap, ArrowRight } from "lucide-react";

const bestsellersList = [
  {
    id: "snacks-munchies",
    title: "Munchies & Drinks",
    count: "+1157 more",
    images: [
      "https://images.unsplash.com/photo-1566478989037-eec170784d20?w=150&auto=format&fit=crop&q=60",
      "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=150&auto=format&fit=crop&q=60",
      "https://images.unsplash.com/photo-1601050690597-df056fb4ce78?w=150&auto=format&fit=crop&q=60",
      "https://images.unsplash.com/photo-1558961309-dbdf71791454?w=150&auto=format&fit=crop&q=60"
    ]
  },
  {
    id: "snacks-munchies",
    title: "Ice creams & Chocolates",
    count: "+398 more",
    images: [
      "https://images.unsplash.com/photo-1549007994-cb92ca71450a?w=150&auto=format&fit=crop&q=60",
      "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=150&auto=format&fit=crop&q=60",
      "https://images.unsplash.com/photo-1576506295286-5cda18df43e7?w=150&auto=format&fit=crop&q=60",
      "https://images.unsplash.com/photo-1587314168485-3236d6710814?w=150&auto=format&fit=crop&q=60"
    ]
  },
  {
    id: "dairy-bread",
    title: "Dairy & Breakfast",
    count: "+168 more",
    images: [
      "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=150&auto=format&fit=crop&q=60",
      "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=150&auto=format&fit=crop&q=60",
      "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=150&auto=format&fit=crop&q=60",
      "https://images.unsplash.com/photo-1506976785307-8732e854ad03?w=150&auto=format&fit=crop&q=60"
    ]
  },
  {
    id: "household-essentials",
    title: "Grocery Staples",
    count: "+1310 more",
    images: [
      "https://images.unsplash.com/photo-1595122245592-4545377f9f7a?w=150&auto=format&fit=crop&q=60",
      "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=150&auto=format&fit=crop&q=60",
      "https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=150&auto=format&fit=crop&q=60",
      "https://images.unsplash.com/photo-1542838132-92c53300491e?w=150&auto=format&fit=crop&q=60"
    ]
  },
  {
    id: "fruits-veg",
    title: "Fruits & Vegetables",
    count: "+134 more",
    images: [
      "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=150&auto=format&fit=crop&q=60",
      "https://images.unsplash.com/photo-1595855759920-86582396756a?w=150&auto=format&fit=crop&q=60",
      "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=150&auto=format&fit=crop&q=60",
      "https://images.unsplash.com/photo-1508747703725-719777637510?w=150&auto=format&fit=crop&q=60"
    ]
  },
  {
    id: "household-essentials",
    title: "Electronics",
    count: "+2436 more",
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=150&auto=format&fit=crop&q=60",
      "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=150&auto=format&fit=crop&q=60",
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=150&auto=format&fit=crop&q=60",
      "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=150&auto=format&fit=crop&q=60"
    ]
  }
];

export default function Home() {
  const [activeBanner, setActiveBanner] = useState(0);
  const [detailProduct, setDetailProduct] = useState(null);
  const { activeMobileTab } = useApp();
  const navigate = useNavigate();

  // Auto rotate banners
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveBanner((prev) => (prev + 1) % banners.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const getProductsByCategoryId = (catId) => {
    return products.filter((prod) => prod.categoryId === catId).slice(0, 10);
  };

  const getMobileFilteredProducts = () => {
    switch (activeMobileTab) {
      case "Vacations":
        return products.filter(p => p.categoryId === "fruits-veg" || p.categoryId === "cold-drinks");
      case "Electronics":
        return [
          {
            id: "el-headphones",
            name: "boAt Rockerz Bluetooth Headphones",
            weight: "1 unit",
            price: 1299,
            originalPrice: 1999,
            image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&auto=format&fit=crop&q=80",
            timeToDeliver: "9 MINS",
            rating: 4.8,
            categoryId: "household-essentials",
            description: "High definition wireless headphones with super extra bass."
          },
          {
            id: "el-cable",
            name: "Mi Type-C Fast Charging Cable",
            weight: "1 m",
            price: 199,
            originalPrice: 299,
            image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=400&auto=format&fit=crop&q=80",
            timeToDeliver: "8 MINS",
            rating: 4.6,
            categoryId: "household-essentials",
            description: "Supports fast charging up to 3A and quick data transfer."
          },
          {
            id: "el-adapter",
            name: "Apple 20W USB-C Power Adapter",
            weight: "1 unit",
            price: 1699,
            originalPrice: 1900,
            image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400&auto=format&fit=crop&q=80",
            timeToDeliver: "7 MINS",
            rating: 4.9,
            categoryId: "household-essentials",
            description: "Offers fast, efficient charging at home, in the office, or on the go."
          }
        ];
      case "Beauty":
        return products.filter(p => p.categoryId === "beauty-grooming");
      case "Decor":
        return products.filter(p => p.categoryId === "household-essentials");
      case "Kids":
        return products.filter(p => p.id === "db-milk-mother" || p.id === "sn-oreo-original" || p.id === "db-eggs-white" || p.id === "sn-cadbury-silk");
      case "Gifting":
        return products.filter(p => p.id === "sn-cadbury-silk" || p.id === "cd-tropicana-orange" || p.id === "fv-apple");
      case "Imported":
        return products.filter(p => p.id === "cd-redbull" || p.id === "cd-coke-zero" || p.id === "sn-oreo-original");
      default:
        return [];
    }
  };

  const renderTabPromos = () => {
    switch (activeMobileTab) {
      case "Vacations":
        return (
          <div className="space-y-4">
            {/* Banner */}
            <div className="relative bg-gradient-to-r from-[#BEEAFF] via-[#FCECB5] to-[#FAD486] p-5 rounded-2xl flex flex-col justify-center min-h-[120px] overflow-hidden shadow-sm border border-neutral-200/30">
              <div className="absolute -left-6 -bottom-6 text-7xl opacity-20 pointer-events-none select-none">🏖️</div>
              <div className="absolute -right-6 -top-6 text-7xl opacity-20 pointer-events-none select-none">🌴</div>
              <div className="z-10 text-center flex flex-col items-center">
                <span className="text-neutral-500 text-[10px] font-black tracking-widest uppercase">SUMMER ESCAPE</span>
                <h2 className="text-2xl font-black text-[#0F3047] tracking-wider mt-1 drop-shadow-sm font-sans italic">
                  SUMMER VACATION
                </h2>
                <p className="text-[11px] text-[#2B5672] font-extrabold mt-1">Travel essentials & holiday fun delivered in 15 mins</p>
              </div>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-3 gap-2.5">
              {/* Tall Card */}
              <div className="row-span-2 bg-[#FFF9E6] border border-[#FBE6A2] rounded-2xl p-2.5 flex flex-col justify-between shadow-sm relative min-h-[180px]">
                <span className="bg-[#FFE59E] text-[#6E4E00] text-[8px] font-black px-1.5 py-0.5 rounded uppercase self-start">Trending</span>
                <div className="flex-1 flex items-center justify-center my-2 text-4xl">🎨</div>
                <div className="text-left mt-auto">
                  <span className="text-[#0E3A5A] text-[9px] font-black uppercase block leading-none">KIDS AT HOME</span>
                  <div className="flex items-center gap-1 mt-1.5 leading-none">
                    <span className="text-neutral-400 line-through text-[9px] font-bold">₹399</span>
                    <span className="text-[#D32F2F] text-xs font-black">₹109</span>
                  </div>
                  <p className="text-[10px] font-black text-neutral-800 mt-1 leading-tight">Modelling Clay Set</p>
                </div>
              </div>

              {/* Normal Card 1 */}
              <div className="bg-[#F0FAFF] border border-[#CDEEFD] rounded-2xl p-2.5 flex flex-col justify-between shadow-sm min-h-[85px]">
                <div className="text-right text-xl">⛱️</div>
                <div className="text-left mt-auto">
                  <span className="text-[#0F3047] text-[10px] font-black leading-tight block">Family Vacation</span>
                </div>
              </div>

              {/* Normal Card 2 */}
              <div className="bg-[#FFF5F6] border border-[#FADADD] rounded-2xl p-2.5 flex flex-col justify-between shadow-sm min-h-[85px]">
                <div className="text-right text-xl">🏏</div>
                <div className="text-left mt-auto">
                  <span className="text-[#6B1824] text-[10px] font-black leading-tight block">Sports & Activities</span>
                </div>
              </div>

              {/* Normal Card 3 */}
              <div className="bg-[#F7F2FF] border border-[#E8D7FF] rounded-2xl p-2.5 flex flex-col justify-between shadow-sm min-h-[85px]">
                <div className="text-right text-xl">🎸</div>
                <div className="text-left mt-auto">
                  <span className="text-[#4A0E4E] text-[10px] font-black leading-tight block">Hobby & Skills</span>
                </div>
              </div>

              {/* Normal Card 4 */}
              <div className="bg-[#FFF9EC] border border-[#FFE3A8] rounded-2xl p-2.5 flex flex-col justify-between shadow-sm min-h-[85px]">
                <div className="text-right text-xl">📚</div>
                <div className="text-left mt-auto">
                  <span className="text-[#634205] text-[10px] font-black leading-tight block">Children's Books</span>
                </div>
              </div>
            </div>
          </div>
        );

      case "Electronics":
        return (
          <div className="space-y-4">
            {/* Horizontal featured cards with rounded blue borders */}
            <div className="flex gap-3 overflow-x-auto pb-1 no-scrollbar">
              {[
                { title: "Speakers", emoji: "🔊", bg: "from-[#111827] to-[#1F2937]" },
                { title: "LED Lights & Lamps", emoji: "💡", bg: "from-[#0F172A] to-[#1E293B]" },
                { title: "Power Banks & Cables", emoji: "🔋", bg: "from-[#1E1B4B] to-[#312E81]" }
              ].map((item, idx) => (
                <div 
                  key={idx} 
                  className={`w-[120px] shrink-0 bg-gradient-to-br ${item.bg} text-white rounded-2xl p-3 border-2 border-[#3B82F6] flex flex-col justify-between aspect-[3/4] shadow-md relative overflow-hidden`}
                >
                  <span className="bg-blue-600 text-white text-[7px] font-black px-1.5 py-0.5 rounded-full uppercase tracking-wider self-start leading-none">Featured</span>
                  <div className="text-3xl text-center flex-1 flex items-center justify-center my-2 drop-shadow-md">{item.emoji}</div>
                  <span className="text-[11px] font-black text-white leading-tight tracking-tight mt-auto block">{item.title}</span>
                </div>
              ))}
            </div>

            {/* Spin & Win promo */}
            <div className="bg-gradient-to-r from-[#FFF5EC] via-[#FFE4C4] to-[#FFF0D4] p-3 rounded-2xl flex items-center justify-between border border-amber-200/50 shadow-inner">
              <div className="flex items-center gap-2">
                <span className="text-2xl animate-spin" style={{ animationDuration: '4s' }}>🎡</span>
                <div>
                  <h4 className="text-[12px] font-black text-amber-950 uppercase tracking-wider leading-none">SPIN & WIN</h4>
                  <p className="text-[10px] font-bold text-amber-800 mt-0.5">Get top offers & FREE gifts</p>
                </div>
              </div>
              <button 
                onClick={() => alert("Spin & Win is locked for this demo!")}
                className="bg-neutral-900 text-white text-[10px] font-black px-3.5 py-1.5 rounded-xl shadow-md active:scale-95 transition-transform"
              >
                Play now
              </button>
            </div>
          </div>
        );

      case "Gifting":
        return (
          <div className="space-y-4">
            {/* Horizontal featured cards */}
            <div className="flex gap-3 overflow-x-auto pb-1 no-scrollbar">
              {[
                { title: "Shagun Envelopes", emoji: "✉️", bg: "from-[#7F1D1D] to-[#991B1B]", border: "border-[#F59E0B]" },
                { title: "Kitchen Appliances", emoji: "🍳", bg: "from-[#14532D] to-[#166534]", border: "border-[#86EFAC]" },
                { title: "Fragrance Gift Sets", emoji: "🎁", bg: "from-[#581C87] to-[#6B21A8]", border: "border-[#E9D5FF]" }
              ].map((item, idx) => (
                <div 
                  key={idx} 
                  className={`w-[120px] shrink-0 bg-gradient-to-br ${item.bg} text-white rounded-2xl p-3 border-2 ${item.border} flex flex-col justify-between aspect-[3/4] shadow-md`}
                >
                  <span className="bg-white/10 text-white text-[7px] font-black px-1.5 py-0.5 rounded-full uppercase tracking-wider self-start leading-none">Featured</span>
                  <div className="text-3xl text-center flex-1 flex items-center justify-center my-2">{item.emoji}</div>
                  <span className="text-[11px] font-black text-white leading-tight tracking-tight mt-auto block">{item.title}</span>
                </div>
              ))}
            </div>
          </div>
        );

      case "Kids":
        return (
          <div className="space-y-4">
            {/* Banner */}
            <div className="relative bg-gradient-to-r from-[#D8F2FF] to-[#F0FAFF] p-5 rounded-2xl flex flex-col justify-center min-h-[100px] overflow-hidden shadow-sm border border-sky-100">
              <div className="absolute -left-4 -bottom-4 text-6xl opacity-15 pointer-events-none select-none">🍼</div>
              <div className="absolute -right-4 -top-4 text-6xl opacity-15 pointer-events-none select-none">🧸</div>
              <div className="z-10 text-center flex flex-col items-center">
                <h2 className="text-xl font-black text-[#0B3C58] tracking-widest uppercase">
                  TINY TOTS ZONE
                </h2>
                <p className="text-[11px] text-[#1C5D85] font-extrabold mt-1">Baby care essentials, toys & snacks in 15 mins</p>
              </div>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-3 gap-2.5">
              {/* Tall Card */}
              <div className="row-span-2 bg-[#E6F6FF] border border-[#BBEBFF] rounded-2xl p-2.5 flex flex-col justify-between shadow-sm relative min-h-[180px]">
                <span className="bg-[#BBEBFF] text-[#005B94] text-[8px] font-black px-1 py-0.5 rounded uppercase self-start">Top Deal</span>
                <div className="flex-1 flex items-center justify-center my-2 text-4xl">🧻</div>
                <div className="text-left mt-auto">
                  <span className="text-[#0E3A5A] text-[9px] font-black uppercase block leading-none">TOP DEALS</span>
                  <div className="flex items-center gap-1 mt-1.5 leading-none">
                    <span className="text-neutral-400 line-through text-[9px] font-bold">₹297</span>
                    <span className="text-[#D32F2F] text-xs font-black">₹199</span>
                  </div>
                  <p className="text-[10px] font-black text-neutral-800 mt-1 leading-tight">Baby Wipes</p>
                </div>
              </div>

              {/* Normal Card 1 */}
              <div className="bg-[#FFFBF2] border border-[#FFE7C4] rounded-2xl p-2.5 flex flex-col justify-between shadow-sm min-h-[85px]">
                <div className="text-right text-xl">👶</div>
                <div className="text-left mt-auto">
                  <span className="text-amber-800 text-[10px] font-black leading-tight block">Up to 55% OFF</span>
                  <span className="text-neutral-700 text-[8px] font-bold leading-none block mt-0.5">Diapers & Wipes</span>
                </div>
              </div>

              {/* Normal Card 2 */}
              <div className="bg-[#F6FFF6] border border-[#D5FAD5] rounded-2xl p-2.5 flex flex-col justify-between shadow-sm min-h-[85px]">
                <div className="text-right text-xl">🧴</div>
                <div className="text-left mt-auto">
                  <span className="text-green-800 text-[10px] font-black leading-tight block">Up to 55% OFF</span>
                  <span className="text-neutral-700 text-[8px] font-bold leading-none block mt-0.5">Bath & Body Care</span>
                </div>
              </div>

              {/* Normal Card 3 */}
              <div className="bg-[#FFF5F6] border border-[#FADADD] rounded-2xl p-2.5 flex flex-col justify-between shadow-sm min-h-[85px]">
                <div className="text-right text-xl">🥄</div>
                <div className="text-left mt-auto">
                  <span className="text-red-800 text-[10px] font-black leading-tight block">Up to 50% OFF</span>
                  <span className="text-neutral-700 text-[8px] font-bold leading-none block mt-0.5">Feeding Essentials</span>
                </div>
              </div>

              {/* Normal Card 4 */}
              <div className="bg-[#F0FAFF] border border-[#CDEEFD] rounded-2xl p-2.5 flex flex-col justify-between shadow-sm min-h-[85px]">
                <div className="text-right text-xl">🎒</div>
                <div className="text-left mt-auto">
                  <span className="text-[#0F3047] text-[10px] font-black leading-tight block">Up to 50% OFF</span>
                  <span className="text-neutral-700 text-[8px] font-bold leading-none block mt-0.5">Gifting & Access.</span>
                </div>
              </div>
            </div>
          </div>
        );

      case "Decor":
        return (
          <div className="space-y-4">
            {/* Banner */}
            <div className="relative bg-gradient-to-r from-[#FCE5D6] to-[#FFF3EB] p-5 rounded-2xl flex flex-col justify-center min-h-[100px] overflow-hidden shadow-sm border border-amber-100">
              <div className="absolute -left-4 -bottom-4 text-6xl opacity-15 pointer-events-none select-none">🛋️</div>
              <div className="absolute -right-4 -top-4 text-6xl opacity-15 pointer-events-none select-none">🪴</div>
              <div className="z-10 text-center flex flex-col items-center">
                <h2 className="text-xl font-black text-[#5E3219] tracking-wider uppercase font-serif italic">
                  REIMAGINE your space
                </h2>
                <p className="text-[11px] text-[#874A27] font-extrabold mt-1">Stunning home updates & plants delivered in minutes</p>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  const renderSectionHeader = () => {
    switch (activeMobileTab) {
      case "Vacations":
        return (
          <div className="px-1">
            <h3 className="font-black text-neutral-900 text-lg tracking-tight">Endless fun for busy minds</h3>
            <p className="text-xs text-blinkit-gray font-semibold mt-0.5">Smart picks to keep the kids on track</p>
          </div>
        );
      case "Electronics":
        return (
          <div className="px-1">
            <h3 className="font-black text-neutral-900 text-lg tracking-tight">Top Deals</h3>
          </div>
        );
      case "Gifting":
        return (
          <div className="px-1">
            <h3 className="font-black text-neutral-900 text-lg tracking-tight">Nature's perfect gift</h3>
            <p className="text-xs text-blinkit-gray font-semibold mt-0.5">Get plants and bouquets for your loved ones</p>
          </div>
        );
      case "Kids":
        return (
          <div className="px-1">
            <h3 className="font-black text-neutral-900 text-lg tracking-tight">For a happy playtime</h3>
          </div>
        );
      case "Decor":
        return (
          <div className="px-1">
            <h3 className="font-black text-neutral-900 text-lg tracking-tight">Steal-worthy home finds</h3>
          </div>
        );
      default:
        return (
          <div className="px-1">
            <h3 className="font-black text-neutral-900 text-lg tracking-tight">{activeMobileTab} Specials</h3>
          </div>
        );
    }
  };

  // If a specific mobile category tab is active (not "All"), render filtered product grid directly
  if (activeMobileTab !== "All") {
    const filteredProducts = getMobileFilteredProducts();
    return (
      <div className="max-w-7xl mx-auto px-4 pt-4 pb-8 space-y-6">
        {renderTabPromos()}
        {renderSectionHeader()}

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3.5 pt-2">
            {filteredProducts.map((prod) => (
              <ProductCard
                key={prod.id}
                product={prod}
                onOpenDetails={setDetailProduct}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-white rounded-2xl border border-neutral-100 p-8 shadow-sm">
            <p className="text-sm font-bold text-neutral-400">No products found in this category.</p>
          </div>
        )}

        {detailProduct && (
          <ProductDetailModal
            product={detailProduct}
            onClose={() => setDetailProduct(null)}
          />
        )}
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 pt-4 pb-8 space-y-6">
      {/* Top Hero / Promo Banner Wrapper */}
      <div>
        {/* Banner Carousel (Desktop only) */}
        <div className="hidden lg:block relative overflow-hidden rounded-2xl h-44 sm:h-52 md:h-64 border border-blinkit-border shadow-sm">
          {banners.map((banner, index) => (
            <div
              key={banner.id}
              className={`absolute inset-0 bg-gradient-to-r ${banner.bgColor} transition-opacity duration-700 flex items-center justify-between p-6 sm:p-8 md:p-12 ${
                index === activeBanner ? "opacity-100 z-10" : "opacity-0 z-0"
              }`}
            >
              {/* Left side info */}
              <div className="space-y-2 max-w-[60%] sm:max-w-[50%]">
                <span className="inline-block bg-white/25 backdrop-blur-md text-[9px] sm:text-xs font-black px-2 py-0.5 rounded text-neutral-900 tracking-wider">
                  {banner.discountText}
                </span>
                <h2 className={`text-lg sm:text-2xl md:text-3xl font-black leading-tight ${banner.textColor}`}>
                  {banner.title}
                </h2>
                <p className={`text-[10px] sm:text-xs md:text-sm font-semibold opacity-90 hidden sm:block ${banner.textColor}`}>
                  {banner.subtitle}
                </p>
              </div>
              {/* Right side Image representation */}
              <div className="w-[35%] sm:w-[30%] aspect-square flex items-center justify-center overflow-hidden rounded-xl bg-white/10 backdrop-blur-sm p-2">
                <img
                  src={banner.image}
                  alt={banner.title}
                  className="object-contain max-h-full max-w-full rounded-lg shadow-sm"
                />
              </div>
            </div>
          ))}

          {/* Indicators */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex gap-1.5">
            {banners.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveBanner(idx)}
                className={`w-1.5 h-1.5 rounded-full transition-all ${
                  idx === activeBanner ? "bg-white w-4" : "bg-white/50"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Mobile Welcome Promo Banner (Mobile only, flush at top of page) */}
        <div className="block lg:hidden -mx-4 -mt-4">
          <div className="relative bg-[#5E4319] text-white pt-6 pb-9 px-4 overflow-hidden select-none rounded-b-[36px] shadow-sm border-b border-[#3b2a0d]/20 flex flex-col items-center justify-center min-h-[92px]">
            {/* Left Decorative Image */}
            <img 
              src="/grocery_bag_hand.png" 
              alt="grocery bag left" 
              className="absolute left-1.5 bottom-0 h-[85%] w-auto pointer-events-none object-contain z-10"
            />
            
            {/* Banner message */}
            <div className="text-center z-20 flex flex-col items-center">
              <div className="flex items-center justify-center gap-1.5">
                <span className="text-[#F5E1C4] font-black text-xs">✦</span>
                <h4 className="font-extrabold text-[15px] tracking-wide uppercase text-[#F5E1C4] font-sans">WELCOME</h4>
                <span className="text-[#F5E1C4] font-black text-xs">✦</span>
              </div>
              <p className="text-[11px] font-black text-white/95 mt-1.5 leading-none">Order now & enjoy FREE delivery</p>
            </div>

            {/* Right Decorative Image (Flipped) */}
            <img 
              src="/grocery_bag_hand.png" 
              alt="grocery bag right" 
              className="absolute right-1.5 bottom-0 h-[85%] w-auto pointer-events-none object-contain z-10 scale-x-[-1]"
            />
          </div>
        </div>
      </div>

      {/* Mobile Bestsellers Section */}
      <section className="block lg:hidden space-y-3">
        <div className="flex justify-between items-center px-1">
          <h3 className="font-black text-neutral-900 text-lg tracking-tight">Bestsellers</h3>
        </div>
        <div className="grid grid-cols-3 gap-2.5 sm:gap-4">
          {bestsellersList.map((item, index) => (
            <div key={index} className="flex flex-col">
              <Link
                to={`/categories?id=${item.id}`}
                className="bg-white border border-neutral-100 rounded-2xl p-2.5 flex flex-col relative aspect-[3/4] justify-between shadow-sm active:scale-98 transition-all"
              >
                {/* 2x2 grid of product images */}
                <div className="grid grid-cols-2 gap-1.5 flex-1 items-center justify-center overflow-hidden">
                  {item.images.map((img, imgIdx) => (
                    <div key={imgIdx} className="aspect-square bg-neutral-50 rounded-lg overflow-hidden flex items-center justify-center p-0.5 border border-neutral-100/50">
                      <img
                        src={img}
                        alt="bestseller-thumb"
                        className="object-contain max-h-full max-w-full rounded"
                      />
                    </div>
                  ))}
                </div>
                {/* +X More badge in the bottom center inside container */}
                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-[#ECEEF5] text-[#363636] text-[8px] sm:text-[9px] font-black px-1.5 py-0.5 rounded-md border border-neutral-200/50 whitespace-nowrap shadow-sm">
                  {item.count}
                </div>
              </Link>
              {/* Card Label */}
              <span className="text-[10px] sm:text-xs font-black text-neutral-800 text-center mt-2 leading-tight min-h-[32px] flex items-center justify-center px-1">
                {item.title}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Desktop Shop by Category Grid Section */}
      <section className="hidden lg:block bg-white rounded-2xl border border-blinkit-border p-4 shadow-sm">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-extrabold text-blinkit-dark text-base md:text-lg">Shop by Category</h3>
        </div>

        <div className="grid grid-cols-4 md:grid-cols-7 gap-3 sm:gap-4">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={`/categories?id=${cat.id}`}
              className="flex flex-col items-center text-center group cursor-pointer"
            >
              <div className="w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 bg-blinkit-bg rounded-2xl border border-neutral-100 flex items-center justify-center p-2.5 sm:p-3 group-hover:shadow-md group-hover:border-neutral-200 transition-all duration-200">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="object-contain max-h-full max-w-full rounded-lg"
                />
              </div>
              <span className="text-[10px] sm:text-xs font-bold text-blinkit-dark mt-2 leading-tight group-hover:text-blinkit-green max-w-[80px] sm:max-w-none">
                {cat.name}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Dynamic Swiper lists for Key Categories */}
      {[
        { id: "fruits-veg", title: "Fruits & Vegetables" },
        { id: "dairy-bread", title: "Dairy, Bread & Eggs" },
        { id: "snacks-munchies", title: "Snacks & Munchies" },
        { id: "cold-drinks", title: "Cold Drinks & Juices" }
      ].map((sec) => (
        <section key={sec.id} className="space-y-3">
          <div className="flex justify-between items-center px-1">
            <div>
              <h3 className="font-extrabold text-blinkit-dark text-base md:text-lg flex items-center gap-1.5">
                {sec.title}
                <Zap className="w-4 h-4 text-blinkit-yellow fill-blinkit-yellow shrink-0" />
              </h3>
              <p className="text-[10px] text-blinkit-gray font-semibold -mt-0.5">Fresh items delivered in 9 mins</p>
            </div>
            <Link
              to={`/categories?id=${sec.id}`}
              className="text-blinkit-green font-extrabold text-xs sm:text-sm hover:underline flex items-center gap-0.5"
            >
              See all
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Swipeable List */}
          <div className="relative">
            <div className="flex overflow-x-auto gap-3.5 pb-3 px-1 no-scrollbar scroll-smooth">
              {getProductsByCategoryId(sec.id).map((prod) => (
                <ProductCard
                  key={prod.id}
                  product={prod}
                  onOpenDetails={setDetailProduct}
                />
              ))}
            </div>
          </div>
        </section>
      ))}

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
