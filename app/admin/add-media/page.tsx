"use client";

import React, { useState } from "react";
import AdminShell from "@/components/admin/AdminShell";
import { Upload, CheckCircle2 } from "lucide-react";

export default function AdminAddMediaPage() {
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [credit, setCredit] = useState("");
  const [saved, setSaved] = useState(false);

  return (
    <AdminShell>
      <div className="max-w-[720px] mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-black text-[#2B3674]">Add New Media</h1>
          <p className="text-xs text-[#64748B]">Register an image, video, or audio asset into the newsroom library.</p>
        </div>

        {saved && (
          <div className="p-3.5 bg-[#ECFDF5] border border-[#10B981] rounded-xl text-xs font-bold text-[#065F34] flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" /> Media asset queued for upload (ready for Backend POST /api/media).
          </div>
        )}

        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSaved(true);
            setTitle("");
            setUrl("");
            setCredit("");
          }}
          className="bg-white border border-[#E8EEF8] rounded-2xl p-6 space-y-4"
        >
          <div>
            <label className="block text-xs font-bold text-[#2B3674] mb-1">Asset Title *</label>
            <input type="text" required value={title} onChange={(e) => setTitle(e.target.value)} className="w-full px-3.5 py-2 border border-[#E8EEF8] rounded-xl text-sm" />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#2B3674] mb-1">Media URL *</label>
            <input type="url" required value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://..." className="w-full px-3.5 py-2 border border-[#E8EEF8] rounded-xl text-xs" />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#2B3674] mb-1">Photo / Source Credit</label>
            <input type="text" value={credit} onChange={(e) => setCredit(e.target.value)} placeholder="e.g. Reuters / Staff" className="w-full px-3.5 py-2 border border-[#E8EEF8] rounded-xl text-xs" />
          </div>
          <button type="submit" className="px-5 py-2.5 bg-[#0B7A43] text-white rounded-xl text-xs font-bold inline-flex items-center gap-2 cursor-pointer">
            <Upload className="w-4 h-4" /> Save Media Asset
          </button>
        </form>
      </div>
    </AdminShell>
  );
}
