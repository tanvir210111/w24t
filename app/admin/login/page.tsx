"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Lock, Mail } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("admin@world24times.com");
  const [password, setPassword] = useState("••••••••");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem("w24t_admin_authed", "true");
    router.push("/admin");
  };

  return (
    <div className="min-h-screen bg-[#F0F4FA] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white border border-[#E8EEF8] rounded-2xl p-8 shadow-sm space-y-6">
        <div className="text-center space-y-2">
          <Image
            src="/images/w24t-logo.png"
            alt="World 24 Times"
            width={240}
            height={78}
            className="h-14 w-auto object-contain mx-auto"
          />
          <h1 className="text-xl font-black text-[#2B3674]">
            Newsroom Admin Sign In
          </h1>
          <p className="text-xs text-[#64748B]">
            Authorized World 24 Times editors & administrators only.
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-[#2B3674] mb-1">
              Staff Email
            </label>
            <div className="flex items-center border border-[#E8EEF8] rounded-xl px-3 py-2.5 bg-[#F8FAFC]">
              <Mail className="w-4 h-4 text-[#64748B] mr-2" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-transparent text-xs outline-none w-full text-[#0A2540]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#2B3674] mb-1">
              Password
            </label>
            <div className="flex items-center border border-[#E8EEF8] rounded-xl px-3 py-2.5 bg-[#F8FAFC]">
              <Lock className="w-4 h-4 text-[#64748B] mr-2" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="bg-transparent text-xs outline-none w-full text-[#0A2540]"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-[#0B7A43] text-white rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-[#065F34] cursor-pointer"
          >
            Sign In to Dashboard
          </button>
        </form>
      </div>
    </div>
  );
}
