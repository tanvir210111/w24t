"use client";

import React, { useState } from "react";
import AdminShell from "@/components/admin/AdminShell";
import { Layout, CheckCircle2 } from "lucide-react";

export default function AdminCustomizationPage() {
  const [showMarkets, setShowMarkets] = useState(true);
  const [showBreaking, setShowBreaking] = useState(true);
  const [showGlobe, setShowGlobe] = useState(true);
  const [showBriefing, setShowBriefing] = useState(true);
  const [saved, setSaved] = useState(false);

  return (
    <AdminShell>
      <div className="max-w-[900px] mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-black text-[#2B3674] flex items-center gap-2">
            <Layout className="w-6 h-6 text-[#16A34A]" /> Layout & Navigation Customization
          </h1>
          <p className="text-xs text-[#64748B]">Toggle major newspaper modules on the public Front Page.</p>
        </div>

        {saved && (
          <div className="p-3 bg-[#ECFDF5] border border-[#10B981] rounded-xl text-xs font-bold text-[#065F34] flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" /> Layout settings updated.
          </div>
        )}

        <div className="bg-white border border-[#E8EEF8] rounded-2xl p-6 space-y-4 text-sm">
          {[
            { label: "Markets & Currency Ticker Strip", val: showMarkets, set: setShowMarkets },
            { label: "Breaking News Scrolling Bar", val: showBreaking, set: setShowBreaking },
            { label: "Colored 3D Interactive World Globe", val: showGlobe, set: setShowGlobe },
            { label: "Daily Briefing ('Today in 5 Minutes')", val: showBriefing, set: setShowBriefing },
          ].map((row, idx) => (
            <label key={idx} className="flex items-center justify-between py-2 border-b border-[#F4F7FC] last:border-b-0 cursor-pointer">
              <span className="font-bold text-[#2B3674] text-xs">{row.label}</span>
              <input type="checkbox" checked={row.val} onChange={(e) => row.set(e.target.checked)} className="w-4 h-4" />
            </label>
          ))}

          <button type="button" onClick={() => setSaved(true)} className="px-5 py-2.5 bg-[#0B7A43] text-white rounded-xl text-xs font-bold cursor-pointer">
            Save Layout Config
          </button>
        </div>
      </div>
    </AdminShell>
  );
}
