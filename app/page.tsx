import React from "react";
import Link from "next/link";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import ArticleCard from "@/components/news/ArticleCard";
import WorldGlobeExplorer from "@/components/globe/WorldGlobeExplorer";
import {
  DailyBriefingStrip,
  SpecialReportsShowcase,
  ReaderPollWidget,
  TrendingTabsSidebar,
} from "@/components/news/HomeWidgets";
import {
  getAllArticles,
  getArticlesByCategory,
  getLeadArticle,
  LIVE_UPDATES,
  EXPLAINERS,
} from "@/services/newsService";
import { ArrowRight, Radio } from "lucide-react";

export default function HomePage() {
  const lead = getLeadArticle();
  const all = getAllArticles().filter((a) => a.id !== lead.id);
  const subLeads = all.slice(0, 2);
  const worldArticles = getArticlesByCategory("world").slice(0, 3);
  const businessArticles = getArticlesByCategory("business").slice(0, 3);
  const techScience = [
    ...getArticlesByCategory("tech"),
    ...getArticlesByCategory("science"),
  ].slice(0, 3);
  const opinionArticles = getArticlesByCategory("opinion");
  const sportsArticles = getArticlesByCategory("sports");

  return (
    <div className="min-h-screen flex flex-col bg-[var(--background)] overflow-x-hidden">
      <SiteHeader />

      <main className="flex-1">
        {/* HERO BROADSHEET SECTION */}
        <section className="max-w-[1320px] mx-auto px-4 pt-8 pb-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left/Center: Lead Story + 2 Sub-leads */}
            <div className="lg:col-span-8 space-y-8">
              <ArticleCard article={lead} variant="lead" />

              <div className="pt-6 border-t border-[var(--border-color)] grid grid-cols-1 md:grid-cols-2 gap-6">
                {subLeads.map((art) => (
                  <ArticleCard key={art.id} article={art} variant="standard" />
                ))}
              </div>
            </div>

            {/* Right Sidebar: Live Updates + Most Read / Editor's Picks + Poll */}
            <aside className="lg:col-span-4 space-y-6 lg:border-l lg:border-[var(--border-color)] lg:pl-6">
              {/* Live Updates Box */}
              <div className="border border-[var(--foreground)] p-4 bg-[var(--surface)]">
                <div className="flex items-center justify-between border-b border-[var(--border-color)] pb-2.5 mb-3">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
                    <span className="text-xs font-black uppercase tracking-widest text-red-600">
                      Live Updates
                    </span>
                  </div>
                  <Link href="/live" className="text-[11px] font-bold hover:underline">
                    View All →
                  </Link>
                </div>
                <div className="space-y-3 divide-y divide-[var(--border-color)]">
                  {LIVE_UPDATES.slice(0, 3).map((entry) => (
                    <div key={entry.id} className="pt-2.5 first:pt-0">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--muted)]">
                        {entry.timeAgo}
                      </span>
                      <Link href="/live" className="block font-editorial text-sm font-bold leading-snug hover:underline mt-0.5">
                        {entry.headline}
                      </Link>
                    </div>
                  ))}
                </div>
              </div>

              <TrendingTabsSidebar />
              <ReaderPollWidget />
            </aside>
          </div>
        </section>

        {/* DAILY BRIEFING STRIP */}
        <DailyBriefingStrip />

        {/* INTERACTIVE COLORED 3D GLOBE & COUNTRY EXPLORER */}
        <WorldGlobeExplorer />

        {/* WORLD & POLITICS + BUSINESS GRID */}
        <section className="max-w-[1320px] mx-auto px-4 py-6 space-y-12">
          {/* Business & Global Economy */}
          <div>
            <div className="flex items-center justify-between border-b-2 border-[var(--foreground)] pb-2 mb-6">
              <h2 className="font-editorial text-2xl font-bold">Business & Markets</h2>
              <Link href="/category/business" className="text-xs font-bold uppercase tracking-wider hover:underline inline-flex items-center gap-1">
                More Business <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {businessArticles.map((art) => (
                <ArticleCard key={art.id} article={art} />
              ))}
            </div>
          </div>

          {/* Technology & Science */}
          <div>
            <div className="flex items-center justify-between border-b-2 border-[var(--foreground)] pb-2 mb-6">
              <h2 className="font-editorial text-2xl font-bold">Technology & Science</h2>
              <Link href="/category/tech" className="text-xs font-bold uppercase tracking-wider hover:underline inline-flex items-center gap-1">
                More Tech <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {techScience.map((art) => (
                <ArticleCard key={art.id} article={art} />
              ))}
            </div>
          </div>

          {/* World & Explainers Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-2">
            <div className="lg:col-span-8">
              <div className="flex items-center justify-between border-b-2 border-[var(--foreground)] pb-2 mb-4">
                <h2 className="font-editorial text-2xl font-bold">World Dispatches</h2>
                <Link href="/category/world" className="text-xs font-bold uppercase tracking-wider hover:underline">
                  All World →
                </Link>
              </div>
              <div>
                {worldArticles.map((art) => (
                  <ArticleCard key={art.id} article={art} variant="horizontal" />
                ))}
              </div>
            </div>

            <div className="lg:col-span-4 space-y-6">
              {/* Opinion */}
              <div>
                <div className="flex items-center justify-between border-b-2 border-[var(--foreground)] pb-2 mb-4">
                  <h2 className="font-editorial text-xl font-bold">Opinion</h2>
                  <Link href="/category/opinion" className="text-xs font-bold uppercase tracking-wider hover:underline">
                    View All
                  </Link>
                </div>
                <div className="space-y-4">
                  {opinionArticles.map((art) => (
                    <ArticleCard key={art.id} article={art} variant="opinion" />
                  ))}
                </div>
              </div>

              {/* Explainers Box */}
              <div className="border border-[var(--border-color)] p-4 bg-[var(--surface)] space-y-3">
                <div className="flex items-center justify-between border-b border-[var(--border-color)] pb-2">
                  <span className="text-[11px] font-black uppercase tracking-widest">
                    Explainers (Q&A)
                  </span>
                  <Link href="/explainers" className="text-[11px] font-bold hover:underline">
                    All →
                  </Link>
                </div>
                {EXPLAINERS.map((exp) => (
                  <Link key={exp.id} href="/explainers" className="block group py-1">
                    <span className="text-[10px] font-bold uppercase text-[var(--muted)]">
                      {exp.category} • {exp.country}
                    </span>
                    <h4 className="font-editorial text-sm font-bold group-hover:underline">
                      {exp.title}
                    </h4>
                  </Link>
                ))}
              </div>

              {/* Weekly Quiz Promo */}
              <div className="border-2 border-[var(--foreground)] p-5 bg-[var(--background)] space-y-2">
                <span className="text-[10px] font-black uppercase tracking-widest text-[var(--muted)]">
                  World 24 Times Interactive
                </span>
                <h3 className="font-editorial text-xl font-bold">
                  Test Your Global Awareness
                </h3>
                <p className="text-xs text-[var(--muted)]">
                  Take today&apos;s 3-question news quiz covering world diplomacy, markets, and science.
                </p>
                <Link
                  href="/quiz"
                  className="inline-flex items-center gap-1.5 mt-2 px-4 py-2 bg-[var(--foreground)] text-[var(--background)] text-xs font-bold uppercase tracking-wider"
                >
                  <Radio className="w-3.5 h-3.5" /> Start News Quiz
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* SPECIAL REPORTS & IN-DEPTH ANALYSIS */}
        <SpecialReportsShowcase />

        {/* SPORTS STRIP */}
        {sportsArticles.length > 0 && (
          <section className="max-w-[1320px] mx-auto px-4 py-4">
            <div className="flex items-center justify-between border-b-2 border-[var(--foreground)] pb-2 mb-6">
              <h2 className="font-editorial text-2xl font-bold">Global Sports</h2>
              <Link href="/category/sports" className="text-xs font-bold uppercase tracking-wider hover:underline">
                More Sports →
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {sportsArticles.map((art) => (
                <ArticleCard key={art.id} article={art} />
              ))}
            </div>
          </section>
        )}
      </main>

      <SiteFooter />
    </div>
  );
}
