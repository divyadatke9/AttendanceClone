import React, { useState } from "react";
import { Eye, EyeOff, User, Lock } from "lucide-react";

export default function Loginpage() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div
      className="
        min-h-screen relative overflow-hidden
        flex items-center justify-center
        animated-bg
      "
    >
      {/* ========= ORBIT RINGS ========= */}
      <div className="absolute w-[520px] h-[520px] orbit-ring top-24 left-10" />
      <div className="absolute w-[620px] h-[620px] orbit-ring-2 top-10 right-6" />

      {/* ========= SPARK PARTICLES ========= */}
      {[...Array(5)].map((_, i) => (
        <div
          key={i}
          className="absolute w-2 h-2 rounded-full bg-white/70 spark"
          style={{ left: `${18 + i * 10}%`, bottom: `${15 + i * 12}%` }}
        />
      ))}

      {/* ========= SOFT GLASS OVERLAY (LIGHT) ========= */}
      <div className="absolute inset-0 bg-white/5 backdrop-blur-[2px]" />

      {/* ========= LOGIN CARD ========= */}
      <div
        className="
          relative w-[94%] max-w-lg
          rounded-2xl
          bg-gradient-to-br from-[#01275A]/85 to-[#007649]/85
          backdrop-blur-2xl
          border border-white/30 shadow-2xl
          px-6 py-10 sm:px-10 sm:py-12
        "
      >
        <h2 className="text-center text-2xl font-semibold text-white mb-4">
          Login
        </h2>

        <p className="text-center text-white/75 text-sm mb-6">
          Sign in to your Leave Application Portal
        </p>

        {/* USERNAME */}
        <div className="relative mb-5">
          <div className="absolute left-4 top-1/2 -translate-y-1/2 z-10">
            <User size={18} strokeWidth={2.4} className="text-white" />
          </div>

          <input
            type="text"
            placeholder="Username"
            className="
              w-full rounded-xl pl-12 pr-4 py-3 text-sm
              bg-white/25 backdrop-blur-md
              border border-white/40 text-white placeholder:text-white/70
              focus:border-[#007649] focus:ring-2 focus:ring-[#007649]/40
              transition-all duration-200
            "
          />
        </div>

        {/* PASSWORD */}
        <div className="relative mb-5">
          <div className="absolute left-4 top-1/2 -translate-y-1/2 z-10">
            <Lock size={18} strokeWidth={2.4} className="text-white" />
          </div>

          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            className="
              w-full rounded-xl pl-12 pr-12 py-3 text-sm
              bg-white/25 backdrop-blur-md
              border border-white/40 text-white placeholder:text-white/70
              focus:border-[#007649] focus:ring-2 focus:ring-[#007649]/40
              transition-all duration-200
            "
          />

          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-3 text-white z-10"
          >
            {showPassword
              ? <EyeOff size={18} strokeWidth={2.4} />
              : <Eye size={18} strokeWidth={2.4} />}
          </button>
        </div>

        {/* REMEMBER / FORGOT */}
        <div className="flex justify-between text-xs text-white mb-6">
          <label className="flex gap-2">
            <input type="checkbox" className="accent-[#007649]" />
            Remember me
          </label>
          <button className="underline hover:text-gray-200 transition">
            Forgot password?
          </button>
        </div>

        {/* LOGIN BUTTON */}
        <button
          className="
            w-full rounded-xl py-3 text-sm font-semibold
            bg-[#01275A] border border-white/40 text-white
            shadow-lg hover:bg-[#007649]
            transition-all duration-200
          "
        >
          Login
        </button>

        <p className="text-center text-xs mt-6 text-white/90">
          Don’t have an account?{" "}
          <span className="underline cursor-pointer hover:text-gray-200">
            Register
          </span>
        </p>
      </div>
    </div>
  );
}
