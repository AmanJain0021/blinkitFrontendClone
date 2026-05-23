import React from "react";
import { ArrowLeft, Settings, ChevronRight, Smartphone, Wifi, CreditCard } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Wallet() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col min-h-[100dvh] w-full bg-[#F5F6FA] relative overflow-hidden font-sans pb-8">
      {/* Dynamic Gradient Background */}
      <div className="absolute top-0 left-0 right-0 h-[600px] bg-gradient-to-b from-[#F5C246] via-[#FCE58D] to-[#F5F6FA] z-0 pointer-events-none" />

      {/* Top Navigation */}
      <div className="relative z-10 px-4 pt-4 flex items-center justify-between">
        <button 
          onClick={() => navigate(-1)}
          className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm text-neutral-800 active:scale-90 transition-transform"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm text-neutral-800 active:scale-90 transition-transform">
          <Settings className="w-5 h-5" />
        </button>
      </div>

      {/* Header section (Wallet icon & Text) */}
      <div className="relative z-10 flex flex-col items-center mt-6">
        {/* 3D Wallet Representation */}
        <div className="w-[100px] h-[80px] relative flex items-center justify-center transform -rotate-12 mb-6">
          <div className="absolute inset-0 bg-[#307D21] rounded-2xl transform skew-x-12 shadow-[0_15px_15px_-5px_rgba(48,125,33,0.4)]" />
          <div className="absolute inset-0 bg-[#3E9C2E] rounded-2xl transform origin-bottom-left scale-y-95 scale-x-105 shadow-inner" />
          <div className="absolute top-0 right-0 w-[80%] h-1/2 bg-[#48B036] rounded-tr-2xl rounded-bl-3xl opacity-40" />
          <span className="relative text-white font-bold text-4xl transform rotate-12 drop-shadow-md">₹</span>
        </div>

        <h2 className="text-[22px] font-black tracking-tight text-neutral-900 leading-none">
          blinkit
        </h2>
        <h1 className="text-[38px] font-black tracking-widest text-neutral-900 leading-none mt-1">
          MONEY
        </h1>
      </div>

      {/* Features List */}
      <div className="relative z-10 px-4 mt-10 flex flex-col gap-3">
        
        {/* Feature 1 */}
        <div className="bg-[#FEF8E3]/90 backdrop-blur-sm rounded-2xl p-4 flex items-start gap-4 shadow-sm border border-white/50">
          <div className="w-[45px] h-[55px] bg-white rounded-xl shadow-sm border border-neutral-100 flex items-center justify-center shrink-0 p-1 relative overflow-hidden">
            <Smartphone className="w-6 h-6 text-[#F5C246] absolute z-0 opacity-20" />
            <img src="https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=64" alt="tap" className="w-full h-full object-contain mix-blend-multiply opacity-50" />
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2B230B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect><line x1="12" y1="18" x2="12.01" y2="18"></line><circle cx="12" cy="11" r="3" fill="#F5C246" stroke="none"></circle></svg>
            </div>
          </div>
          <div className="flex flex-col">
            <h3 className="text-[15px] font-black text-neutral-900 leading-snug">Single tap payments</h3>
            <p className="text-[12px] font-semibold text-neutral-700 leading-snug mt-1">
              Enjoy seamless payments without the wait for OTPs
            </p>
          </div>
        </div>

        {/* Feature 2 */}
        <div className="bg-[#FEF8E3]/80 backdrop-blur-sm rounded-2xl p-4 flex items-start gap-4 shadow-sm border border-white/50">
          <div className="w-[45px] h-[55px] bg-white rounded-xl shadow-sm border border-neutral-100 flex items-center justify-center shrink-0 p-1 relative overflow-hidden">
             <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2B230B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect><line x1="12" y1="18" x2="12.01" y2="18"></line><path d="M9 8h.01M15 8h.01M9 12h.01M15 12h.01" strokeWidth="2"></path></svg>
            </div>
          </div>
          <div className="flex flex-col">
            <h3 className="text-[15px] font-black text-neutral-900 leading-snug">Zero failures</h3>
            <p className="text-[12px] font-semibold text-neutral-700 leading-snug mt-1">
              Zero payment failures ensure you never miss an order
            </p>
          </div>
        </div>

        {/* Feature 3 */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 flex items-start gap-4 shadow-sm border border-white/50">
          <div className="w-[45px] h-[55px] bg-white rounded-xl shadow-sm border border-neutral-100 flex items-center justify-center shrink-0 p-1 relative overflow-hidden">
             <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2B230B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="6" width="20" height="12" rx="2"></rect><path d="M2 10h20"></path><path d="M15 14h.01"></path><circle cx="12" cy="14" r="3" fill="#F5C246" stroke="none"></circle></svg>
            </div>
          </div>
          <div className="flex flex-col">
            <h3 className="text-[15px] font-black text-neutral-900 leading-snug">Real-time refunds</h3>
            <p className="text-[12px] font-semibold text-neutral-700 leading-snug mt-1">
              No need to wait for refunds. Blinkit Money refunds are instant!
            </p>
          </div>
        </div>

      </div>

      {/* Add Money Button */}
      <div className="relative z-10 px-4 mt-8">
        <button className="w-full bg-[#307D21] hover:bg-[#26691A] text-white py-4 rounded-2xl font-bold text-[16px] shadow-sm active:scale-[0.98] transition-all">
          Add Money
        </button>
      </div>

      {/* Gift Card Section */}
      <div className="relative z-10 px-4 mt-6">
        <div className="bg-white rounded-2xl p-4 flex items-center justify-between shadow-[0_2px_12px_rgba(0,0,0,0.03)] border border-neutral-100/60 active:scale-[0.98] transition-transform">
          <div className="flex items-center gap-4">
            <div className="w-12 h-10 bg-[#FFF9E6] rounded-lg flex items-center justify-center overflow-hidden shrink-0 border border-amber-100">
              {/* Gift icon representation */}
              <div className="relative w-8 h-6 bg-[#C6412D] rounded-sm transform rotate-[-5deg]">
                <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-1.5 bg-[#EBC068]" />
                <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-1.5 bg-[#EBC068]" />
                <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-2 border-2 border-[#EBC068] rounded-full" />
              </div>
            </div>
            <div className="flex flex-col text-left">
              <h4 className="text-[14px] font-black text-neutral-900">Claim Gift Card</h4>
              <p className="text-[12px] font-semibold text-neutral-500 mt-0.5">
                Enter gift card details to claim your gift card
              </p>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-neutral-400 shrink-0" />
        </div>
      </div>

      {/* Watermark text */}
      <div className="relative z-10 mt-12 mb-8 px-8 text-center pointer-events-none">
        <h2 className="text-[28px] font-black text-neutral-200/80 leading-tight uppercase tracking-wide">
          Enjoy seamless<br />one tap payments
        </h2>
      </div>

    </div>
  );
}
