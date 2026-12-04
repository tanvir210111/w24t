import React from "react";
import Link from "next/link";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import { CATEGORIES, getArticlesByCategory, formatRelativeTime } from "@/services/newsService";
import { Newspaper } from "lucide-react";

export default function TodaysPaperPage() {
  const todayStr = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="min-h-screen flex flex-col bg-[var(--background)]">
      <SiteHeader />
      <main className="flex-1 max-w-[1100px] w-full mx-auto px-4 py-8">
        <div className="border-b-2 border-[var(--foreground)] pb-5 mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[var(--muted)]">
              <Newspaper className="w-4 h-4 text-[var(--foreground)]" />
              <span>Print Edition Index</span>
            </div>
            <h1 className="font-editorial text-4xl font-bold mt-1">Today&apos;s Paper</h1>
          </div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
            {todayStr}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {CATEGORIES.map((cat, idx) => {
            const list = getArticlesByCategory(cat.slug);
            return (
              <section key={cat.id} className="border border-[var(--border-color)] p-5 bg-[var(--surface)]">
                <div className="flex items-center justify-between border-b border-[var(--foreground)] pb-2 mb-4">
                  <h2 className="font-editorial text-xl font-bold">
                    Section {String.fromCharCode(65 + idx)}: {cat.name}
                  </h2>
                  <Link href={`/category/${cat.slug}`} className="text-xs font-bold hover:underline">
                    View Section →
                  </Link>
                </div>
                {list.length > 0 ? (
                  <ul className="space-y-3 divide-y divide-[var(--border-color)]">
                    {list.map((art) => (
                      <li key={art.id} className="pt-2.5 first:pt-0">
                        <Link href={`/news/${art.slug}`} className="group block">
                          <span className="text-[10px] font-bold uppercase text-[var(--muted)]">
                            {art.country} • {formatRelativeTime(art.publishedAt)}
                          </span>
                          <h3 className="font-editorial text-base font-bold group-hover:underline">
                            {art.title}
                          </h3>
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-xs text-[var(--muted)]">No dispatches filed in this section today.</p>
                )}
              </section>
            );
          })}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
