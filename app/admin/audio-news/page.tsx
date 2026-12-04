"use client";

import React, { useState } from "react";
import AdminShell from "@/components/admin/AdminShell";
import { ARTICLES } from "@/data/mockNews";
import { Headphones, CheckCircle2 } from "lucide-react";

export default function AdminAudioNewsPage() {
  const [ttsEnabled, setTtsEnabled] = useState(true);
  const [defaultSpeed, setDefaultSpeed] = useState("1.0x");
  const [saved, setSaved] = useState(false);

  return (
    <AdminShell>
      <div className="max-w-[1000px] mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-black text-[#2B3674] flex items-center gap-2">
            <Headphones className="w-6 h-6 text-[#EA580C]" /> Audio News Studio
          </h1>
          <p className="text-xs text-[#64748B]">
            Configure the &quot;Listen to this Article&quot; audio player and automated voice narration settings.
          </p>
        </div>

        {saved && (
          <div className="p-3 bg-[#ECFDF5] border border-[#10B981] rounded-xl text-xs font-bold text-[#065F34] flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" /> Audio News preferences saved.
          </div>
        )}

        <div className="bg-white border border-[#E8EEF8] rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-sm text-[#2B3674]">Enable Audio Player on All Articles</h3>
              <p className="text-xs text-[#64748B]">Displays the Listen bar with 1x / 1.5x speed control.</p>
            </div>
            <input type="checkbox" checked={ttsEnabled} onChange={(e) => setTtsEnabled(e.target.checked)} className="w-4 h-4" />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#2B3674] mb-1">Default Playback Speed</label>
            <select value={defaultSpeed} onChange={(e) => setDefaultSpeed(e.target.value)} className="px-3 py-2 border border-[#E8EEF8] rounded-xl text-xs font-bold">
              <option value="1.0x">1.0x (Standard)</option>
              <option value="1.5x">1.5x (Fast)</option>
            </select>
          </div>

          <button
            type="button"
            onClick={() => setSaved(true)}
            className="px-5 py-2 bg-[#0B7A43] text-white rounded-xl text-xs font-bold cursor-pointer"
          >
            Save Audio Settings
          </button>
        </div>

        <div className="bg-white border border-[#E8EEF8] rounded-2xl p-5 space-y-3">
          <h3 className="font-bold text-sm text-[#2B3674]">Articles Ready for Audio Playback ({ARTICLES.length})</h3>
          <div className="divide-y divide-[#F4F7FC] text-xs">
            {ARTICLES.slice(0, 5).map((a) => (
              <div key={a.id} className="py-2.5 flex items-center justify-between">
                <span className="font-semibold text-[#2B3674]">{a.title}</span>
                <span className="text-[#0B7A43] font-bold">{a.readTimeMinutes} min audio</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
