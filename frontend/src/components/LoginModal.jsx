import React, { useState, useEffect } from "react";
import { useApp } from "../context/AppContext";
import { X, Phone, Lock, Eye, AlertCircle } from "lucide-react";

export default function LoginModal() {
  const { isLoginModalOpen, setIsLoginModalOpen, loginUser } = useApp();
  const [phoneNumber, setPhoneNumber] = useState("");
  const [otpMode, setOtpMode] = useState(false);
  const [otpCode, setOtpCode] = useState("");
  const [timer, setTimer] = useState(30);
  const [error, setError] = useState("");

  useEffect(() => {
    let interval = null;
    if (otpMode && timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [otpMode, timer]);

  if (!isLoginModalOpen) return null;

  const handlePhoneSubmit = (e) => {
    e.preventDefault();
    if (phoneNumber.length !== 10) {
      setError("Please enter a valid 10-digit mobile number");
      return;
    }
    setError("");
    setOtpMode(true);
    setTimer(30);
  };

  const handleOtpSubmit = (e) => {
    e.preventDefault();
    if (otpCode.length !== 4) {
      setError("OTP must be a 4-digit code");
      return;
    }
    setError("");
    loginUser(phoneNumber);
    // Reset states
    setOtpMode(false);
    setPhoneNumber("");
    setOtpCode("");
  };

  const handleResendOtp = () => {
    setTimer(30);
    setError("");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end lg:items-center justify-center p-0 lg:p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm"
        onClick={() => setIsLoginModalOpen(false)}
      />

      {/* Sheet Modal */}
      <div className="relative bg-white w-full lg:max-w-md rounded-t-2xl lg:rounded-2xl max-h-[90vh] z-10 flex flex-col p-6 shadow-2xl animate-slide-up select-none">
        {/* Close Button */}
        <button
          onClick={() => setIsLoginModalOpen(false)}
          className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-neutral-100 transition-colors text-blinkit-dark"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Brand Logo header */}
        <div className="text-center mt-3 mb-6">
          <span className="text-4xl font-black tracking-tight select-none block">
            <span className="text-blinkit-yellow">blink</span>
            <span className="text-blinkit-green">it</span>
          </span>
          <p className="text-xs font-semibold text-blinkit-gray mt-1">
            India's last minute app
          </p>
        </div>

        {error && (
          <div className="mb-4 bg-red-50 border border-red-200 text-red-600 rounded-xl px-4 py-3 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span className="font-semibold">{error}</span>
          </div>
        )}

        {!otpMode ? (
          /* Phone Input View */
          <form onSubmit={handlePhoneSubmit} className="space-y-5">
            <div className="text-center">
              <h3 className="font-extrabold text-blinkit-dark text-lg leading-tight">
                Log in or Sign up
              </h3>
              <p className="text-xs text-blinkit-gray mt-1 font-medium">
                Enter your mobile number to get started
              </p>
            </div>

            <div className="relative">
              <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-blinkit-gray font-bold text-sm">
                <span>+91</span>
                <span className="h-4 border-l border-neutral-300 mx-2" />
              </div>
              <input
                type="tel"
                pattern="[0-9]{10}"
                maxLength={10}
                placeholder="Enter Mobile Number"
                value={phoneNumber}
                onChange={(e) => {
                  setPhoneNumber(e.target.value.replace(/\D/g, ""));
                  setError("");
                }}
                className="w-full bg-neutral-50 hover:bg-neutral-100 focus:bg-white text-sm text-blinkit-dark pl-16 pr-4 py-3.5 rounded-xl border border-neutral-200 focus:border-blinkit-green focus:outline-none transition-all font-bold tracking-wide"
                required
                autoFocus
              />
            </div>

            <button
              type="submit"
              disabled={phoneNumber.length !== 10}
              className={`w-full py-3.5 rounded-xl text-sm font-bold shadow-md hover:shadow-lg transition-all ${
                phoneNumber.length === 10
                  ? "bg-blinkit-green hover:bg-blinkit-greenHover text-white"
                  : "bg-neutral-100 text-neutral-400 cursor-not-allowed shadow-none"
              }`}
            >
              Continue
            </button>
          </form>
        ) : (
          /* OTP Input View */
          <form onSubmit={handleOtpSubmit} className="space-y-5">
            <div className="text-center">
              <h3 className="font-extrabold text-blinkit-dark text-lg leading-tight">
                Verify Mobile Number
              </h3>
              <p className="text-xs text-blinkit-gray mt-1 font-semibold">
                OTP sent to +91 {phoneNumber}
              </p>
              <button
                type="button"
                onClick={() => setOtpMode(false)}
                className="text-blinkit-green text-xs font-extrabold hover:underline mt-1"
              >
                Change Number
              </button>
            </div>

            <div className="relative">
              <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-blinkit-gray">
                <Lock className="w-4 h-4" />
              </div>
              <input
                type="text"
                pattern="[0-9]{4}"
                maxLength={4}
                placeholder="Enter 4-Digit OTP"
                value={otpCode}
                onChange={(e) => {
                  setOtpCode(e.target.value.replace(/\D/g, ""));
                  setError("");
                }}
                className="w-full bg-neutral-50 hover:bg-neutral-100 focus:bg-white text-sm text-blinkit-dark pl-11 pr-4 py-3.5 rounded-xl border border-neutral-200 focus:border-blinkit-green focus:outline-none transition-all text-center tracking-[1em] font-black"
                required
                autoFocus
              />
              <span className="absolute right-4 inset-y-0 flex items-center text-xs text-neutral-400 font-bold select-none">
                (Try: 1234)
              </span>
            </div>

            <button
              type="submit"
              disabled={otpCode.length !== 4}
              className={`w-full py-3.5 rounded-xl text-sm font-bold shadow-md hover:shadow-lg transition-all ${
                otpCode.length === 4
                  ? "bg-blinkit-green hover:bg-blinkit-greenHover text-white"
                  : "bg-neutral-100 text-neutral-400 cursor-not-allowed shadow-none"
              }`}
            >
              Verify & Proceed
            </button>

            <div className="text-center">
              {timer > 0 ? (
                <p className="text-xs text-blinkit-gray font-medium">
                  Resend OTP in <span className="font-bold">{timer}s</span>
                </p>
              ) : (
                <button
                  type="button"
                  onClick={handleResendOtp}
                  className="text-blinkit-green text-xs font-extrabold hover:underline"
                >
                  Resend OTP
                </button>
              )}
            </div>
          </form>
        )}

        {/* T&C Notice */}
        <p className="text-[10px] text-center text-neutral-400 font-medium leading-relaxed mt-6">
          By continuing, you agree to our Terms of Service, Privacy Policy, and Content Policies.
        </p>
      </div>
    </div>
  );
}
