"use client";

import React, { useState } from "react";
import Link from "next/link";
import AdminShell from "@/components/admin/AdminShell";
import { ARTICLES } from "@/data/mockNews";
import { Article } from "@/types/news";
import { Plus, Search, Trash2, CheckCircle2, Radio } from "lucide-react";

export default function AdminArticlesPage() {
  const [articles, setArticles] = useState<Article[]>(ARTICLES);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"ALL" | "PUBLISHED" | "DRAFT">("ALL");

  const filtered = articles.filter((a) => {
    const matchStatus = statusFilter === "ALL" || a.status === statusFilter;
    const matchQ =
      !query.trim() ||
      a.title.toLowerCase().includes(query.toLowerCase()) ||
      a.country.toLowerCase().includes(query.toLowerCase());
    return matchStatus && matchQ;
  });

  const toggleBreaking = (id: string) => {
    setArticles((prev) =>
      prev.map((a) => (a.id === id ? { ...a, isBreaking: !a.isBreaking } : a))
    );
  };

  const deleteArticle = (id: string) => {
    setArticles((prev) => prev.filter((a) => a.id !== id));
  };

  return (
    <AdminShell>
      <div className="max-w-[1280px] mx-auto space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-[#2B3674]">All Articles</h1>
            <p className="text-xs text-[#64748B]">
              Manage global news dispatches, country tags, and breaking status.
            </p>
          </div>
          <Link
            href="/admin/new-article"
            className="px-4 py-2 bg-[#0B7A43] text-white rounded-xl text-xs font-bold inline-flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" /> New Article
          </Link>
        </div>

        {/* Filters */}
        <div className="bg-white border border-[#E8EEF8] rounded-2xl p-4 flex flex-col sm:flex-row gap-3 items-center justify-between">
          <div className="flex items-center border border-[#E8EEF8] rounded-xl px-3 py-2 w-full sm:w-80 bg-[#F8FAFC]">
            <Search className="w-4 h-4 text-[#64748B] mr-2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search title or country..."
              className="bg-transparent text-xs outline-none w-full"
            />
          </div>
          <div className="flex gap-2">
            {(["ALL", "PUBLISHED", "DRAFT"] as const).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setStatusFilter(s)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                  statusFilter === s
                    ? "bg-[#2B3674] text-white"
                    : "bg-[#F4F7FC] text-[#64748B]"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Table */}
        <div className="bg-white border border-[#E8EEF8] rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#F8FAFC] border-b border-[#E8EEF8] text-[#A3AED0] uppercase text-[10px]">
                <tr>
                  <th className="p-4">Article</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Continent / Country</th>
                  <th className="p-4">Breaking</th>
                  <th className="p-4">Fact-Check</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F4F7FC]">
                {filtered.map((art) => (
                  <tr key={art.id} className="hover:bg-[#F8FAFC]">
                    <td className="p-4 font-bold text-[#2B3674] max-w-sm">
                      <p className="line-clamp-1">{art.title}</p>
                      <span className="text-[10px] font-medium text-[#64748B]">
                        By {art.author.name}
                      </span>
                    </td>
                    <td className="p-4 font-semibold">{art.category}</td>
                    <td className="p-4">
                      <span className="font-bold text-[#0284C7]">{art.country}</span>
                      <span className="block text-[10px] text-[#64748B]">
                        {art.continent}
                      </span>
                    </td>
                    <td className="p-4">
                      <button
                        type="button"
                        onClick={() => toggleBreaking(art.id)}
                        className={`px-2.5 py-1 rounded-full text-[10px] font-bold inline-flex items-center gap-1 cursor-pointer ${
                          art.isBreaking
                            ? "bg-red-100 text-red-700"
                            : "bg-gray-100 text-gray-500"
                        }`}
                      >
                        <Radio className="w-3 h-3" />
                        {art.isBreaking ? "ON" : "OFF"}
                      </button>
                    </td>
                    <td className="p-4">
                      {art.factChecked && (
                        <span className="inline-flex items-center gap-1 text-emerald-700 font-bold text-[11px]">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Verified
                        </span>
                      )}
                    </td>
                    <td className="p-4 text-right">
                      <button
                        type="button"
                        onClick={() => deleteArticle(art.id)}
                        className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg cursor-pointer"
                        title="Delete"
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
