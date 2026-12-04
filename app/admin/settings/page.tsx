"use client";

import React, { useState } from "react";
import AdminShell from "@/components/admin/AdminShell";
import { Settings, CheckCircle2 } from "lucide-react";

export default function AdminSettingsPage() {
  const [siteName, setSiteName] = useState("World 24 Times");
  const [tagline, setTagline] = useState("The Voice of Truth, The Power of Justice.");
  const [apiBaseUrl, setApiBaseUrl] = useState("https://api.world24times.com/v1");
  const [saved, setSaved] = useState(false);

  return (
    <AdminShell>
      <div className="max-w-[840px] mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-black text-[#2B3674] flex items-center gap-2">
            <Settings className="w-6 h-6 text-[#64748B]" /> Site Settings
          </h1>
          <p className="text-xs text-[#64748B]">Global brand metadata, SEO defaults, and Backend API endpoint configuration.</p>
        </div>

        {saved && (
          <div className="p-3 bg-[#ECFDF5] border border-[#10B981] rounded-xl text-xs font-bold text-[#065F34] flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" /> Settings saved.
          </div>
        )}

        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSaved(true);
          }}
          className="bg-white border border-[#E8EEF8] rounded-2xl p-6 space-y-4"
        >
          <div>
            <label className="block text-xs font-bold text-[#2B3674] mb-1">Publication Name</label>
            <input type="text" value={siteName} onChange={(e) => setSiteName(e.target.value)} className="w-full px-3.5 py-2 border border-[#E8EEF8] rounded-xl text-sm" />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#2B3674] mb-1">Tagline</label>
            <input type="text" value={tagline} onChange={(e) => setTagline(e.target.value)} className="w-full px-3.5 py-2 border border-[#E8EEF8] rounded-xl text-sm" />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#2B3674] mb-1">Backend REST API Base URL</label>
            <input type="url" value={apiBaseUrl} onChange={(e) => setApiBaseUrl(e.target.value)} className="w-full px-3.5 py-2 border border-[#E8EEF8] rounded-xl text-xs font-mono" />
          </div>
          <button type="submit" className="px-5 py-2.5 bg-[#0B7A43] text-white rounded-xl text-xs font-bold cursor-pointer">
            Save Site Settings
          </button>
        </form>
      </div>
    </AdminShell>
  );
}
