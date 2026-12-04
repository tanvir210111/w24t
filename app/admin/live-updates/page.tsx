"use client";

import React, { useState } from "react";
import AdminShell from "@/components/admin/AdminShell";
import { LIVE_UPDATES } from "@/data/mockNews";
import { LiveUpdateEntry } from "@/types/news";
import { Radio, Plus, Trash2 } from "lucide-react";

export default function AdminLiveUpdatesPage() {
  const [entries, setEntries] = useState<LiveUpdateEntry[]>(LIVE_UPDATES);
  const [headline, setHeadline] = useState("");
  const [body, setBody] = useState("");
  const [isKeyEvent, setIsKeyEvent] = useState(false);

  const addEntry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!headline.trim()) return;
    setEntries((prev) => [
      {
        id: `live-${Date.now()}`,
        eventId: "geneva-summit",
        eventTitle: "Geneva Climate & Trade Summit",
        timestamp: new Date().toISOString(),
        timeAgo: "Just now",
        headline: headline.trim(),
        body: body.trim(),
        isKeyEvent,
        author: "Editorial Desk",
      },
      ...prev,
    ]);
    setHeadline("");
    setBody("");
    setIsKeyEvent(false);
  };

  return (
    <AdminShell>
      <div className="max-w-[1080px] mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-black text-[#2B3674] flex items-center gap-2">
            <Radio className="w-6 h-6 text-red-600" /> Live Updates Studio
          </h1>
          <p className="text-xs text-[#64748B]">
            Post real-time minute-by-minute dispatches to the Live Coverage timeline.
          </p>
        </div>

        <form onSubmit={addEntry} className="bg-white border border-[#E8EEF8] rounded-2xl p-5 space-y-3">
          <input
            type="text"
            required
            value={headline}
            onChange={(e) => setHeadline(e.target.value)}
            placeholder="Live update headline..."
            className="w-full px-3.5 py-2.5 border border-[#E8EEF8] rounded-xl text-sm outline-none"
          />
          <textarea
            rows={3}
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder="Dispatch details..."
            className="w-full px-3.5 py-2 border border-[#E8EEF8] rounded-xl text-xs outline-none"
          />
          <div className="flex items-center justify-between">
            <label className="inline-flex items-center gap-2 text-xs font-bold cursor-pointer">
              <input
                type="checkbox"
                checked={isKeyEvent}
                onChange={(e) => setIsKeyEvent(e.target.checked)}
              />
              <span>Highlight as Key Event</span>
            </label>
            <button
              type="submit"
              className="px-4 py-2 bg-red-600 text-white rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-4 h-4" /> Post Live Update
            </button>
          </div>
        </form>

        <div className="space-y-3">
          {entries.map((item) => (
            <div key={item.id} className="bg-white border border-[#E8EEF8] rounded-2xl p-4 flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-[10px] font-bold uppercase text-[#64748B]">
                  <span className="text-red-600">{item.timeAgo}</span>
                  <span>•</span>
                  <span>{item.author}</span>
                  {item.isKeyEvent && (
                    <span className="px-1.5 py-0.5 bg-[#2B3674] text-white rounded">KEY EVENT</span>
                  )}
                </div>
                <h3 className="font-bold text-sm text-[#2B3674] mt-1">{item.headline}</h3>
                <p className="text-xs text-[#64748B] mt-1">{item.body}</p>
              </div>
              <button
                type="button"
                onClick={() => setEntries((p) => p.filter((x) => x.id !== item.id))}
                className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </AdminShell>
  );
}
