import React from "react";
import Link from "next/link";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import ArticleCard from "@/components/news/ArticleCard";
import { CATEGORIES, getArticlesByCategory } from "@/services/newsService";

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cat = CATEGORIES.find((c) => c.slug === slug);
  const articles = getArticlesByCategory(slug);

  return (
    <div className="min-h-screen flex flex-col bg-[var(--background)]">
      <SiteHeader />

      <main className="flex-1 max-w-[1320px] w-full mx-auto px-4 py-8">
        <div className="border-b-2 border-[var(--foreground)] pb-5 mb-8">
          <span className="text-[11px] font-bold uppercase tracking-widest text-[var(--muted)]">
            World 24 Times Section
          </span>
          <h1 className="font-editorial text-4xl sm:text-5xl font-bold mt-1">
            {cat?.name || slug.toUpperCase()}
          </h1>
          {cat?.description && (
            <p className="text-sm text-[var(--muted)] mt-2">{cat.description}</p>
          )}
        </div>

        {articles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {articles.map((art) => (
              <ArticleCard key={art.id} article={art} />
            ))}
          </div>
        ) : (
          <div className="p-10 border border-[var(--border-color)] text-center space-y-3">
            <p className="text-sm text-[var(--muted)]">No articles published in this section yet.</p>
            <Link href="/" className="text-xs font-bold underline">
              Return to Front Page
            </Link>
          </div>
        )}
      </main>

      <SiteFooter />
    </div>
  );
}
