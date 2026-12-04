"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Menu, ChevronDown, User, Settings, LogOut, Crown, ExternalLink } from "lucide-react";

interface AdminNavbarProps {
  onToggleSidebar: () => void;
  isSidebarOpen: boolean;
}

export default function AdminNavbar({
  onToggleSidebar,
  isSidebarOpen,
}: AdminNavbarProps) {
  const router = useRouter();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full h-[60px] bg-white border-b border-[#E8EEF8] flex items-center shadow-2xs text-[#0A2540]">
      {/* Left Brand Column */}
      <div
        className={`flex items-center px-4 sm:px-6 border-r border-[#E8EEF8] h-full shrink-0 transition-all duration-300 ease-in-out ${
          isSidebarOpen ? "w-[270px]" : "w-auto border-r-0 pr-4"
        }`}
      >
        <Link href="/admin" className="flex items-center gap-2.5 select-none">
          <Image
            src="/images/w24t-icon.png"
            alt="World 24 Times"
            width={34}
            height={34}
            className="w-8 h-8 object-contain rounded shrink-0"
          />
          <span className="text-[16px] font-black tracking-tight text-[#0A2540]">
            World 24 Times
          </span>
        </Link>
      </div>

      {/* Main Top Bar */}
      <div className="flex-1 flex items-center justify-between px-4 sm:px-6 h-full min-w-0">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onToggleSidebar}
            aria-label="Toggle Sidebar"
            className="p-1.5 -ml-1.5 rounded-lg text-[#0B7A43] hover:bg-[#F4F7FC] transition-colors cursor-pointer"
          >
            <Menu className="w-5 h-5 stroke-[2.2]" />
          </button>

          <Link
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[12px] font-bold text-[#0B7A43] hover:text-[#065F34] tracking-wide uppercase transition-colors"
          >
            <span>VIEW NEWSPAPER</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Admin Profile Dropdown */}
        <div className="relative" ref={dropdownRef}>
          <button
            type="button"
            onClick={() => setDropdownOpen((p) => !p)}
            className="flex items-center gap-2 p-1 pl-1.5 pr-2 rounded-full hover:bg-[#F4F7FC] transition-colors cursor-pointer select-none"
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#FF6B4A] to-[#F97316] flex items-center justify-center text-white shrink-0">
              <Crown className="w-4 h-4 text-amber-200 fill-amber-200" />
            </div>
            <div className="hidden sm:flex flex-col text-left">
              <span className="text-xs font-bold text-[#2B3674] leading-tight">
                Eleanor Vance
              </span>
              <span className="text-[10px] text-emerald-600 font-semibold leading-tight">
                Super Admin
              </span>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-[#64748B]" />
          </button>

          {dropdownOpen && (
            <div className="absolute right-0 mt-2 w-52 bg-white rounded-xl shadow-lg border border-[#E8EEF8] py-2 text-xs z-50">
              <Link
                href="/admin/accounts"
                onClick={() => setDropdownOpen(false)}
                className="flex items-center gap-2.5 px-4 py-2 text-[#2B3674] hover:bg-[#F4F7FC] font-semibold"
              >
                <User className="w-4 h-4" /> Account Management
              </Link>
              <Link
                href="/admin/settings"
                onClick={() => setDropdownOpen(false)}
                className="flex items-center gap-2.5 px-4 py-2 text-[#2B3674] hover:bg-[#F4F7FC] font-semibold"
              >
                <Settings className="w-4 h-4" /> Site Settings
              </Link>
              <div className="my-1 border-t border-[#E8EEF8]" />
              <button
                type="button"
                onClick={() => {
                  setDropdownOpen(false);
                  localStorage.removeItem("w24t_admin_authed");
                  router.push("/admin/login");
                }}
                className="w-full flex items-center gap-2.5 px-4 py-2 text-red-600 hover:bg-red-50 font-semibold cursor-pointer"
              >
                <LogOut className="w-4 h-4" /> Sign Out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
