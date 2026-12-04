"use client";

import React, { useState } from "react";
import AdminShell from "@/components/admin/AdminShell";
import { POLLS } from "@/data/mockNews";
import { PieChart, Plus, Trash2 } from "lucide-react";

export default function AdminPollsPage() {
  const [polls, setPolls] = useState(POLLS);
  const [question, setQuestion] = useState("");

  return (
    <AdminShell>
      <div className="max-w-[1000px] mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-black text-[#2B3674] flex items-center gap-2">
            <PieChart className="w-6 h-6 text-[#0B7A43]" /> Reader Polls Manager
          </h1>
          <p className="text-xs text-[#64748B]">Create and monitor live reader polls displayed in the newspaper sidebar.</p>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!question.trim()) return;
            setPolls((p) => [
              {
                id: `poll-${Date.now()}`,
                question: question.trim(),
                options: [
                  { id: "o1", label: "Yes", votes: 0 },
                  { id: "o2", label: "No", votes: 0 },
                ],
                totalVotes: 0,
                isActive: true,
              },
              ...p,
            ]);
            setQuestion("");
          }}
          className="bg-white border border-[#E8EEF8] rounded-2xl p-5 flex gap-3"
        >
          <input type="text" required value={question} onChange={(e) => setQuestion(e.target.value)} placeholder="New poll question..." className="flex-1 px-3.5 py-2 border border-[#E8EEF8] rounded-xl text-xs" />
          <button type="submit" className="px-4 py-2 bg-[#0B7A43] text-white rounded-xl text-xs font-bold inline-flex items-center gap-1 cursor-pointer">
            <Plus className="w-4 h-4" /> Create Poll
          </button>
        </form>

        <div className="space-y-4">
          {polls.map((pl) => (
            <div key={pl.id} className="bg-white border border-[#E8EEF8] rounded-2xl p-5 space-y-3">
              <div className="flex items-start justify-between">
                <h3 className="font-bold text-sm text-[#2B3674]">{pl.question}</h3>
                <button type="button" onClick={() => setPolls((p) => p.filter((x) => x.id !== pl.id))} className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg cursor-pointer">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <div className="space-y-1.5 text-xs">
                {pl.options.map((o) => (
                  <div key={o.id} className="flex justify-between p-2 bg-[#F8FAFC] rounded-lg">
                    <span>{o.label}</span>
                    <span className="font-bold">{o.votes} votes</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </AdminShell>
  );
}
