import React from "react";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import ArticleCard from "@/components/news/ArticleCard";
import { getAuthorBySlug, getArticlesByAuthor, AUTHORS } from "@/services/newsService";
import { MapPin } from "lucide-react";

export default async function AuthorPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const author = getAuthorBySlug(slug) || AUTHORS[0];
  const articles = getArticlesByAuthor(author.slug);

  return (
    <div className="min-h-screen flex flex-col bg-[var(--background)]">
      <SiteHeader />
      <main className="flex-1 max-w-[1100px] w-full mx-auto px-4 py-8">
        <div className="border-b-2 border-[var(--foreground)] pb-8 mb-8 flex flex-col sm:flex-row items-start sm:items-center gap-6">
          <img
            src={author.avatar}
            alt={author.name}
            className="w-24 h-24 rounded-full object-cover border border-[var(--foreground)]"
          />
          <div className="space-y-1.5">
            <span className="text-xs font-bold uppercase tracking-widest text-[var(--muted)]">
              {author.role}
            </span>
            <h1 className="font-editorial text-4xl font-bold">{author.name}</h1>
            <p className="text-sm text-[var(--muted)] max-w-2xl">{author.bio}</p>
            <p className="text-xs font-semibold inline-flex items-center gap-1 pt-1">
              <MapPin className="w-3.5 h-3.5" /> {author.location}
            </p>
          </div>
        </div>

        <h2 className="font-editorial text-2xl font-bold mb-6">
          Dispatches by {author.name} ({articles.length})
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {articles.map((art) => (
            <ArticleCard key={art.id} article={art} />
          ))}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
