import {
  ARTICLES,
  AUTHORS,
  MARKET_TICKERS,
  LIVE_UPDATES,
  DAILY_BRIEFING,
  EXPLAINERS,
  NEWS_QUIZ,
  PHOTO_ESSAYS,
  CORRECTIONS,
  POLLS,
  CATEGORIES,
} from "@/data/mockNews";
import { Article, Author, Continent } from "@/types/news";

export function getAllArticles(status: "PUBLISHED" | "ALL" = "PUBLISHED"): Article[] {
  if (status === "ALL") return ARTICLES;
  return ARTICLES.filter((a) => a.status === "PUBLISHED");
}

export function getArticleBySlug(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}

export function getLeadArticle(): Article {
  return ARTICLES.find((a) => a.isLead) || ARTICLES[0];
}

export function getBreakingArticles(): Article[] {
  return ARTICLES.filter((a) => a.isBreaking && a.status === "PUBLISHED");
}

export function getTrendingArticles(): Article[] {
  return [...ARTICLES]
    .filter((a) => a.status === "PUBLISHED")
    .sort((a, b) => b.views - a.views)
    .slice(0, 6);
}

export function getEditorsPicks(): Article[] {
  return ARTICLES.filter((a) => a.isEditorsPick && a.status === "PUBLISHED");
}

export function getArticlesByCategory(categorySlug: string): Article[] {
  return ARTICLES.filter(
    (a) =>
      a.status === "PUBLISHED" &&
      a.categorySlug.toLowerCase() === categorySlug.toLowerCase()
  );
}

export function getArticlesByCountry(countrySlug: string): Article[] {
  const normalized = countrySlug.toLowerCase();
  return ARTICLES.filter(
    (a) =>
      a.status === "PUBLISHED" &&
      (a.countrySlug.toLowerCase() === normalized ||
        a.countries.some((c) => c.toLowerCase() === normalized))
  );
}

export function getArticlesByContinent(continent: Continent): Article[] {
  return ARTICLES.filter(
    (a) => a.status === "PUBLISHED" && a.continent === continent
  );
}

export function searchArticles(query: string, category?: string): Article[] {
  const q = query.trim().toLowerCase();
  return ARTICLES.filter((a) => {
    if (a.status !== "PUBLISHED") return false;
    if (category && category !== "all" && a.categorySlug !== category) return false;
    if (!q) return true;
    return (
      a.title.toLowerCase().includes(q) ||
      a.summary.toLowerCase().includes(q) ||
      a.country.toLowerCase().includes(q) ||
      a.category.toLowerCase().includes(q) ||
      a.tags.some((t) => t.toLowerCase().includes(q))
    );
  });
}

export function getAuthorBySlug(slug: string): Author | undefined {
  return AUTHORS.find((au) => au.slug === slug);
}

export function getArticlesByAuthor(authorSlug: string): Article[] {
  return ARTICLES.filter(
    (a) => a.status === "PUBLISHED" && a.author.slug === authorSlug
  );
}

export function formatRelativeTime(isoDate: string): string {
  const diffMs = Date.now() - new Date(isoDate).getTime();
  const mins = Math.floor(diffMs / 60000);
  if (mins < 60) return `${Math.max(1, mins)}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  return new Date(isoDate).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export {
  MARKET_TICKERS,
  LIVE_UPDATES,
  DAILY_BRIEFING,
  EXPLAINERS,
  NEWS_QUIZ,
  PHOTO_ESSAYS,
  CORRECTIONS,
  POLLS,
  CATEGORIES,
  AUTHORS,
};
