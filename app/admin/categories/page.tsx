"use client";

import React, { useState } from "react";
import AdminShell from "@/components/admin/AdminShell";
import { CATEGORIES } from "@/data/mockNews";
import { CategoryItem } from "@/types/news";
import { Plus, Trash2 } from "lucide-react";

export default function AdminCategoriesPage() {
  const [cats, setCats] = useState<CategoryItem[]>(CATEGORIES);
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");

  const addCat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setCats((p) => [
      ...p,
      {
        id: `cat-${Date.now()}`,
        name: name.trim(),
        slug: name.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-"),
        description: desc.trim(),
        articleCount: 0,
        isVisibleInNav: true,
      },
    ]);
    setName("");
    setDesc("");
  };

  return (
    <AdminShell>
      <div className="max-w-[1000px] mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-black text-[#2B3674]">Newspaper Sections & Categories</h1>
          <p className="text-xs text-[#64748B]">Manage editorial sections shown in the top navigation bar and Today&apos;s Paper.</p>
        </div>

        <form onSubmit={addCat} className="bg-white border border-[#E8EEF8] rounded-2xl p-5 grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
          <div>
            <label className="block text-[11px] font-bold mb-1">Section Name</label>
            <input type="text" required value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Culture" className="w-full px-3 py-2 border border-[#E8EEF8] rounded-xl text-xs" />
          </div>
          <div>
            <label className="block text-[11px] font-bold mb-1">Description</label>
            <input type="text" value={desc} onChange={(e) => setDesc(e.target.value)} placeholder="Arts, books, and global culture..." className="w-full px-3 py-2 border border-[#E8EEF8] rounded-xl text-xs" />
          </div>
          <button type="submit" className="py-2 bg-[#0B7A43] text-white rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1 cursor-pointer">
            <Plus className="w-4 h-4" /> Add Section
          </button>
        </form>

        <div className="bg-white border border-[#E8EEF8] rounded-2xl overflow-hidden">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F8FAFC] border-b border-[#E8EEF8] text-[#A3AED0] uppercase text-[10px]">
              <tr>
                <th className="p-4">Name</th>
                <th className="p-4">Slug</th>
                <th className="p-4">Articles</th>
                <th className="p-4">Nav Visible</th>
                <th className="p-4 text-right">Delete</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F4F7FC]">
              {cats.map((c) => (
                <tr key={c.id}>
                  <td className="p-4 font-bold text-[#2B3674]">{c.name}</td>
                  <td className="p-4 text-[#64748B]">/category/{c.slug}</td>
                  <td className="p-4 font-bold">{c.articleCount}</td>
                  <td className="p-4">
                    <span className="px-2 py-0.5 rounded-full bg-[#ECFDF5] text-[#0B7A43] text-[10px] font-bold">
                      {c.isVisibleInNav ? "VISIBLE" : "HIDDEN"}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <button type="button" onClick={() => setCats((p) => p.filter((x) => x.id !== c.id))} className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg cursor-pointer">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminShell>
  );
}
