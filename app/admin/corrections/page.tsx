"use client";

import React, { useState } from "react";
import AdminShell from "@/components/admin/AdminShell";
import { CORRECTIONS } from "@/data/mockNews";
import { ShieldCheck, Plus, Trash2 } from "lucide-react";

export default function AdminCorrectionsPage() {
  const [items, setItems] = useState(CORRECTIONS);
  const [title, setTitle] = useState("");
  const [note, setNote] = useState("");

  return (
    <AdminShell>
      <div className="max-w-[1000px] mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-black text-[#2B3674] flex items-center gap-2">
            <ShieldCheck className="w-6 h-6 text-[#475569]" /> Corrections & Editorial Ethics
          </h1>
          <p className="text-xs text-[#64748B]">Publish transparent editorial corrections and clarifications.</p>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!title.trim() || !note.trim()) return;
            setItems((p) => [
              {
                id: `cor-${Date.now()}`,
                date: new Date().toISOString().split("T")[0],
                articleTitle: title.trim(),
                articleSlug: "global-climate-finance-accord-reached-at-geneva-summit",
                note: note.trim(),
              },
              ...p,
            ]);
            setTitle("");
            setNote("");
          }}
          className="bg-white border border-[#E8EEF8] rounded-2xl p-5 space-y-3"
        >
          <input type="text" required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Article Title..." className="w-full px-3.5 py-2 border border-[#E8EEF8] rounded-xl text-xs" />
          <textarea rows={2} required value={note} onChange={(e) => setNote(e.target.value)} placeholder="Correction note..." className="w-full px-3.5 py-2 border border-[#E8EEF8] rounded-xl text-xs" />
          <button type="submit" className="px-4 py-2 bg-[#0B7A43] text-white rounded-xl text-xs font-bold inline-flex items-center gap-1 cursor-pointer">
            <Plus className="w-4 h-4" /> Log Correction
          </button>
        </form>

        <div className="space-y-3">
          {items.map((c) => (
            <div key={c.id} className="bg-white border border-[#E8EEF8] rounded-2xl p-4 flex items-start justify-between gap-4">
              <div>
                <span className="text-[10px] font-bold text-[#64748B]">{c.date}</span>
                <h3 className="font-bold text-sm text-[#2B3674]">{c.articleTitle}</h3>
                <p className="text-xs text-[#64748B] mt-1">{c.note}</p>
              </div>
              <button type="button" onClick={() => setItems((p) => p.filter((x) => x.id !== c.id))} className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg cursor-pointer">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </AdminShell>
  );
}
