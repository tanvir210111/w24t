"use client";

import React, { useState } from "react";
import AdminShell from "@/components/admin/AdminShell";
import { DAILY_BRIEFING } from "@/data/mockNews";
import { DailyBriefingItem } from "@/types/news";
import { Sparkles, Plus, Trash2 } from "lucide-react";

export default function AdminDailyBriefingPage() {
  const [items, setItems] = useState<DailyBriefingItem[]>(DAILY_BRIEFING);
  const [headline, setHeadline] = useState("");
  const [summary, setSummary] = useState("");
  const [country, setCountry] = useState("Global");

  const addItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!headline.trim()) return;
    setItems((p) => [
      ...p,
      {
        id: `db-${Date.now()}`,
        order: p.length + 1,
        category: "World",
        country,
        headline: headline.trim(),
        summary: summary.trim(),
        articleSlug: "global-climate-finance-accord-reached-at-geneva-summit",
      },
    ]);
    setHeadline("");
    setSummary("");
  };

  return (
    <AdminShell>
      <div className="max-w-[1000px] mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-black text-[#2B3674] flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-[#D97706]" /> Daily Briefing Manager
          </h1>
          <p className="text-xs text-[#64748B]">
            Curate the 5-card &quot;Today in 5 Minutes&quot; digest strip on the Front Page.
          </p>
        </div>

        <form onSubmit={addItem} className="bg-white border border-[#E8EEF8] rounded-2xl p-5 grid grid-cols-1 sm:grid-cols-4 gap-3 items-end">
          <div>
            <label className="block text-[11px] font-bold mb-1">Country / Tag</label>
            <input type="text" value={country} onChange={(e) => setCountry(e.target.value)} className="w-full px-3 py-2 border border-[#E8EEF8] rounded-xl text-xs" />
          </div>
          <div>
            <label className="block text-[11px] font-bold mb-1">Headline</label>
            <input type="text" required value={headline} onChange={(e) => setHeadline(e.target.value)} placeholder="Briefing title" className="w-full px-3 py-2 border border-[#E8EEF8] rounded-xl text-xs" />
          </div>
          <div>
            <label className="block text-[11px] font-bold mb-1">1-Line Summary</label>
            <input type="text" required value={summary} onChange={(e) => setSummary(e.target.value)} placeholder="Short summary..." className="w-full px-3 py-2 border border-[#E8EEF8] rounded-xl text-xs" />
          </div>
          <button type="submit" className="py-2 bg-[#0B7A43] text-white rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1 cursor-pointer">
            <Plus className="w-4 h-4" /> Add Digest
          </button>
        </form>

        <div className="space-y-3">
          {items.map((item, idx) => (
            <div key={item.id} className="bg-white border border-[#E8EEF8] rounded-2xl p-4 flex items-center justify-between gap-4">
              <div>
                <span className="text-[10px] font-bold uppercase text-[#64748B]">
                  0{idx + 1} • {item.category} • {item.country}
                </span>
                <h3 className="font-bold text-sm text-[#2B3674]">{item.headline}</h3>
                <p className="text-xs text-[#64748B]">{item.summary}</p>
              </div>
              <button type="button" onClick={() => setItems((p) => p.filter((x) => x.id !== item.id))} className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg cursor-pointer">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </AdminShell>
  );
}
