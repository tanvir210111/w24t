"use client";

import React, { useState } from "react";
import AdminShell from "@/components/admin/AdminShell";
import { PHOTO_ESSAYS } from "@/data/mockNews";
import { BookOpen, Plus, Trash2 } from "lucide-react";

export default function AdminPhotoEssaysPage() {
  const [essays, setEssays] = useState(PHOTO_ESSAYS);
  const [title, setTitle] = useState("");
  const [country, setCountry] = useState("Bangladesh");

  return (
    <AdminShell>
      <div className="max-w-[1000px] mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-black text-[#2B3674] flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-[#9333EA]" /> Photo Essays & Visual Stories
          </h1>
          <p className="text-xs text-[#64748B]">Manage full-bleed photojournalism features showcased on the Front Page.</p>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!title.trim()) return;
            setEssays((p) => [
              {
                id: `pe-${Date.now()}`,
                slug: title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
                title: title.trim(),
                subtitle: "Visual Dispatch",
                photographer: "Staff Photographer",
                country,
                publishedAt: new Date().toISOString(),
                coverImage: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200&q=80",
                slides: [],
              },
              ...p,
            ]);
            setTitle("");
          }}
          className="bg-white border border-[#E8EEF8] rounded-2xl p-5 grid grid-cols-1 sm:grid-cols-3 gap-3 items-end"
        >
          <div>
            <label className="block text-[11px] font-bold mb-1">Essay Title</label>
            <input type="text" required value={title} onChange={(e) => setTitle(e.target.value)} className="w-full px-3 py-2 border border-[#E8EEF8] rounded-xl text-xs" />
          </div>
          <div>
            <label className="block text-[11px] font-bold mb-1">Country</label>
            <input type="text" value={country} onChange={(e) => setCountry(e.target.value)} className="w-full px-3 py-2 border border-[#E8EEF8] rounded-xl text-xs" />
          </div>
          <button type="submit" className="py-2 bg-[#0B7A43] text-white rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1 cursor-pointer">
            <Plus className="w-4 h-4" /> Create Essay
          </button>
        </form>

        <div className="space-y-3">
          {essays.map((pe) => (
            <div key={pe.id} className="bg-white border border-[#E8EEF8] rounded-2xl p-4 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase text-[#9333EA]">{pe.country} • By {pe.photographer}</span>
                <h3 className="font-bold text-sm text-[#2B3674]">{pe.title}</h3>
              </div>
              <button type="button" onClick={() => setEssays((p) => p.filter((x) => x.id !== pe.id))} className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg cursor-pointer">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </AdminShell>
  );
}
