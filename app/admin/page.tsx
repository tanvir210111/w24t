"use client";

import React from "react";
import Link from "next/link";
import AdminShell from "@/components/admin/AdminShell";
import {
  ARTICLES,
  AUTO_NEWS_SOURCES,
  CATEGORIES,
  LIVE_UPDATES,
} from "@/data/mockNews";
import { COUNTRIES } from "@/data/countries";
import {
  FileText,
  Globe2,
  Zap,
  Eye,
  Plus,
  Radio,
  ArrowUpRight,
} from "lucide-react";

export default function AdminDashboardPage() {
  const totalViews = ARTICLES.reduce((s, a) => s + a.views, 0);
  const breakingCount = ARTICLES.filter((a) => a.isBreaking).length;
  const autoImported = AUTO_NEWS_SOURCES.reduce((s, f) => s + f.articlesImported, 0);

  const stats = [
    {
      label: "Total Published Articles",
      value: ARTICLES.length.toString(),
      sub: `${breakingCount} Breaking active`,
      icon: <FileText className="w-5 h-5 text-[#4318FF]" />,
      bg: "bg-[#EEF2FF]",
    },
    {
      label: "Active Country Desks",
      value: COUNTRIES.length.toString(),
      sub: "7 Continents covered on 3D Globe",
      icon: <Globe2 className="w-5 h-5 text-[#0284C7]" />,
      bg: "bg-[#E0F2FE]",
    },
    {
      label: "Auto News Imported",
      value: autoImported.toString(),
      sub: `${AUTO_NEWS_SOURCES.filter((f) => f.enabled).length} Active Wire Feeds`,
      icon: <Zap className="w-5 h-5 text-[#10B981]" />,
      bg: "bg-[#ECFDF5]",
    },
    {
      label: "Total Article Views",
      value: totalViews.toLocaleString(),
      sub: "+18.4% vs last 24h",
      icon: <Eye className="w-5 h-5 text-[#F59E0B]" />,
      bg: "bg-[#FEF3C7]",
    },
  ];

  return (
    <AdminShell>
      <div className="max-w-[1280px] mx-auto space-y-6">
        {/* Top Greeting & Quick Action */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-[#2B3674]">
              Editorial Dashboard
            </h1>
            <p className="text-xs font-medium text-[#64748B] mt-0.5">
              World 24 Times Newsroom Control Center — Manage global desks, 3D globe, auto-news & special features.
            </p>
          </div>
          <div className="flex items-center gap-2.5">
            <Link
              href="/admin/auto-news"
              className="px-4 py-2 bg-white border border-[#E8EEF8] text-[#0B7A43] rounded-xl text-xs font-bold hover:bg-[#ECFDF5] inline-flex items-center gap-1.5"
            >
              <Zap className="w-4 h-4" /> Auto News
            </Link>
            <Link
              href="/admin/new-article"
              className="px-4 py-2 bg-[#0B7A43] text-white rounded-xl text-xs font-bold hover:bg-[#065F34] inline-flex items-center gap-1.5 shadow-xs"
            >
              <Plus className="w-4 h-4" /> New Article
            </Link>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {stats.map((st, idx) => (
            <div
              key={idx}
              className="bg-white border border-[#E8EEF8] rounded-2xl p-5 flex items-start justify-between shadow-2xs"
            >
              <div>
                <p className="text-xs font-bold text-[#A3AED0]">{st.label}</p>
                <p className="text-2xl font-black text-[#2B3674] mt-1">
                  {st.value}
                </p>
                <p className="text-[11px] font-semibold text-[#0B7A43] mt-1">
                  {st.sub}
                </p>
              </div>
              <div className={`p-3 rounded-xl ${st.bg}`}>{st.icon}</div>
            </div>
          ))}
        </div>

        {/* Middle Row: Feature Shortcuts + Live Wire Status */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 bg-white border border-[#E8EEF8] rounded-2xl p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-extrabold text-[#2B3674]">
                Recent Published Dispatches
              </h2>
              <Link
                href="/admin/articles"
                className="text-xs font-bold text-[#0B7A43] hover:underline inline-flex items-center gap-1"
              >
                Manage All <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-[#E8EEF8] text-[#A3AED0] uppercase text-[10px]">
                    <th className="pb-2.5 font-bold">Headline</th>
                    <th className="pb-2.5 font-bold">Section</th>
                    <th className="pb-2.5 font-bold">Country</th>
                    <th className="pb-2.5 font-bold">Views</th>
                    <th className="pb-2.5 font-bold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F4F7FC]">
                  {ARTICLES.slice(0, 6).map((art) => (
                    <tr key={art.id} className="hover:bg-[#F8FAFC]">
                      <td className="py-3 pr-4 font-bold text-[#2B3674] max-w-xs truncate">
                        {art.title}
                      </td>
                      <td className="py-3 pr-3 font-semibold text-[#64748B]">
                        {art.category}
                      </td>
                      <td className="py-3 pr-3 font-semibold text-[#0284C7]">
                        {art.country}
                      </td>
                      <td className="py-3 pr-3 font-bold">
                        {art.views.toLocaleString()}
                      </td>
                      <td className="py-3">
                        <span className="px-2 py-0.5 rounded-full bg-[#ECFDF5] text-[#0B7A43] font-bold text-[10px]">
                          {art.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-5">
            {/* Live Updates Status */}
            <div className="bg-white border border-[#E8EEF8] rounded-2xl p-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase text-red-600">
                  <Radio className="w-4 h-4" /> Active Live Desk
                </span>
                <Link href="/admin/live-updates" className="text-xs font-bold text-[#0B7A43] hover:underline">
                  Post Update
                </Link>
              </div>
              <p className="text-sm font-bold text-[#2B3674]">
                {LIVE_UPDATES[0]?.eventTitle}
              </p>
              <p className="text-xs text-[#64748B]">
                {LIVE_UPDATES.length} live timeline entries published today.
              </p>
            </div>

            {/* Section Distribution */}
            <div className="bg-white border border-[#E8EEF8] rounded-2xl p-5 space-y-3">
              <h3 className="text-sm font-extrabold text-[#2B3674]">
                Editorial Sections ({CATEGORIES.length})
              </h3>
              <div className="space-y-2">
                {CATEGORIES.slice(0, 5).map((cat) => (
                  <div key={cat.id} className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#2B3674]">{cat.name}</span>
                    <span className="font-bold text-[#64748B]">{cat.articleCount} articles</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
