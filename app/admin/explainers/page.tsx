"use client";

import React, { useState } from "react";
import AdminShell from "@/components/admin/AdminShell";
import { EXPLAINERS } from "@/data/mockNews";
import { ExplainerItem } from "@/types/news";
import { HelpCircle, Plus, Trash2 } from "lucide-react";

export default function AdminExplainersPage() {
  const [explainers, setExplainers] = useState<ExplainerItem[]>(EXPLAINERS);
  const [title, setTitle] = useState("");
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  const addExplainer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    setExplainers((p) => [
      {
        id: `exp-${Date.now()}`,
        slug: title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
        title: title.trim(),
        subtitle: "Editorial Q&A Breakdown",
        category: "World",
        country: "Global",
        image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1000&q=80",
        updatedAt: new Date().toISOString(),
        qaPairs: [{ question: question || "Key Question", answer: answer || "Detailed explanation." }],
      },
      ...p,
    ]);
    setTitle("");
    setQuestion("");
    setAnswer("");
  };

  return (
    <AdminShell>
      <div className="max-w-[1000px] mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-black text-[#2B3674] flex items-center gap-2">
            <HelpCircle className="w-6 h-6 text-[#7C3AED]" /> Explainers (Q&A) Manager
          </h1>
          <p className="text-xs text-[#64748B]">
            Publish &quot;Explained&quot; Q&A cards to help readers understand complex global issues.
          </p>
        </div>

        <form onSubmit={addExplainer} className="bg-white border border-[#E8EEF8] rounded-2xl p-5 space-y-3">
          <input type="text" required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Explainer Title..." className="w-full px-3.5 py-2 border border-[#E8EEF8] rounded-xl text-sm" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input type="text" value={question} onChange={(e) => setQuestion(e.target.value)} placeholder="Primary Question..." className="px-3.5 py-2 border border-[#E8EEF8] rounded-xl text-xs" />
            <input type="text" value={answer} onChange={(e) => setAnswer(e.target.value)} placeholder="Clear Answer..." className="px-3.5 py-2 border border-[#E8EEF8] rounded-xl text-xs" />
          </div>
          <button type="submit" className="px-4 py-2 bg-[#0B7A43] text-white rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer">
            <Plus className="w-4 h-4" /> Create Explainer
          </button>
        </form>

        <div className="space-y-3">
          {explainers.map((exp) => (
            <div key={exp.id} className="bg-white border border-[#E8EEF8] rounded-2xl p-5 flex items-start justify-between gap-4">
              <div>
                <span className="text-[10px] font-bold uppercase text-[#7C3AED]">{exp.category} • {exp.country}</span>
                <h3 className="font-bold text-sm text-[#2B3674] mt-0.5">{exp.title}</h3>
                <p className="text-xs text-[#64748B] mt-1">{exp.qaPairs.length} Q&A pairs</p>
              </div>
              <button type="button" onClick={() => setExplainers((p) => p.filter((x) => x.id !== exp.id))} className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg cursor-pointer">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </AdminShell>
  );
}
