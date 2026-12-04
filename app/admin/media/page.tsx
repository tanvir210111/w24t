"use client";

import React, { useState } from "react";
import Link from "next/link";
import AdminShell from "@/components/admin/AdminShell";
import { MEDIA_ITEMS } from "@/data/mockNews";
import { MediaItem } from "@/types/news";
import { Plus, Copy, Trash2 } from "lucide-react";

export default function AdminMediaPage() {
  const [items, setItems] = useState<MediaItem[]>(MEDIA_ITEMS);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  return (
    <AdminShell>
      <div className="max-w-[1200px] mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-black text-[#2B3674]">Media Library</h1>
            <p className="text-xs text-[#64748B]">Manage newsroom photography, video thumbnails, and audio assets.</p>
          </div>
          <Link href="/admin/add-media" className="px-4 py-2 bg-[#0B7A43] text-white rounded-xl text-xs font-bold inline-flex items-center gap-1.5">
            <Plus className="w-4 h-4" /> Add Media
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((m) => (
            <div key={m.id} className="bg-white border border-[#E8EEF8] rounded-2xl overflow-hidden">
              <img src={m.url} alt={m.title} className="w-full h-44 object-cover" />
              <div className="p-4 space-y-2">
                <h3 className="font-bold text-sm text-[#2B3674] truncate">{m.title}</h3>
                <p className="text-[11px] text-[#64748B]">Credit: {m.credit} • {m.sizeLabel}</p>
                <div className="flex items-center justify-between pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard?.writeText(m.url);
                      setCopiedId(m.id);
                      setTimeout(() => setCopiedId(null), 1500);
                    }}
                    className="px-2.5 py-1 bg-[#F4F7FC] text-[#2B3674] rounded-lg text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Copy className="w-3 h-3" /> {copiedId === m.id ? "Copied" : "Copy URL"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setItems((p) => p.filter((x) => x.id !== m.id))}
                    className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AdminShell>
  );
}
