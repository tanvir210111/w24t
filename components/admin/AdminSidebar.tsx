"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  Image as ImageIcon,
  ChevronDown,
  PenTool,
  Zap,
  Radio,
  Headphones,
  BookOpen,
  PieChart,
  Layers,
  Users,
  Settings as SettingsIcon,
  Layout,
  Globe2,
  TrendingUp,
  Sparkles,
  HelpCircle,
  Award,
  ShieldCheck,
  Megaphone,
} from "lucide-react";

interface AdminSidebarProps {
  isOpen: boolean;
}

export default function AdminSidebar({ isOpen }: AdminSidebarProps) {
  const pathname = usePathname();
  const [expanded, setExpanded] = useState<Record<string, boolean>>({
    article: true,
    mediaLibrary: false,
  });

  const toggle = (key: string) => {
    setExpanded((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const renderSubMenu = (items: { label: string; href: string }[]) => (
    <div className="pl-9 pr-3 pt-1.5 pb-2 space-y-2">
      {items.map((item, idx) => {
        const active = pathname === item.href;
        return (
          <Link
            key={idx}
            href={item.href}
            className={`group flex items-center gap-2.5 py-0.5 text-[13px] transition-colors ${
              active
                ? "text-[#0B7A43] font-bold"
                : "text-[#0A2540] font-semibold hover:text-[#0B7A43]"
            }`}
          >
            <span
              className={`w-[6px] h-[6px] rounded-full shrink-0 ${
                active
                  ? "bg-[#0B7A43]"
                  : "border border-[#64748B] group-hover:border-[#0B7A43]"
              }`}
            />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </div>
  );

  const navItem = (
    href: string,
    label: string,
    icon: React.ReactNode
  ) => {
    const active = pathname === href;
    return (
      <Link
        href={href}
        className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-bold text-[13.5px] transition-colors ${
          active
            ? "bg-[#ECFDF5] text-[#0B7A43]"
            : "text-[#2B3674] hover:bg-[#F4F7FC]"
        }`}
      >
        {icon}
        <span>{label}</span>
      </Link>
    );
  };

  return (
    <aside
      className={`fixed lg:sticky top-[60px] left-0 z-30 h-[calc(100vh-60px)] shrink-0 bg-white border-[#E8EEF8] transition-all duration-300 ease-in-out overflow-y-auto overflow-x-hidden ${
        isOpen
          ? "w-[270px] border-r translate-x-0 opacity-100"
          : "w-0 border-r-0 -translate-x-full lg:translate-x-0 lg:w-0 opacity-0 pointer-events-none"
      }`}
    >
      <div className="w-[270px] pt-5 pb-8 pl-4 pr-3 space-y-1 text-sm select-none">
        {navItem(
          "/admin",
          "Dashboard",
          <Home className="w-[18px] h-[18px] text-[#4318FF]" />
        )}

        {/* Media Library */}
        <div>
          <button
            type="button"
            onClick={() => toggle("mediaLibrary")}
            className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl font-bold text-[13.5px] cursor-pointer ${
              expanded.mediaLibrary
                ? "bg-[#ECFDF5] text-[#0B7A43]"
                : "text-[#2B3674] hover:bg-[#F4F7FC]"
            }`}
          >
            <div className="flex items-center gap-3">
              <ImageIcon className="w-[18px] h-[18px] text-[#B45309]" />
              <span>Media Library</span>
            </div>
            <ChevronDown
              className={`w-4 h-4 transition-transform ${
                expanded.mediaLibrary ? "rotate-180 text-[#0B7A43]" : "text-[#A3AED0]"
              }`}
            />
          </button>
          {expanded.mediaLibrary &&
            renderSubMenu([
              { label: "All Media", href: "/admin/media" },
              { label: "Add Media", href: "/admin/add-media" },
            ])}
        </div>

        {/* SECTION: CONTENT */}
        <div className="pt-3.5 pb-1 px-3.5">
          <p className="text-[11px] font-black uppercase tracking-wider text-[#A3AED0]">
            CONTENT & DESKS
          </p>
        </div>

        {/* Article */}
        <div>
          <button
            type="button"
            onClick={() => toggle("article")}
            className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl font-bold text-[13.5px] cursor-pointer ${
              expanded.article
                ? "bg-[#ECFDF5] text-[#0B7A43]"
                : "text-[#2B3674] hover:bg-[#F4F7FC]"
            }`}
          >
            <div className="flex items-center gap-3">
              <PenTool className="w-[18px] h-[18px] text-[#DC2626]" />
              <span>Articles</span>
            </div>
            <ChevronDown
              className={`w-4 h-4 transition-transform ${
                expanded.article ? "rotate-180 text-[#0B7A43]" : "text-[#A3AED0]"
              }`}
            />
          </button>
          {expanded.article &&
            renderSubMenu([
              { label: "New Article", href: "/admin/new-article" },
              { label: "All Articles", href: "/admin/articles" },
              { label: "Categories", href: "/admin/categories" },
            ])}
        </div>

        {navItem(
          "/admin/auto-news",
          "Auto News & Feeds",
          <Zap className="w-[18px] h-[18px] text-[#10B981]" />
        )}
        {navItem(
          "/admin/live-updates",
          "Live Updates Studio",
          <Radio className="w-[18px] h-[18px] text-[#EF4444]" />
        )}
        {navItem(
          "/admin/countries",
          "3D Globe & Countries",
          <Globe2 className="w-[18px] h-[18px] text-[#0284C7]" />
        )}
        {navItem(
          "/admin/markets",
          "Markets & Tickers",
          <TrendingUp className="w-[18px] h-[18px] text-[#059669]" />
        )}
        {navItem(
          "/admin/daily-briefing",
          "Daily Briefing",
          <Sparkles className="w-[18px] h-[18px] text-[#D97706]" />
        )}
        {navItem(
          "/admin/explainers",
          "Explainers (Q&A)",
          <HelpCircle className="w-[18px] h-[18px] text-[#7C3AED]" />
        )}
        {navItem(
          "/admin/quiz",
          "News Quiz Manager",
          <Award className="w-[18px] h-[18px] text-[#2563EB]" />
        )}
        {navItem(
          "/admin/photo-essays",
          "Photo Essays",
          <BookOpen className="w-[18px] h-[18px] text-[#9333EA]" />
        )}
        {navItem(
          "/admin/audio-news",
          "Audio News Studio",
          <Headphones className="w-[18px] h-[18px] text-[#EA580C]" />
        )}
        {navItem(
          "/admin/polls",
          "Reader Polls",
          <PieChart className="w-[18px] h-[18px] text-[#0B7A43]" />
        )}
        {navItem(
          "/admin/corrections",
          "Corrections & Ethics",
          <ShieldCheck className="w-[18px] h-[18px] text-[#475569]" />
        )}

        {/* SECTION: CUSTOMIZATION */}
        <div className="pt-3.5 pb-1 px-3.5">
          <p className="text-[11px] font-black uppercase tracking-wider text-[#A3AED0]">
            CUSTOMIZATION
          </p>
        </div>

        {navItem(
          "/admin/customization",
          "Layout & Navigation",
          <Layout className="w-[18px] h-[18px] text-[#16A34A]" />
        )}
        {navItem(
          "/admin/advertisements",
          "Advertisements",
          <Megaphone className="w-[18px] h-[18px] text-[#7C3AED]" />
        )}

        {/* SECTION: ADVANCE */}
        <div className="pt-3.5 pb-1 px-3.5">
          <p className="text-[11px] font-black uppercase tracking-wider text-[#A3AED0]">
            ADVANCE
          </p>
        </div>

        {navItem(
          "/admin/accounts",
          "Account Management",
          <Users className="w-[18px] h-[18px] text-[#2B3674]" />
        )}
        {navItem(
          "/admin/settings",
          "Site Settings",
          <SettingsIcon className="w-[18px] h-[18px] text-[#64748B]" />
        )}
        {navItem(
          "/admin/login",
          "Login Screen Preview",
          <Layers className="w-[18px] h-[18px] text-[#94A3B8]" />
        )}
      </div>
    </aside>
  );
}
