"use client";

import React, { useState } from "react";
import AdminShell from "@/components/admin/AdminShell";
import { CATEGORIES } from "@/data/mockNews";
import { CONTINENTS, COUNTRIES } from "@/data/countries";
import { CheckCircle2, Save } from "lucide-react";

export default function AdminNewArticlePage() {
  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [category, setCategory] = useState("world");
  const [continent, setContinent] = useState("Asia");
  const [country, setCountry] = useState("bangladesh");
  const [imageUrl, setImageUrl] = useState("");
  const [takeaways, setTakeaways] = useState("");
  const [whyItMatters, setWhyItMatters] = useState("");
  const [whatsNext, setWhatsNext] = useState("");
  const [content, setContent] = useState("");
  const [isBreaking, setIsBreaking] = useState(false);
  const [factChecked, setFactChecked] = useState(true);
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 3500);
  };

  return (
    <AdminShell>
      <div className="max-w-[980px] mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-black text-[#2B3674]">
              Compose New Article
            </h1>
            <p className="text-xs text-[#64748B]">
              Publish a dispatch with Continent, Country Desk, Key Takeaways & Fact-Check metadata.
            </p>
          </div>
        </div>

        {savedNotice && (
          <div className="p-4 bg-[#ECFDF5] border border-[#10B981] rounded-xl text-xs font-bold text-[#065F34] flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            Article saved to draft queue (Frontend demo — ready for Backend POST /api/articles).
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="bg-white border border-[#E8EEF8] rounded-2xl p-6 space-y-4">
            <div>
              <label className="block text-xs font-bold text-[#2B3674] mb-1">
                Headline *
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter authoritative editorial headline..."
                className="w-full px-3.5 py-2.5 border border-[#E8EEF8] rounded-xl text-sm outline-none focus:border-[#0B7A43]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#2B3674] mb-1">
                Subheadline / Deck
              </label>
              <input
                type="text"
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
                placeholder="One-sentence summary under the headline..."
                className="w-full px-3.5 py-2.5 border border-[#E8EEF8] rounded-xl text-sm outline-none focus:border-[#0B7A43]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#2B3674] mb-1">
                  Section / Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-3 py-2.5 border border-[#E8EEF8] rounded-xl text-xs font-bold"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c.id} value={c.slug}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#2B3674] mb-1">
                  Continent (3D Globe)
                </label>
                <select
                  value={continent}
                  onChange={(e) => setContinent(e.target.value)}
                  className="w-full px-3 py-2.5 border border-[#E8EEF8] rounded-xl text-xs font-bold"
                >
                  {CONTINENTS.map((c) => (
                    <option key={c.name} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#2B3674] mb-1">
                  Primary Country Desk
                </label>
                <select
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="w-full px-3 py-2.5 border border-[#E8EEF8] rounded-xl text-xs font-bold"
                >
                  {COUNTRIES.map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#2B3674] mb-1">
                Featured Image URL *
              </label>
              <input
                type="url"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="https://..."
                className="w-full px-3.5 py-2.5 border border-[#E8EEF8] rounded-xl text-xs outline-none focus:border-[#0B7A43]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#2B3674] mb-1">
                Article Body *
              </label>
              <textarea
                rows={7}
                required
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Write full dispatch paragraphs..."
                className="w-full px-3.5 py-2.5 border border-[#E8EEF8] rounded-xl text-sm outline-none focus:border-[#0B7A43]"
              />
            </div>
          </div>

          {/* Editorial Enhancement Fields */}
          <div className="bg-white border border-[#E8EEF8] rounded-2xl p-6 space-y-4">
            <h2 className="text-sm font-extrabold text-[#2B3674]">
              Smart Brevity & Editorial Verification
            </h2>
            <div>
              <label className="block text-xs font-bold text-[#2B3674] mb-1">
                Key Takeaways (one per line)
              </label>
              <textarea
                rows={3}
                value={takeaways}
                onChange={(e) => setTakeaways(e.target.value)}
                placeholder="Point 1&#10;Point 2&#10;Point 3"
                className="w-full px-3.5 py-2 border border-[#E8EEF8] rounded-xl text-xs outline-none"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#2B3674] mb-1">
                  Why It Matters
                </label>
                <input
                  type="text"
                  value={whyItMatters}
                  onChange={(e) => setWhyItMatters(e.target.value)}
                  className="w-full px-3 py-2 border border-[#E8EEF8] rounded-xl text-xs outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#2B3674] mb-1">
                  What&apos;s Next
                </label>
                <input
                  type="text"
                  value={whatsNext}
                  onChange={(e) => setWhatsNext(e.target.value)}
                  className="w-full px-3 py-2 border border-[#E8EEF8] rounded-xl text-xs outline-none"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-6 pt-2 text-xs font-bold">
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isBreaking}
                  onChange={(e) => setIsBreaking(e.target.checked)}
                />
                <span>Mark as Breaking News Ticker</span>
              </label>
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={factChecked}
                  onChange={(e) => setFactChecked(e.target.checked)}
                />
                <span>Verified & Fact-Checked Badge</span>
              </label>
            </div>
          </div>

          <button
            type="submit"
            className="px-6 py-3 bg-[#0B7A43] text-white rounded-xl text-xs font-bold inline-flex items-center gap-2 hover:bg-[#065F34] cursor-pointer"
          >
            <Save className="w-4 h-4" /> Publish Article
          </button>
        </form>
      </div>
    </AdminShell>
  );
}
