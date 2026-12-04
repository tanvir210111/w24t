"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import ArticleCard from "@/components/news/ArticleCard";
import { getCountryBySlug, COUNTRIES } from "@/data/countries";
import { getArticlesByCountry, CATEGORIES } from "@/services/newsService";
import { Globe2, MapPin } from "lucide-react";

export default function CountryPage() {
  const params = useParams();
  const slug = String(params?.slug || "bangladesh");
  const country = getCountryBySlug(slug);
  const displayName =
    country?.name ||
    slug
      .split("-")
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" ");

  const [timeFilter, setTimeFilter] = useState<"today" | "week" | "all">("today");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");

  const articles = useMemo(() => {
    const raw = getArticlesByCountry(slug);
    return raw.filter((art) => {
      const catOk = categoryFilter === "all" || art.categorySlug === categoryFilter;
      if (!catOk) return false;
      if (timeFilter === "today") {
        const today = new Date().toISOString().split("T")[0];
        return art.publishedAt.startsWith(today);
      }
      return true;
    });
  }, [slug, timeFilter, categoryFilter]);

  return (
    <div className="min-h-screen flex flex-col bg-[var(--background)]">
      <SiteHeader />

      <main className="flex-1 max-w-[1320px] w-full mx-auto px-4 py-8">
        {/* Country Desk Header */}
        <div className="border-b-2 border-[var(--foreground)] pb-6 mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[var(--muted)]">
              <MapPin className="w-4 h-4 text-red-600" />
              <span>{country?.continent || "Global"} Desk</span>
              <span>•</span>
              <span>Country Edition</span>
            </div>
            <h1 className="font-editorial text-4xl sm:text-5xl font-bold mt-1">
              {displayName}
            </h1>
            <p className="text-sm text-[var(--muted)] mt-2">
              Verified dispatches, economy, politics, and breaking developments from {displayName}.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(["today", "week", "all"] as const).map((tf) => (
              <button
                key={tf}
                type="button"
                onClick={() => setTimeFilter(tf)}
                className={`px-3 py-1.5 text-xs font-bold uppercase tracking-wider border cursor-pointer ${
                  timeFilter === tf
                    ? "bg-[var(--foreground)] text-[var(--background)] border-[var(--foreground)]"
                    : "border-[var(--border-color)] hover:border-[var(--foreground)]"
                }`}
              >
                {tf === "today" ? "Today's News" : tf === "week" ? "This Week" : "All Time"}
              </button>
            ))}
          </div>
        </div>

        {/* Category Filter Strip */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          <button
            type="button"
            onClick={() => setCategoryFilter("all")}
            className={`px-3 py-1 text-xs font-semibold border cursor-pointer ${
              categoryFilter === "all"
                ? "bg-[var(--foreground)] text-[var(--background)] border-[var(--foreground)]"
                : "border-[var(--border-color)]"
            }`}
          >
            All Topics
          </button>
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCategoryFilter(c.slug)}
              className={`px-3 py-1 text-xs font-semibold border cursor-pointer ${
                categoryFilter === c.slug
                  ? "bg-[var(--foreground)] text-[var(--background)] border-[var(--foreground)]"
                  : "border-[var(--border-color)]"
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>

        {/* Articles */}
        {articles.length > 0 ? (
          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-8">
                <ArticleCard article={articles[0]} variant="lead" />
              </div>
              <div className="lg:col-span-4 border-l border-[var(--border-color)] pl-0 lg:pl-6 space-y-4">
                <h3 className="text-xs font-black uppercase tracking-widest border-b border-[var(--foreground)] pb-2">
                  Latest from {displayName}
                </h3>
                {articles.slice(1).map((art) => (
                  <ArticleCard key={art.id} article={art} variant="compact" />
                ))}
                {articles.length === 1 && (
                  <p className="text-xs text-[var(--muted)]">
                    Showing the top dispatch for {displayName} today.
                  </p>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="border border-[var(--border-color)] bg-[var(--surface)] p-10 text-center space-y-3">
            <Globe2 className="w-8 h-8 mx-auto text-[var(--muted)]" />
            <h3 className="font-editorial text-xl font-bold">
              No dispatches found for {displayName} with this filter
            </h3>
            <p className="text-sm text-[var(--muted)]">
              Try switching to &quot;All Topics&quot; or explore another country desk below.
            </p>
            <div className="flex flex-wrap justify-center gap-2 pt-3">
              {COUNTRIES.slice(0, 8).map((c) => (
                <Link
                  key={c.slug}
                  href={`/country/${c.slug}`}
                  className="px-3 py-1 border border-[var(--border-color)] bg-[var(--background)] text-xs font-semibold hover:border-[var(--foreground)]"
                >
                  {c.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </main>

      <SiteFooter />
    </div>
  );
}
