"use client";

import React, { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import ArticleCard from "@/components/news/ArticleCard";
import { CATEGORIES, searchArticles } from "@/services/newsService";
import { Search } from "lucide-react";

function SearchContent() {
  const sp = useSearchParams();
  const initialQ = sp.get("q") || "";
  const [query, setQuery] = useState(initialQ);
  const [category, setCategory] = useState("all");

  const results = searchArticles(query, category);

  return (
    <main className="flex-1 max-w-[1100px] w-full mx-auto px-4 py-8">
      <div className="border-b-2 border-[var(--foreground)] pb-6 mb-8 space-y-4">
        <h1 className="font-editorial text-4xl font-bold">Search World 24 Times</h1>
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 flex items-center border border-[var(--foreground)] px-3 py-2 bg-[var(--background)]">
            <Search className="w-4 h-4 text-[var(--muted)] mr-2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search headlines, countries, topics..."
              className="w-full bg-transparent text-sm outline-none"
            />
          </div>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="border border-[var(--border-color)] bg-[var(--background)] px-3 py-2 text-sm font-semibold"
          >
            <option value="all">All Sections</option>
            {CATEGORIES.map((c) => (
              <option key={c.id} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
        <p className="text-xs text-[var(--muted)]">
          Showing {results.length} {results.length === 1 ? "result" : "results"}
          {query ? ` for "${query}"` : ""}
        </p>
      </div>

      <div className="divide-y divide-[var(--border-color)]">
        {results.map((art) => (
          <ArticleCard key={art.id} article={art} variant="horizontal" />
        ))}
      </div>
    </main>
  );
}

export default function SearchPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--background)]">
      <SiteHeader />
      <Suspense fallback={<div className="p-10 text-center text-sm">Loading search...</div>}>
        <SearchContent />
      </Suspense>
      <SiteFooter />
    </div>
  );
}
