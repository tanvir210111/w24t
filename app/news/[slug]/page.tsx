"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import ArticleCard from "@/components/news/ArticleCard";
import {
  getArticleBySlug,
  getAllArticles,
  formatRelativeTime,
} from "@/services/newsService";
import {
  Bookmark,
  CheckCircle2,
  Clock,
  Headphones,
  Pause,
  Play,
  Printer,
  Share2,
  Type,
  MessageSquare,
  ListPlus,
} from "lucide-react";

export default function ArticleDetailPage() {
  const params = useParams();
  const slug = String(params?.slug || "");
  const article = getArticleBySlug(slug) || getAllArticles()[0];
  const related = getAllArticles()
    .filter((a) => a.id !== article.id)
    .slice(0, 3);

  const [progress, setProgress] = useState(0);
  const [fontSize, setFontSize] = useState<"sm" | "md" | "lg">("md");
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState<1 | 1.5>(1);
  const [saved, setSaved] = useState(false);
  const [queued, setQueued] = useState(false);
  const [copied, setCopied] = useState(false);
  const [comments, setComments] = useState([
    {
      id: "c1",
      author: "A. Rahman",
      time: "18m ago",
      text: "Crucial development for regional trade logistics and climate resilience.",
    },
  ]);
  const [commentInput, setCommentInput] = useState("");

  useEffect(() => {
    const onScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setProgress(Math.min(100, Math.round((window.scrollY / docHeight) * 100)));
      }
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const toggleListen = () => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    if (isPlaying) {
      window.speechSynthesis.cancel();
      setIsPlaying(false);
      return;
    }
    const text = `${article.title}. ${article.subtitle}. ${article.content.join(" ")}`;
    const utter = new SpeechSynthesisUtterance(text);
    utter.rate = speed;
    utter.onend = () => setIsPlaying(false);
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utter);
    setIsPlaying(true);
  };

  const handleShare = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard?.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const fontSizeClass =
    fontSize === "sm"
      ? "text-[16px] leading-relaxed"
      : fontSize === "lg"
      ? "text-[20px] leading-loose"
      : "text-[18px] leading-[1.75]";

  return (
    <div className="min-h-screen flex flex-col bg-[var(--background)]">
      {/* Reading Progress Bar */}
      <div className="fixed top-0 left-0 right-0 z-50 h-1 bg-transparent no-print">
        <div
          className="h-full bg-[var(--foreground)] transition-all duration-150"
          style={{ width: `${progress}%` }}
        />
      </div>

      <SiteHeader />

      <main className="flex-1 max-w-[880px] w-full mx-auto px-4 py-8">
        {/* Breadcrumb & Badges */}
        <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--muted)] mb-3">
          <Link href={`/category/${article.categorySlug}`} className="hover:underline text-[var(--foreground)]">
            {article.category}
          </Link>
          <span>•</span>
          <Link href={`/country/${article.countrySlug}`} className="hover:underline text-[var(--foreground)]">
            {article.country}
          </Link>
          {article.factChecked && (
            <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 ml-2">
              <CheckCircle2 className="w-3.5 h-3.5" /> Fact-Checked
            </span>
          )}
        </div>

        {/* Headline */}
        <h1 className="font-editorial text-3xl sm:text-5xl font-bold leading-[1.1] tracking-tight">
          {article.title}
        </h1>
        <p className="text-base sm:text-xl text-[var(--muted)] mt-3 leading-relaxed">
          {article.subtitle}
        </p>

        {/* Author + Toolbar */}
        <div className="my-6 py-4 border-y border-[var(--border-color)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img
              src={article.author.avatar}
              alt={article.author.name}
              className="w-10 h-10 rounded-full object-cover border border-[var(--border-color)]"
            />
            <div className="text-xs">
              <Link href={`/author/${article.author.slug}`} className="font-bold hover:underline">
                By {article.author.name}
              </Link>
              <p className="text-[var(--muted)]">
                {article.author.role} • {formatRelativeTime(article.publishedAt)} •{" "}
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3 h-3" /> {article.readTimeMinutes} min read
                </span>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 no-print">
            <button
              type="button"
              onClick={() =>
                setFontSize((p) => (p === "sm" ? "md" : p === "md" ? "lg" : "sm"))
              }
              title="Adjust text size"
              className="px-2.5 py-1.5 border border-[var(--border-color)] text-xs font-semibold inline-flex items-center gap-1 cursor-pointer hover:border-[var(--foreground)]"
            >
              <Type className="w-3.5 h-3.5" />
              <span>{fontSize.toUpperCase()}</span>
            </button>
            <button
              type="button"
              onClick={() => setSaved(!saved)}
              className={`px-2.5 py-1.5 border text-xs font-semibold inline-flex items-center gap-1 cursor-pointer ${
                saved ? "bg-[var(--foreground)] text-[var(--background)] border-[var(--foreground)]" : "border-[var(--border-color)]"
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" />
              <span>{saved ? "Saved" : "Save"}</span>
            </button>
            <button
              type="button"
              onClick={() => setQueued(!queued)}
              className={`px-2.5 py-1.5 border text-xs font-semibold inline-flex items-center gap-1 cursor-pointer ${
                queued ? "bg-[var(--foreground)] text-[var(--background)] border-[var(--foreground)]" : "border-[var(--border-color)]"
              }`}
            >
              <ListPlus className="w-3.5 h-3.5" />
              <span>{queued ? "In Queue" : "Read Next"}</span>
            </button>
            <button
              type="button"
              onClick={handleShare}
              className="px-2.5 py-1.5 border border-[var(--border-color)] text-xs font-semibold inline-flex items-center gap-1 cursor-pointer hover:border-[var(--foreground)]"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>{copied ? "Copied!" : "Share"}</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="px-2.5 py-1.5 border border-[var(--border-color)] text-xs font-semibold inline-flex items-center gap-1 cursor-pointer hover:border-[var(--foreground)]"
            >
              <Printer className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Listen to Article Audio Player */}
        <div className="mb-6 p-3.5 border border-[var(--foreground)] bg-[var(--surface)] flex items-center justify-between gap-4 no-print">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={toggleListen}
              className="w-9 h-9 rounded-full bg-[var(--foreground)] text-[var(--background)] flex items-center justify-center cursor-pointer"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
            </button>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5">
                <Headphones className="w-3.5 h-3.5" /> Listen to this article
              </p>
              <p className="text-[11px] text-[var(--muted)]">
                {article.readTimeMinutes} min audio edition • Automated Voice
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setSpeed((s) => (s === 1 ? 1.5 : 1))}
            className="px-2.5 py-1 border border-[var(--border-color)] text-xs font-bold cursor-pointer"
          >
            {speed}x
          </button>
        </div>

        {/* Hero Image */}
        <figure className="mb-8">
          <img
            src={article.image}
            alt={article.title}
            className="w-full aspect-[16/9] object-cover bg-[var(--surface)]"
          />
          <figcaption className="text-xs text-[var(--muted)] mt-2 flex flex-wrap justify-between gap-2">
            <span>{article.imageCaption}</span>
            <span className="font-semibold">Credit: {article.imageCredit}</span>
          </figcaption>
        </figure>

        {/* Key Takeaways Box */}
        {article.keyTakeaways && article.keyTakeaways.length > 0 && (
          <div className="mb-8 p-5 border-l-4 border-[var(--foreground)] bg-[var(--surface)] space-y-2">
            <h3 className="text-xs font-black uppercase tracking-widest">
              Key Takeaways (30-Second Summary)
            </h3>
            <ul className="list-disc pl-5 space-y-1.5 text-sm">
              {article.keyTakeaways.map((pt, i) => (
                <li key={i}>{pt}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Article Body */}
        <div className={`font-editorial space-y-5 ${fontSizeClass}`}>
          {article.content.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>

        {/* Smart Brevity: Why it matters / What's next */}
        {(article.whyItMatters || article.whatsNext) && (
          <div className="my-8 grid grid-cols-1 sm:grid-cols-2 gap-4 border-y border-[var(--foreground)] py-5">
            {article.whyItMatters && (
              <div>
                <h4 className="text-xs font-black uppercase tracking-widest mb-1">
                  Why It Matters
                </h4>
                <p className="text-sm text-[var(--muted)]">{article.whyItMatters}</p>
              </div>
            )}
            {article.whatsNext && (
              <div>
                <h4 className="text-xs font-black uppercase tracking-widest mb-1">
                  What&apos;s Next
                </h4>
                <p className="text-sm text-[var(--muted)]">{article.whatsNext}</p>
              </div>
            )}
          </div>
        )}

        {/* Comments Section UI */}
        <section className="my-10 border-t border-[var(--border-color)] pt-8 no-print">
          <h3 className="font-editorial text-2xl font-bold flex items-center gap-2 mb-4">
            <MessageSquare className="w-5 h-5" /> Reader Discussion ({comments.length})
          </h3>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!commentInput.trim()) return;
              setComments([
                {
                  id: `c-${Date.now()}`,
                  author: "Guest Reader",
                  time: "Just now",
                  text: commentInput.trim(),
                },
                ...comments,
              ]);
              setCommentInput("");
            }}
            className="flex gap-2 mb-6"
          >
            <input
              type="text"
              value={commentInput}
              onChange={(e) => setCommentInput(e.target.value)}
              placeholder="Share your perspective respectfully..."
              className="flex-1 px-3 py-2 border border-[var(--border-color)] bg-transparent text-sm outline-none focus:border-[var(--foreground)]"
            />
            <button
              type="submit"
              className="px-4 py-2 bg-[var(--foreground)] text-[var(--background)] text-xs font-bold uppercase tracking-wider cursor-pointer"
            >
              Post
            </button>
          </form>

          <div className="space-y-4">
            {comments.map((c) => (
              <div key={c.id} className="p-4 border border-[var(--border-color)] bg-[var(--surface)]">
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="font-bold">{c.author}</span>
                  <span className="text-[var(--muted)]">{c.time}</span>
                </div>
                <p className="text-sm">{c.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Related Stories */}
        <section className="border-t-2 border-[var(--foreground)] pt-8 no-print">
          <h3 className="font-editorial text-2xl font-bold mb-6">
            More from World 24 Times
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((art) => (
              <ArticleCard key={art.id} article={art} />
            ))}
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
