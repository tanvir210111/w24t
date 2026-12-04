"use client";

import React, { useState } from "react";
import AdminShell from "@/components/admin/AdminShell";
import { AUTO_NEWS_SOURCES, CATEGORIES } from "@/data/mockNews";
import { CONTINENTS, COUNTRIES } from "@/data/countries";
import { AutoNewsSource, Continent } from "@/types/news";
import { Zap, RefreshCw, Plus, Trash2, CheckCircle2 } from "lucide-react";

export default function AdminAutoNewsPage() {
  const [sources, setSources] = useState<AutoNewsSource[]>(AUTO_NEWS_SOURCES);
  const [fetching, setFetching] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const [newName, setNewName] = useState("");
  const [newUrl, setNewUrl] = useState("");
  const [newContinent, setNewContinent] = useState<Continent>("Asia");
  const [newCountry, setNewCountry] = useState("Bangladesh");
  const [newCategory, setNewCategory] = useState("World");

  const runFetch = () => {
    setFetching(true);
    setTimeout(() => {
      setFetching(false);
      setSources((prev) =>
        prev.map((s) =>
          s.enabled
            ? {
                ...s,
                articlesImported: s.articlesImported + 3,
                lastFetchedAt: new Date().toISOString(),
              }
            : s
        )
      );
      setNotice("Fetched 9 new wire dispatches from active RSS/API feeds.");
      setTimeout(() => setNotice(null), 3500);
    }, 900);
  };

  const addSource = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newUrl.trim()) return;
    setSources((prev) => [
      {
        id: `auto-${Date.now()}`,
        name: newName.trim(),
        feedUrl: newUrl.trim(),
        continent: newContinent,
        country: newCountry,
        category: newCategory,
        enabled: true,
        autoPublish: false,
        intervalMinutes: 15,
        lastFetchedAt: new Date().toISOString(),
        articlesImported: 0,
      },
      ...prev,
    ]);
    setNewName("");
    setNewUrl("");
  };

  const toggleField = (id: string, field: "enabled" | "autoPublish") => {
    setSources((prev) =>
      prev.map((s) => (s.id === id ? { ...s, [field]: !s[field] } : s))
    );
  };

  return (
    <AdminShell>
      <div className="max-w-[1280px] mx-auto space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-[#2B3674] flex items-center gap-2">
              <Zap className="w-6 h-6 text-[#10B981]" /> Auto News & Wire Agent
            </h1>
            <p className="text-xs text-[#64748B] mt-0.5">
              Configure automated RSS, NewsAPI, and wire ingestion mapped directly to Continents, Countries & Categories.
            </p>
          </div>
          <button
            type="button"
            onClick={runFetch}
            disabled={fetching}
            className="px-4 py-2.5 bg-[#0B7A43] text-white rounded-xl text-xs font-bold inline-flex items-center gap-2 cursor-pointer hover:bg-[#065F34]"
          >
            <RefreshCw className={`w-4 h-4 ${fetching ? "animate-spin" : ""}`} />
            {fetching ? "Fetching Wire Feeds..." : "Run Auto Fetch Now"}
          </button>
        </div>

        {notice && (
          <div className="p-3.5 bg-[#ECFDF5] border border-[#10B981] rounded-xl text-xs font-bold text-[#065F34] flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            {notice}
          </div>
        )}

        {/* Add New Wire Source */}
        <form
          onSubmit={addSource}
          className="bg-white border border-[#E8EEF8] rounded-2xl p-5 grid grid-cols-1 sm:grid-cols-6 gap-3 items-end"
        >
          <div className="sm:col-span-1">
            <label className="block text-[11px] font-bold text-[#2B3674] mb-1">
              Source Name
            </label>
            <input
              type="text"
              required
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="e.g. BBC Asia Wire"
              className="w-full px-3 py-2 border border-[#E8EEF8] rounded-xl text-xs"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-[11px] font-bold text-[#2B3674] mb-1">
              RSS / API Endpoint URL
            </label>
            <input
              type="url"
              required
              value={newUrl}
              onChange={(e) => setNewUrl(e.target.value)}
              placeholder="https://feeds..."
              className="w-full px-3 py-2 border border-[#E8EEF8] rounded-xl text-xs"
            />
          </div>
          <div>
            <label className="block text-[11px] font-bold text-[#2B3674] mb-1">
              Continent
            </label>
            <select
              value={newContinent}
              onChange={(e) => setNewContinent(e.target.value as Continent)}
              className="w-full px-2.5 py-2 border border-[#E8EEF8] rounded-xl text-xs font-semibold"
            >
              {CONTINENTS.map((c) => (
                <option key={c.name} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-[11px] font-bold text-[#2B3674] mb-1">
              Country
            </label>
            <select
              value={newCountry}
              onChange={(e) => setNewCountry(e.target.value)}
              className="w-full px-2.5 py-2 border border-[#E8EEF8] rounded-xl text-xs font-semibold"
            >
              {COUNTRIES.map((c) => (
                <option key={c.slug} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <button
              type="submit"
              className="w-full py-2 bg-[#2B3674] text-white rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1 cursor-pointer"
            >
              <Plus className="w-4 h-4" /> Add Feed
            </button>
          </div>
          <input type="hidden" value={newCategory} onChange={(e) => setNewCategory(e.target.value)} />
          <div className="hidden">{CATEGORIES[0]?.name}</div>
        </form>

        {/* Active Sources Table */}
        <div className="bg-white border border-[#E8EEF8] rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#F8FAFC] border-b border-[#E8EEF8] text-[#A3AED0] uppercase text-[10px]">
                <tr>
                  <th className="p-4">Feed Name & URL</th>
                  <th className="p-4">Target Desk</th>
                  <th className="p-4">Interval</th>
                  <th className="p-4">Imported</th>
                  <th className="p-4">Enabled</th>
                  <th className="p-4">Auto-Publish</th>
                  <th className="p-4 text-right">Remove</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F4F7FC]">
                {sources.map((src) => (
                  <tr key={src.id} className="hover:bg-[#F8FAFC]">
                    <td className="p-4">
                      <p className="font-bold text-[#2B3674]">{src.name}</p>
                      <p className="text-[11px] text-[#64748B] truncate max-w-xs">
                        {src.feedUrl}
                      </p>
                    </td>
                    <td className="p-4 font-semibold">
                      <span className="text-[#0284C7]">{src.country}</span> • {src.category}
                    </td>
                    <td className="p-4 font-semibold">{src.intervalMinutes}m</td>
                    <td className="p-4 font-black text-[#2B3674]">
                      {src.articlesImported}
                    </td>
                    <td className="p-4">
                      <button
                        type="button"
                        onClick={() => toggleField(src.id, "enabled")}
                        className={`px-2.5 py-1 rounded-full text-[10px] font-bold cursor-pointer ${
                          src.enabled
                            ? "bg-[#ECFDF5] text-[#0B7A43]"
                            : "bg-gray-100 text-gray-500"
                        }`}
                      >
                        {src.enabled ? "ACTIVE" : "PAUSED"}
                      </button>
                    </td>
                    <td className="p-4">
                      <button
                        type="button"
                        onClick={() => toggleField(src.id, "autoPublish")}
                        className={`px-2.5 py-1 rounded-full text-[10px] font-bold cursor-pointer ${
                          src.autoPublish
                            ? "bg-blue-100 text-blue-700"
                            : "bg-amber-100 text-amber-700"
                        }`}
                      >
                        {src.autoPublish ? "AUTO" : "DRAFT REVIEW"}
                      </button>
                    </td>
                    <td className="p-4 text-right">
                      <button
                        type="button"
                        onClick={() =>
                          setSources((p) => p.filter((x) => x.id !== src.id))
                        }
                        className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
