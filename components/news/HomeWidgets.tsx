"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, BarChart3, BookOpen, Sparkles, Clock } from "lucide-react";
import {
  DAILY_BRIEFING,
  POLLS,
  getAllArticles,
  getTrendingArticles,
  getEditorsPicks,
} from "@/services/newsService";

export function TrendingTabsSidebar() {
  const [tab, setTab] = useState<"trending" | "picks">("trending");
  const trending = getTrendingArticles();
  const picks = getEditorsPicks();
  const items = tab === "trending" ? trending : picks;

  return (
    <div className="border border-[var(--border-color)] p-4 bg-[var(--background)]">
      <div className="flex border-b border-[var(--border-color)] mb-3">
        <button
          type="button"
          onClick={() => setTab("trending")}
          className={`flex-1 pb-2 text-xs font-bold uppercase tracking-wider cursor-pointer border-b-2 transition-colors ${
            tab === "trending"
              ? "border-[var(--foreground)] text-[var(--foreground)]"
              : "border-transparent text-[var(--muted)]"
          }`}
        >
          Most Read
        </button>
        <button
          type="button"
          onClick={() => setTab("picks")}
          className={`flex-1 pb-2 text-xs font-bold uppercase tracking-wider cursor-pointer border-b-2 transition-colors ${
            tab === "picks"
              ? "border-[var(--foreground)] text-[var(--foreground)]"
              : "border-transparent text-[var(--muted)]"
          }`}
        >
          Editor&apos;s Picks
        </button>
      </div>

      <ol className="divide-y divide-[var(--border-color)]">
        {items.slice(0, 5).map((item, idx) => (
          <li key={item.id} className="py-3 flex gap-3 items-start group">
            <span className="font-editorial text-xl font-bold text-[var(--muted)] leading-none pt-0.5">
              {idx + 1}
            </span>
            <div className="space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--muted)]">
                {item.country}
              </span>
              <Link href={`/news/${item.slug}`}>
                <h4 className="font-editorial text-sm font-semibold leading-snug group-hover:underline">
                  {item.title}
                </h4>
              </Link>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function DailyBriefingStrip() {
  return (
    <section className="border-y-2 border-[var(--foreground)] bg-[var(--surface)] py-6 my-8">
      <div className="max-w-[1320px] mx-auto px-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4" />
            <h2 className="text-xs font-black uppercase tracking-widest">
              The Daily Briefing — Today in 5 Minutes
            </h2>
          </div>
          <Link
            href="/todays-paper"
            className="text-xs font-semibold hover:underline inline-flex items-center gap-1"
          >
            <span>Today&apos;s Paper</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {DAILY_BRIEFING.map((item) => (
            <Link
              key={item.id}
              href={`/news/${item.articleSlug}`}
              className="group p-3 bg-[var(--background)] border border-[var(--border-color)] hover:border-[var(--foreground)] transition-colors flex flex-col justify-between"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-[var(--muted)]">
                  <span>0{item.order} • {item.category}</span>
                  <span>{item.country}</span>
                </div>
                <h3 className="font-editorial text-sm font-bold leading-snug group-hover:underline">
                  {item.headline}
                </h3>
                <p className="text-xs text-[var(--muted)] line-clamp-2">
                  {item.summary}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ReaderPollWidget() {
  const poll = POLLS[0];
  const [selected, setSelected] = useState<string | null>(null);
  const [voted, setVoted] = useState(false);

  if (!poll) return null;

  return (
    <div className="border border-[var(--foreground)] p-5 bg-[var(--surface)] space-y-3">
      <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-[var(--muted)]">
        <BarChart3 className="w-3.5 h-3.5 text-[var(--foreground)]" />
        <span>Global Reader Poll</span>
      </div>
      <h4 className="font-editorial text-base font-bold leading-snug">
        {poll.question}
      </h4>
      <div className="space-y-2">
        {poll.options.map((opt) => {
          const total = poll.totalVotes + (voted ? 1 : 0);
          const count = opt.votes + (voted && selected === opt.id ? 1 : 0);
          const pct = Math.round((count / total) * 100);
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => {
                setSelected(opt.id);
                setVoted(true);
              }}
              className="w-full text-left border border-[var(--border-color)] bg-[var(--background)] p-2.5 text-xs relative overflow-hidden cursor-pointer hover:border-[var(--foreground)] transition-colors"
            >
              {voted && (
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${pct}%` }}
                  className="absolute inset-y-0 left-0 bg-[var(--foreground)]/10"
                />
              )}
              <div className="relative flex items-center justify-between gap-2">
                <span className="font-medium">{opt.label}</span>
                {voted && <span className="font-bold shrink-0">{pct}%</span>}
              </div>
            </button>
          );
        })}
      </div>
      <p className="text-[10px] text-[var(--muted)]">
        {poll.totalVotes + (voted ? 1 : 0)} readers voted
      </p>
    </div>
  );
}

export function SpecialReportsShowcase() {
  const reports = getAllArticles().slice(0, 3);
  if (reports.length === 0) return null;

  return (
    <section className="bg-[#111111] text-white py-12 my-10">
      <div className="max-w-[1320px] mx-auto px-4">
        <div className="flex items-center justify-between mb-6 border-b border-white/20 pb-3">
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4" />
            <span className="text-xs font-bold uppercase tracking-widest">
              Special Reports &amp; In-Depth Analysis
            </span>
          </div>
          <Link href="/explainers" className="text-xs font-semibold text-white/75 hover:text-white hover:underline">
            Explore Explainers →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reports.map((art) => (
            <Link
              key={art.id}
              href={`/news/${art.slug}`}
              className="group border border-white/15 bg-white/[0.03] hover:border-white/50 transition-colors flex flex-col overflow-hidden"
            >
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src={art.image}
                  alt={art.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-widest text-white/60">
                    <span>{art.category} • {art.country}</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {art.readTimeMinutes}m
                    </span>
                  </div>
                  <h3 className="font-editorial text-xl font-bold leading-snug group-hover:underline">
                    {art.title}
                  </h3>
                  <p className="text-xs text-white/70 line-clamp-2 leading-relaxed">
                    {art.summary}
                  </p>
                </div>
                <p className="text-[11px] font-semibold text-white/60 pt-2 border-t border-white/10">
                  By {art.author.name}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
