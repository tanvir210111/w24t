"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Bookmark, CheckCircle2, Clock } from "lucide-react";
import { Article } from "@/types/news";
import { formatRelativeTime } from "@/services/newsService";

interface ArticleCardProps {
  article: Article;
  variant?: "lead" | "featured" | "standard" | "compact" | "horizontal" | "opinion";
}

export default function ArticleCard({
  article,
  variant = "standard",
}: ArticleCardProps) {
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    try {
      const list: string[] = JSON.parse(localStorage.getItem("w24t_bookmarks") || "[]");
      setSaved(list.includes(article.slug));
    } catch {
      // ignore
    }
  }, [article.slug]);

  const toggleSave = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      const list: string[] = JSON.parse(localStorage.getItem("w24t_bookmarks") || "[]");
      const next = list.includes(article.slug)
        ? list.filter((s) => s !== article.slug)
        : [...list, article.slug];
      localStorage.setItem("w24t_bookmarks", JSON.stringify(next));
      setSaved(!saved);
    } catch {
      // ignore
    }
  };

  if (variant === "compact") {
    return (
      <motion.article
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.25 }}
        className="py-3 border-b border-[var(--border-color)] last:border-b-0 group"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1 flex-1">
            <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-[var(--muted)]">
              <span>{article.category}</span>
              <span>•</span>
              <Link href={`/country/${article.countrySlug}`} className="hover:underline text-[var(--foreground)]">
                {article.country}
              </Link>
            </div>
            <Link href={`/news/${article.slug}`}>
              <h3 className="font-editorial text-[16px] font-semibold leading-snug group-hover:underline">
                {article.title}
              </h3>
            </Link>
            <p className="text-[11px] text-[var(--muted)]">
              {formatRelativeTime(article.publishedAt)} • {article.readTimeMinutes} min read
            </p>
          </div>
          <Link href={`/news/${article.slug}`} className="w-20 h-16 shrink-0 overflow-hidden bg-[var(--surface)]">
            <img
              src={article.image}
              alt={article.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </Link>
        </div>
      </motion.article>
    );
  }

  if (variant === "horizontal") {
    return (
      <motion.article
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.3 }}
        className="py-5 border-b border-[var(--border-color)] group grid grid-cols-1 sm:grid-cols-12 gap-4 items-start"
      >
        <div className="sm:col-span-8 space-y-1.5">
          <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-[var(--muted)]">
            {article.isBreaking && (
              <span className="text-red-600 font-black">Breaking</span>
            )}
            <span>{article.category}</span>
            <span>•</span>
            <Link href={`/country/${article.countrySlug}`} className="hover:underline text-[var(--foreground)]">
              {article.country}
            </Link>
          </div>
          <Link href={`/news/${article.slug}`}>
            <h3 className="font-editorial text-xl font-bold leading-snug group-hover:underline">
              {article.title}
            </h3>
          </Link>
          <p className="text-sm text-[var(--muted)] line-clamp-2">{article.summary}</p>
          <div className="flex items-center justify-between pt-1 text-[11px] text-[var(--muted)]">
            <span>
              By <Link href={`/author/${article.author.slug}`} className="font-semibold text-[var(--foreground)] hover:underline">{article.author.name}</Link> • {formatRelativeTime(article.publishedAt)}
            </span>
            <button
              type="button"
              onClick={toggleSave}
              aria-label="Bookmark"
              className="p-1 hover:text-[var(--foreground)] cursor-pointer"
            >
              <Bookmark className={`w-3.5 h-3.5 ${saved ? "fill-current text-[var(--foreground)]" : ""}`} />
            </button>
          </div>
        </div>
        <Link href={`/news/${article.slug}`} className="sm:col-span-4 aspect-[16/10] overflow-hidden bg-[var(--surface)]">
          <img
            src={article.image}
            alt={article.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </Link>
      </motion.article>
    );
  }

  if (variant === "lead") {
    return (
      <motion.article
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="group space-y-3"
      >
        <Link href={`/news/${article.slug}`} className="block aspect-[16/9] overflow-hidden bg-[var(--surface)]">
          <img
            src={article.image}
            alt={article.title}
            className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
          />
        </Link>
        <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[var(--muted)]">
          <div className="flex items-center gap-2">
            {article.isBreaking && (
              <span className="px-1.5 py-0.5 bg-red-600 text-white text-[9px]">Breaking</span>
            )}
            <span>{article.category}</span>
            <span>•</span>
            <Link href={`/country/${article.countrySlug}`} className="text-[var(--foreground)] hover:underline">
              {article.country}
            </Link>
            {article.factChecked && (
              <span className="inline-flex items-center gap-0.5 text-emerald-700 dark:text-emerald-400">
                <CheckCircle2 className="w-3 h-3" /> Verified
              </span>
            )}
          </div>
          <button type="button" onClick={toggleSave} className="cursor-pointer hover:text-[var(--foreground)]">
            <Bookmark className={`w-4 h-4 ${saved ? "fill-current text-[var(--foreground)]" : ""}`} />
          </button>
        </div>
        <Link href={`/news/${article.slug}`}>
          <h1 className="font-editorial text-2xl sm:text-4xl font-bold leading-[1.12] tracking-tight group-hover:underline">
            {article.title}
          </h1>
        </Link>
        <p className="text-sm sm:text-base text-[var(--muted)] leading-relaxed">
          {article.subtitle}
        </p>
        <div className="flex items-center gap-3 text-xs text-[var(--muted)] pt-1">
          <span>
            By <Link href={`/author/${article.author.slug}`} className="font-semibold text-[var(--foreground)] hover:underline">{article.author.name}</Link>
          </span>
          <span>•</span>
          <span>{formatRelativeTime(article.publishedAt)}</span>
          <span>•</span>
          <span className="inline-flex items-center gap-1">
            <Clock className="w-3 h-3" /> {article.readTimeMinutes} min read
          </span>
        </div>
      </motion.article>
    );
  }

  // standard & opinion
  return (
    <motion.article
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.28 }}
      className={`group flex flex-col space-y-2.5 ${
        variant === "opinion" ? "p-4 border border-[var(--border-color)] bg-[var(--surface)]" : ""
      }`}
    >
      <Link href={`/news/${article.slug}`} className="block aspect-[16/10] overflow-hidden bg-[var(--surface)]">
        <img
          src={article.image}
          alt={article.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </Link>
      <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-[var(--muted)]">
        <div className="flex items-center gap-1.5">
          <span>{variant === "opinion" ? "Opinion" : article.category}</span>
          <span>•</span>
          <Link href={`/country/${article.countrySlug}`} className="text-[var(--foreground)] hover:underline">
            {article.country}
          </Link>
        </div>
        <button type="button" onClick={toggleSave} className="cursor-pointer hover:text-[var(--foreground)]">
          <Bookmark className={`w-3.5 h-3.5 ${saved ? "fill-current text-[var(--foreground)]" : ""}`} />
        </button>
      </div>
      <Link href={`/news/${article.slug}`}>
        <h3 className="font-editorial text-lg font-bold leading-snug group-hover:underline">
          {article.title}
        </h3>
      </Link>
      <p className="text-xs text-[var(--muted)] line-clamp-2 leading-relaxed">
        {article.summary}
      </p>
      <div className="text-[11px] text-[var(--muted)] pt-0.5">
        <Link href={`/author/${article.author.slug}`} className="font-medium text-[var(--foreground)] hover:underline">
          {article.author.name}
        </Link>{" "}
        • {formatRelativeTime(article.publishedAt)}
      </div>
    </motion.article>
  );
}
