"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Sun,
  Moon,
  Menu,
  X,
  Radio,
  Globe2,
  Bookmark,
  Newspaper,
  TrendingUp,
  TrendingDown,
  LogIn,
  Clock,
} from "lucide-react";
import {
  CATEGORIES,
  MARKET_TICKERS,
  getBreakingArticles,
} from "@/services/newsService";

const WORLD_TIMEZONES = [
  { label: "Bangladesh (Dhaka)", tz: "Asia/Dhaka" },
  { label: "United States (New York)", tz: "America/New_York" },
  { label: "United Kingdom (London)", tz: "Europe/London" },
  { label: "Japan (Tokyo)", tz: "Asia/Tokyo" },
  { label: "India (New Delhi)", tz: "Asia/Kolkata" },
  { label: "UAE (Dubai)", tz: "Asia/Dubai" },
  { label: "Saudi Arabia (Riyadh)", tz: "Asia/Riyadh" },
  { label: "Germany (Berlin)", tz: "Europe/Berlin" },
  { label: "France (Paris)", tz: "Europe/Paris" },
  { label: "Singapore", tz: "Asia/Singapore" },
  { label: "Australia (Sydney)", tz: "Australia/Sydney" },
  { label: "Canada (Toronto)", tz: "America/Toronto" },
];

export default function SiteHeader() {
  const router = useRouter();
  const [isDark, setIsDark] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [subscribeOpen, setSubscribeOpen] = useState(false);
  const [subEmail, setSubEmail] = useState("");
  const [subDone, setSubDone] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPass, setLoginPass] = useState("");
  const [loggedInUser, setLoggedInUser] = useState<string | null>(null);
  const [selectedTz, setSelectedTz] = useState(WORLD_TIMEZONES[0].tz);
  const [liveClock, setLiveClock] = useState("");

  const breakingArticles = getBreakingArticles();

  useEffect(() => {
    const saved = localStorage.getItem("w24t_theme");
    if (saved === "dark") {
      document.documentElement.classList.add("dark");
      setIsDark(true);
    }
    const savedUser = localStorage.getItem("w24t_reader_email");
    if (savedUser) setLoggedInUser(savedUser);
  }, []);

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-US", {
          timeZone: selectedTz,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        }).format(new Date());
        setLiveClock(formatted);
      } catch {
        setLiveClock("");
      }
    };
    updateClock();
    const id = setInterval(updateClock, 1000);
    return () => clearInterval(id);
  }, [selectedTz]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === "/" &&
        !["INPUT", "TEXTAREA"].includes((e.target as HTMLElement)?.tagName)
      ) {
        e.preventDefault();
        setSearchOpen(true);
      } else if (e.key === "Escape") {
        setSearchOpen(false);
        setSubscribeOpen(false);
        setLoginOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    if (next) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("w24t_theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("w24t_theme", "light");
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    setSearchOpen(false);
    router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
  };

  const todayFormatted = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <header className="w-full border-b border-[var(--border-color)] bg-[var(--background)]">
      {/* 1. Top Utility Bar */}
      <div className="border-b border-[var(--border-color)] bg-[var(--surface)]">
        <div className="max-w-[1320px] mx-auto px-3 sm:px-4 py-1.5 flex flex-wrap items-center justify-between gap-2 text-[11px] font-medium text-[var(--muted)]">
          <div className="flex flex-wrap items-center gap-2 sm:gap-3 min-w-0">
            <span className="font-semibold text-[var(--foreground)] hidden sm:inline">
              {todayFormatted}
            </span>
            <div className="inline-flex items-center gap-1 sm:gap-1.5 sm:border-l sm:border-[var(--border-color)] sm:pl-3 min-w-0">
              <Clock className="w-3.5 h-3.5 text-[var(--foreground)] shrink-0" />
              <select
                value={selectedTz}
                onChange={(e) => setSelectedTz(e.target.value)}
                aria-label="Select country time"
                className="bg-transparent text-[11px] font-semibold text-[var(--foreground)] outline-none cursor-pointer max-w-[125px] sm:max-w-none truncate"
              >
                {WORLD_TIMEZONES.map((z) => (
                  <option key={z.tz} value={z.tz} className="bg-[var(--background)] text-[var(--foreground)]">
                    {z.label}
                  </option>
                ))}
              </select>
              {liveClock && (
                <span className="font-mono font-bold text-[var(--foreground)] ml-0.5 sm:ml-1 shrink-0">
                  {liveClock}
                </span>
              )}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/todays-paper"
              className="hidden sm:inline-flex items-center gap-1 hover:text-[var(--foreground)] transition-colors"
            >
              <Newspaper className="w-3.5 h-3.5" />
              <span>Today&apos;s Paper</span>
            </Link>
            <Link
              href="/my-feed"
              className="hidden sm:inline-flex items-center gap-1 hover:text-[var(--foreground)] transition-colors"
            >
              <Bookmark className="w-3.5 h-3.5" />
              <span>My Feed</span>
            </Link>
            {loggedInUser ? (
              <button
                type="button"
                onClick={() => {
                  localStorage.removeItem("w24t_reader_email");
                  setLoggedInUser(null);
                }}
                className="inline-flex items-center gap-1 hover:text-[var(--foreground)] transition-colors cursor-pointer font-semibold"
                title="Click to sign out"
              >
                <span>{loggedInUser.split("@")[0]} (Sign Out)</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setLoginOpen(true)}
                className="inline-flex items-center gap-1 hover:text-[var(--foreground)] transition-colors cursor-pointer font-semibold"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>Log In</span>
              </button>
            )}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle dark mode"
              className="p-1 rounded hover:bg-[var(--border-color)]/40 text-[var(--foreground)] cursor-pointer"
            >
              {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            </button>
            <button
              type="button"
              onClick={() => setSubscribeOpen(true)}
              className="px-2.5 py-0.5 bg-[var(--foreground)] text-[var(--background)] font-bold uppercase tracking-wider text-[10px] cursor-pointer hover:opacity-85 transition-opacity"
            >
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* 2. Masthead with Official Logo */}
      <div className="max-w-[1320px] mx-auto px-4 py-4 flex items-center justify-between gap-4 border-b border-[var(--border-color)]">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((p) => !p)}
            aria-label="Toggle Menu"
            className="lg:hidden p-1.5 border border-[var(--border-color)] cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          <div className="hidden lg:flex items-center gap-2 text-xs text-[var(--muted)]">
            <Globe2 className="w-4 h-4 text-[var(--foreground)]" />
            <span className="uppercase tracking-widest font-semibold text-[10px]">
              Global Edition
            </span>
          </div>
        </div>

        <Link href="/" className="flex items-center justify-center min-w-0">
          <Image
            src="/images/w24t-logo.png"
            alt="World 24 Times — The Voice of Truth, The Power of Justice"
            width={620}
            height={203}
            priority
            className="h-16 sm:h-24 md:h-32 max-w-[205px] sm:max-w-none w-auto object-contain"
          />
        </Link>

        <div className="flex items-center gap-2.5">
          <Link
            href="/live"
            className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 border border-red-600/30 bg-red-600/5 text-red-600 text-[11px] font-bold uppercase tracking-wider hover:bg-red-600 hover:text-white transition-colors"
          >
            <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
            <span>Live</span>
          </Link>
          <button
            type="button"
            onClick={() => setSearchOpen((p) => !p)}
            aria-label="Search"
            className="p-2 border border-[var(--border-color)] hover:bg-[var(--surface)] transition-colors cursor-pointer"
          >
            <Search className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* 3. Primary Navigation Bar */}
      <nav className="hidden lg:block border-b border-[var(--foreground)]">
        <div className="max-w-[1320px] mx-auto px-4 flex items-center justify-center gap-7 py-2.5 text-[12px] font-semibold uppercase tracking-wider">
          <Link href="/" className="hover:underline underline-offset-4">
            Home
          </Link>
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              href={`/category/${cat.slug}`}
              className="hover:underline underline-offset-4"
            >
              {cat.name}
            </Link>
          ))}
          <Link
            href="/#explore-world"
            className="inline-flex items-center gap-1 hover:underline underline-offset-4"
          >
            <Globe2 className="w-3.5 h-3.5" />
            <span>World Map</span>
          </Link>
          <Link href="/explainers" className="hover:underline underline-offset-4">
            Explainers
          </Link>
          <Link href="/quiz" className="hover:underline underline-offset-4">
            News Quiz
          </Link>
        </div>
      </nav>

      {/* 4. Markets & Currency Strip (Reuters / Bloomberg style) */}
      <div className="border-b border-[var(--border-color)] bg-[var(--surface)] overflow-hidden">
        <div className="max-w-[1320px] mx-auto px-4 py-1.5 flex items-center gap-6 overflow-x-auto no-scrollbar text-[11px]">
          <span className="font-bold uppercase tracking-wider text-[10px] text-[var(--muted)] shrink-0">
            Markets
          </span>
          {MARKET_TICKERS.map((m) => (
            <div key={m.id} className="flex items-center gap-1.5 shrink-0">
              <span className="font-bold text-[var(--foreground)]">{m.symbol}</span>
              <span className="text-[var(--muted)]">{m.value}</span>
              <span
                className={`inline-flex items-center gap-0.5 font-semibold ${
                  m.isUp ? "text-emerald-700 dark:text-emerald-400" : "text-red-600"
                }`}
              >
                {m.isUp ? (
                  <TrendingUp className="w-3 h-3" />
                ) : (
                  <TrendingDown className="w-3 h-3" />
                )}
                {m.change}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* 5. Breaking News Ticker */}
      {breakingArticles.length > 0 && (
        <div className="border-b border-[var(--border-color)] bg-[var(--background)] overflow-hidden">
          <div className="max-w-[1320px] mx-auto px-4 py-2 flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-red-600 text-white text-[10px] font-black uppercase tracking-widest shrink-0">
              <Radio className="w-3 h-3" />
              Breaking
            </span>
            <div className="overflow-hidden flex-1">
              <div className="animate-ticker gap-10 text-xs font-medium">
                {[...breakingArticles, ...breakingArticles].map((item, idx) => (
                  <Link
                    key={`${item.id}-${idx}`}
                    href={`/news/${item.slug}`}
                    className="hover:underline whitespace-nowrap inline-flex items-center gap-2"
                  >
                    <span className="font-bold uppercase text-[10px] text-[var(--muted)]">
                      [{item.country}]
                    </span>
                    <span>{item.title}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Search Overlay */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="border-b border-[var(--border-color)] bg-[var(--surface)] overflow-hidden"
          >
            <form
              onSubmit={handleSearch}
              className="max-w-[780px] mx-auto px-4 py-4 flex items-center gap-2"
            >
              <Search className="w-4 h-4 text-[var(--muted)] shrink-0" />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search World 24 Times by headline, country (e.g. Bangladesh), or topic..."
                className="flex-1 bg-transparent text-sm outline-none border-b border-[var(--border-color)] py-1.5"
              />
              <button
                type="submit"
                className="px-4 py-1.5 bg-[var(--foreground)] text-[var(--background)] text-xs font-bold uppercase tracking-wider cursor-pointer"
              >
                Search
              </button>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="p-1.5 text-[var(--muted)] hover:text-[var(--foreground)] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="lg:hidden border-b border-[var(--border-color)] bg-[var(--background)] px-4 py-4 space-y-3"
          >
            <div className="grid grid-cols-2 gap-2 text-xs font-semibold uppercase tracking-wider">
              <Link href="/" onClick={() => setMobileMenuOpen(false)} className="py-1.5 border-b border-[var(--border-color)]">
                Home
              </Link>
              {CATEGORIES.map((cat) => (
                <Link
                  key={cat.id}
                  href={`/category/${cat.slug}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-1.5 border-b border-[var(--border-color)]"
                >
                  {cat.name}
                </Link>
              ))}
              <Link href="/live" onClick={() => setMobileMenuOpen(false)} className="py-1.5 border-b border-[var(--border-color)] text-red-600">
                Live Updates
              </Link>
              <Link href="/#explore-world" onClick={() => setMobileMenuOpen(false)} className="py-1.5 border-b border-[var(--border-color)]">
                3D World Map
              </Link>
              <Link href="/todays-paper" onClick={() => setMobileMenuOpen(false)} className="py-1.5 border-b border-[var(--border-color)]">
                Today&apos;s Paper
              </Link>
              <Link href="/my-feed" onClick={() => setMobileMenuOpen(false)} className="py-1.5 border-b border-[var(--border-color)]">
                My Feed
              </Link>
              <Link href="/explainers" onClick={() => setMobileMenuOpen(false)} className="py-1.5 border-b border-[var(--border-color)]">
                Explainers
              </Link>
              <Link href="/quiz" onClick={() => setMobileMenuOpen(false)} className="py-1.5 border-b border-[var(--border-color)]">
                News Quiz
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Reader Login Modal */}
      <AnimatePresence>
        {loginOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
            onClick={() => setLoginOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-[var(--background)] border border-[var(--foreground)] p-6 space-y-4"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-[var(--muted)]">
                    World 24 Times Account
                  </p>
                  <h3 className="font-editorial text-2xl font-bold mt-1">
                    Reader Sign In
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setLoginOpen(false)}
                  className="p-1 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!loginEmail.trim()) return;
                  localStorage.setItem("w24t_reader_email", loginEmail.trim());
                  setLoggedInUser(loginEmail.trim());
                  setLoginOpen(false);
                }}
                className="space-y-3"
              >
                <input
                  type="email"
                  required
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="Email address"
                  className="w-full px-3 py-2 border border-[var(--border-color)] bg-transparent text-sm outline-none focus:border-[var(--foreground)]"
                />
                <input
                  type="password"
                  required
                  value={loginPass}
                  onChange={(e) => setLoginPass(e.target.value)}
                  placeholder="Password"
                  className="w-full px-3 py-2 border border-[var(--border-color)] bg-transparent text-sm outline-none focus:border-[var(--foreground)]"
                />
                <button
                  type="submit"
                  className="w-full py-2.5 bg-[var(--foreground)] text-[var(--background)] text-xs font-bold uppercase tracking-widest cursor-pointer"
                >
                  Log In
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Subscribe Modal */}
      <AnimatePresence>
        {subscribeOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
            onClick={() => setSubscribeOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-[var(--background)] border border-[var(--foreground)] p-6 space-y-4"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-[var(--muted)]">
                    World 24 Times Dispatch
                  </p>
                  <h3 className="font-editorial text-2xl font-bold mt-1">
                    Get the Morning Briefing
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSubscribeOpen(false)}
                  className="p-1 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className="text-sm text-[var(--muted)]">
                Receive our essential global headlines, country alerts, and market summaries directly in your inbox.
              </p>
              {subDone ? (
                <div className="p-3 border border-[var(--foreground)] bg-[var(--surface)] text-sm font-medium">
                  Thank you for subscribing to World 24 Times.
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (subEmail.trim()) setSubDone(true);
                  }}
                  className="space-y-3"
                >
                  <input
                    type="email"
                    required
                    value={subEmail}
                    onChange={(e) => setSubEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-3 py-2 border border-[var(--border-color)] bg-transparent text-sm outline-none focus:border-[var(--foreground)]"
                  />
                  <button
                    type="submit"
                    className="w-full py-2.5 bg-[var(--foreground)] text-[var(--background)] text-xs font-bold uppercase tracking-widest cursor-pointer"
                  >
                    Subscribe Free
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
