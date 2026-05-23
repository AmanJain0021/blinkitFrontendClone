import React from "react";
import { Search, Mic, ChevronDown, User, Heart, Star, Upload, FileText, FileBadge } from "lucide-react";
import { useApp } from "../context/AppContext";
import { Link } from "react-router-dom";

export default function Print() {
  const { user, setIsLoginModalOpen, selectedLocation, setIsLocationSelectorOpen } = useApp();

  const activitySheets = [
    {
      id: "bundle1",
      title: "Kids Activities Ages 3-6 Bundle 1",
      size: "5 x 1 pc",
      rating: 4.5,
      ratingCount: 42,
      price: 120,
      image: "https://m.media-amazon.com/images/I/71R2H2bWlKL._AC_UF1000,1000_QL80_.jpg"
    },
    {
      id: "bundle2",
      title: "Kids Activities Ages 3-6 Bundle 2",
      size: "5 x 1 pc",
      rating: 4.8,
      ratingCount: 28,
      price: 120,
      image: "https://m.media-amazon.com/images/I/71R2H2bWlKL._AC_UF1000,1000_QL80_.jpg"
    },
    {
      id: "bundle3",
      title: "Kids Activities Ages 3-6 Bundle 3",
      size: "5 x 1 pc",
      rating: 4.6,
      ratingCount: 56,
      price: 120,
      image: "https://m.media-amazon.com/images/I/71R2H2bWlKL._AC_UF1000,1000_QL80_.jpg"
    }
  ];

  return (
    <div className="flex flex-col min-h-[100dvh] bg-[#FDFCF7] pb-24 overflow-x-hidden">
      {/* Top Background Gradient */}
      <div className="absolute top-0 left-0 right-0 h-[400px] bg-gradient-to-b from-[#FAD768] via-[#FDF5D2] to-[#FDFCF7] z-0 pointer-events-none" />

      {/* Header Content */}
      <div className="relative z-10 px-4 pt-4 pb-2 flex flex-col gap-4">
        {/* Top Row: Delivery & User */}
        <div className="flex items-start justify-between">
          <div className="flex flex-col text-left">
            <span className="text-[12px] font-extrabold text-[#3E3311] leading-none">
              Prints in
            </span>
            <span className="text-3xl font-black font-sans tracking-tight text-[#2B230B] leading-none mt-1">
              11 minutes
            </span>
            <button
              onClick={() => setIsLocationSelectorOpen(true)}
              className="flex items-center gap-0.5 mt-2 text-left active:opacity-80 transition-opacity text-[#554720]"
            >
              <span className="text-[13px] font-semibold max-w-[200px] truncate leading-none">
                {selectedLocation.name || "Select Location"}
              </span>
              <ChevronDown className="w-4 h-4 shrink-0" />
            </button>
          </div>

          <div className="flex items-center gap-2.5 mt-1">
            {/* Wallet Pill */}
            <Link to="/wallet" className="flex flex-col items-center justify-center bg-white rounded-xl shadow-sm px-2.5 py-1.5 min-w-[45px] active:scale-95 transition-transform hover:bg-neutral-50 border border-neutral-100">
              <div className="bg-[#1c7811] px-1.5 py-0.5 rounded text-[9px] font-black text-white leading-none shadow-sm flex items-center justify-center">
                ₹
              </div>
              <span className="text-[10px] font-black tracking-wide text-neutral-800 mt-0.5">₹0</span>
            </Link>

            {/* Profile Button */}
            {user ? (
              <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm text-neutral-800 hover:bg-neutral-50 border border-neutral-100">
                <User className="w-5 h-5" />
              </button>
            ) : (
              <button
                onClick={() => setIsLoginModalOpen(true)}
                className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm text-neutral-800 hover:bg-neutral-50 border border-neutral-100"
              >
                <User className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative w-full mt-3 bg-white border border-neutral-200 rounded-2xl shadow-[0_2px_8px_rgba(0,0,0,0.04)] flex items-center h-[52px] px-3.5">
          <Search className="w-5 h-5 text-neutral-800 shrink-0 stroke-[2.5]" />
          
          <input
            type="text"
            placeholder='Search "stapler"'
            readOnly
            className="flex-1 bg-transparent border-none outline-none pl-3 text-[16px] text-neutral-800 placeholder:text-neutral-500 placeholder:font-medium truncate"
          />
          
          <div className="flex items-center gap-3 shrink-0 h-full">
            <div className="h-6 w-[1px] bg-neutral-200" />
            <button type="button" className="text-neutral-800 pr-1 active:scale-90 transition-transform">
              <Mic className="w-5 h-5 stroke-[2]" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Body */}
      <div className="relative z-10 px-4 mt-6 flex flex-col gap-8">
        
        {/* Title Section */}
        <div className="flex flex-col items-center justify-center text-center">
          <h1 className="text-4xl font-black text-[#2B230B] tracking-tight">Print Store</h1>
          <p className="text-[14px] text-neutral-600 font-semibold mt-1.5">
            Blinkit ensures secure prints at every stage
          </p>
        </div>

        {/* Documents Card */}
        <div className="bg-white rounded-3xl p-5 shadow-[0_2px_12px_rgba(0,0,0,0.04)] border border-neutral-100/50 flex flex-row items-center justify-between relative overflow-hidden">
          {/* Left Side: Info */}
          <div className="flex flex-col z-10 w-3/5">
            <h2 className="text-[20px] font-black text-neutral-900 mb-3">Documents</h2>
            
            <ul className="space-y-2 mb-5">
              <li className="flex items-start gap-2 text-[13px] font-semibold text-neutral-600 leading-tight">
                <span className="text-neutral-400 mt-[2px] text-sm leading-none">✦</span>
                Price starting at ₹3/page
              </li>
              <li className="flex items-start gap-2 text-[13px] font-semibold text-neutral-600 leading-tight">
                <span className="text-neutral-400 mt-[2px] text-sm leading-none">✦</span>
                Paper quality: 70 GSM
              </li>
              <li className="flex items-start gap-2 text-[13px] font-semibold text-neutral-600 leading-tight">
                <span className="text-neutral-400 mt-[2px] text-sm leading-none">✦</span>
                Single side prints
              </li>
            </ul>

            <button className="bg-green-600 text-white px-5 py-2.5 rounded-[10px] font-bold text-[14px] w-max shadow-sm active:scale-95 transition-transform hover:bg-[#25631A]">
              Upload Files
            </button>
          </div>

          {/* Right Side: Illustration */}
          <div className="absolute -right-4 -top-2 w-[160px] h-[160px] pointer-events-none flex items-center justify-center">
            {/* We recreate the stacked documents visually */}
            <div className="relative w-full h-full">
              {/* Back doc (teal) */}
              <div className="absolute top-8 left-10 w-[90px] h-[120px] bg-[#E0F2F1] rounded-lg shadow-sm border border-teal-100 transform rotate-12 flex flex-col items-center justify-start p-2 opacity-80">
                <div className="w-8 h-8 rounded-full bg-teal-200 mb-2"></div>
                <div className="w-full h-1 bg-teal-200 mb-1 rounded-full"></div>
                <div className="w-3/4 h-1 bg-teal-200 rounded-full"></div>
              </div>
              {/* Middle doc (purple) */}
              <div className="absolute top-6 left-6 w-[95px] h-[125px] bg-[#673AB7] rounded-lg shadow-md transform rotate-6 flex flex-col p-3 text-white">
                <div className="text-[12px] font-bold mb-1">Lorem</div>
                <div className="w-full h-0.5 bg-white/30 mb-1"></div>
                <div className="flex gap-1 mb-2">
                  <div className="w-3 h-3 bg-white/40 rounded-sm"></div>
                  <div className="w-10 h-3 bg-white/20 rounded-sm"></div>
                </div>
                <div className="w-full h-1 bg-white/30 mb-1 rounded-full"></div>
                <div className="w-4/5 h-1 bg-white/30 rounded-full"></div>
              </div>
              {/* Front doc (white) */}
              <div className="absolute top-10 left-3 w-[95px] h-[130px] bg-white rounded-lg shadow-lg border border-neutral-100 transform -rotate-3 p-2 flex flex-col">
                <div className="w-12 h-1 bg-neutral-200 rounded-full mb-1"></div>
                <div className="w-10 h-1 bg-neutral-200 rounded-full mb-3"></div>
                <div className="space-y-1">
                  <div className="w-full h-0.5 bg-neutral-100"></div>
                  <div className="w-full h-0.5 bg-neutral-100"></div>
                  <div className="w-4/5 h-0.5 bg-neutral-100"></div>
                  <div className="w-full h-0.5 bg-neutral-100 mt-2"></div>
                  <div className="w-full h-0.5 bg-neutral-100"></div>
                  <div className="w-3/4 h-0.5 bg-neutral-100"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Activity Sheets Section */}
        <div className="flex flex-col gap-3">
          <h2 className="text-[20px] font-black text-neutral-900">Activity Sheets</h2>
          
          <div className="flex overflow-x-auto gap-4 pb-4 no-scrollbar -mx-4 px-4 scroll-smooth">
            {activitySheets.map((item) => (
              <div key={item.id} className="flex flex-col w-[145px] shrink-0">
                {/* Image Card */}
                <div className="bg-white rounded-2xl p-2.5 pb-8 shadow-sm border border-neutral-100 relative">
                  {/* Heart Icon */}
                  <button className="absolute top-2 right-2 z-10 w-7 h-7 rounded-full bg-white flex items-center justify-center shadow-sm">
                    <Heart className="w-4 h-4 text-neutral-400" />
                  </button>
                  
                  {/* Image */}
                  <div className="w-full aspect-[3/4] rounded-lg overflow-hidden flex items-center justify-center bg-neutral-50 mb-1">
                    <img 
                      src={item.image} 
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Print Button overlapping bottom right */}
                  <button className="absolute -bottom-3 right-2 bg-white border border-green-600 text-green-700 px-4 py-1.5 rounded-lg font-bold text-[13px] shadow-sm flex items-center justify-center active:scale-95 transition-transform bg-white">
                    Print
                  </button>
                </div>

                {/* Details */}
                <div className="flex flex-col mt-4 px-1">
                  <span className="text-[11px] font-bold text-[#3B5998] tracking-tight mb-0.5">
                    {item.size}
                  </span>
                  
                  <h3 className="text-[14px] font-bold text-neutral-900 leading-tight line-clamp-2 min-h-[40px]">
                    {item.title}
                  </h3>
                  
                  <div className="flex items-center gap-1 mt-1">
                    <div className="flex items-center text-amber-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`w-3 h-3 ${i < Math.floor(item.rating) ? 'fill-amber-400' : i === Math.floor(item.rating) && item.rating % 1 !== 0 ? 'fill-amber-400/50' : 'fill-neutral-200 text-neutral-200'}`} />
                      ))}
                    </div>
                    <span className="text-[11px] font-semibold text-neutral-500 mt-[1px]">
                      ({item.ratingCount})
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
