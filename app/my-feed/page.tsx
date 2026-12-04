"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import ArticleCard from "@/components/news/ArticleCard";
import { getAllArticles, CATEGORIES } from "@/services/newsService";
import { COUNTRIES } from "@/data/countries";
import { Bookmark, Check } from "lucide-react";

export default function MyFeedPage() {
  const [savedSlugs, setSavedSlugs] = useState<string[]>([]);
  const [followedTopics, setFollowedTopics] = useState<string[]>(["world", "bangladesh"]);

  useEffect(() => {
    try {
      setSavedSlugs(JSON.parse(localStorage.getItem("w24t_bookmarks") || "[]"));
      const savedTopics = localStorage.getItem("w24t_topics");
      if (savedTopics) setFollowedTopics(JSON.parse(savedTopics));
    } catch {
      // ignore
    }
  }, []);

  const toggleTopic = (slug: string) => {
    const next = followedTopics.includes(slug)
      ? followedTopics.filter((t) => t !== slug)
      : [...followedTopics, slug];
    setFollowedTopics(next);
    localStorage.setItem("w24t_topics", JSON.stringify(next));
  };

  const all = getAllArticles();
  const bookmarkedArticles = all.filter((a) => savedSlugs.includes(a.slug));
  const personalized = all.filter(
    (a) =>
      followedTopics.includes(a.categorySlug) ||
      followedTopics.includes(a.countrySlug)
  );

  return (
    <div className="min-h-screen flex flex-col bg-[var(--background)]">
      <SiteHeader />
      <main className="flex-1 max-w-[1320px] w-full mx-auto px-4 py-8 space-y-10">
        <div className="border-b-2 border-[var(--foreground)] pb-5">
          <span className="text-xs font-bold uppercase tracking-widest text-[var(--muted)]">
            Personal Edition
          </span>
          <h1 className="font-editorial text-4xl font-bold mt-1">
            My Feed & Saved Stories
          </h1>
          <p className="text-sm text-[var(--muted)] mt-1">
            Follow topics and countries to build your own front page, or revisit bookmarked dispatches.
          </p>
        </div>

        {/* Topic & Country Follow Bar */}
        <section className="border border-[var(--border-color)] p-5 bg-[var(--surface)] space-y-3">
          <h2 className="text-xs font-black uppercase tracking-widest">
            Follow Sections & Countries
          </h2>
          <div className="flex flex-wrap gap-2">
            {[
              ...CATEGORIES.map((c) => ({ label: c.name, slug: c.slug })),
              ...COUNTRIES.slice(0, 8).map((c) => ({ label: c.name, slug: c.slug })),
            ].map((item) => {
              const active = followedTopics.includes(item.slug);
              return (
                <button
                  key={item.slug}
                  type="button"
                  onClick={() => toggleTopic(item.slug)}
                  className={`px-3 py-1.5 text-xs font-semibold border inline-flex items-center gap-1.5 cursor-pointer ${
                    active
                      ? "bg-[var(--foreground)] text-[var(--background)] border-[var(--foreground)]"
                      : "bg-[var(--background)] border-[var(--border-color)]"
                  }`}
                >
                  {active && <Check className="w-3 h-3" />}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Bookmarked */}
        <section className="space-y-4">
          <h2 className="font-editorial text-2xl font-bold flex items-center gap-2 border-b border-[var(--foreground)] pb-2">
            <Bookmark className="w-5 h-5" /> Saved Articles ({bookmarkedArticles.length})
          </h2>
          {bookmarkedArticles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {bookmarkedArticles.map((art) => (
                <ArticleCard key={art.id} article={art} />
              ))}
            </div>
          ) : (
            <p className="text-sm text-[var(--muted)]">
              You haven&apos;t bookmarked any stories yet. Click the bookmark icon on any article to save it here.
            </p>
          )}
        </section>

        {/* Personalized Feed */}
        <section className="space-y-4">
          <h2 className="font-editorial text-2xl font-bold border-b border-[var(--foreground)] pb-2">
            Recommended For Your Followed Desks ({personalized.length})
          </h2>
          {personalized.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {personalized.map((art) => (
                <ArticleCard key={art.id} article={art} />
              ))}
            </div>
          ) : (
            <p className="text-sm text-[var(--muted)]">
              Select topics or countries above to populate your personal feed.{" "}
              <Link href="/" className="underline font-semibold">
                Browse Front Page
              </Link>
            </p>
          )}
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
