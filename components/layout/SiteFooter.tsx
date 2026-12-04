"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { CATEGORIES } from "@/services/newsService";

export default function SiteFooter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  return (
    <footer className="mt-16 border-t-2 border-[var(--foreground)] bg-[var(--surface)] text-[var(--foreground)] no-print">
      <div className="max-w-[1320px] mx-auto px-4 py-12">
        {/* Top Logo + Tagline */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-[var(--border-color)]">
          <div className="flex items-center gap-5">
            <Image
              src="/images/w24t-logo.png"
              alt="World 24 Times"
              width={400}
              height={131}
              className="h-20 sm:h-24 w-auto object-contain"
            />
            <p className="text-xs text-[var(--muted)] max-w-xs">
              Independent global journalism delivering verified reporting from every continent.
            </p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (email.trim()) setSubscribed(true);
            }}
            className="flex flex-col sm:flex-row gap-2 w-full md:w-auto"
          >
            {subscribed ? (
              <p className="text-xs font-semibold py-2 px-3 border border-[var(--foreground)]">
                Subscribed to Daily World Briefing.
              </p>
            ) : (
              <>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter email for Daily Briefing..."
                  className="px-3 py-2 text-xs border border-[var(--border-color)] bg-[var(--background)] outline-none min-w-[240px]"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-[var(--foreground)] text-[var(--background)] text-xs font-bold uppercase tracking-wider cursor-pointer"
                >
                  Sign Up
                </button>
              </>
            )}
          </form>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 py-8 text-xs border-b border-[var(--border-color)]">
          <div>
            <h4 className="font-bold uppercase tracking-wider mb-3 text-[11px]">
              Sections
            </h4>
            <ul className="space-y-2 text-[var(--muted)]">
              {CATEGORIES.map((c) => (
                <li key={c.id}>
                  <Link href={`/category/${c.slug}`} className="hover:text-[var(--foreground)] hover:underline">
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-wider mb-3 text-[11px]">
              Special Editions
            </h4>
            <ul className="space-y-2 text-[var(--muted)]">
              <li><Link href="/live" className="hover:text-[var(--foreground)] hover:underline">Live Updates</Link></li>
              <li><Link href="/todays-paper" className="hover:text-[var(--foreground)] hover:underline">Today&apos;s Paper</Link></li>
              <li><Link href="/explainers" className="hover:text-[var(--foreground)] hover:underline">Explainers & Q&A</Link></li>
              <li><Link href="/quiz" className="hover:text-[var(--foreground)] hover:underline">Weekly News Quiz</Link></li>
              <li><Link href="/my-feed" className="hover:text-[var(--foreground)] hover:underline">My Feed & Saved</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-wider mb-3 text-[11px]">
              Newsroom &amp; Connect
            </h4>
            <ul className="space-y-2 text-[var(--muted)]">
              <li><Link href="/author/eleanor-vance" className="hover:text-[var(--foreground)] hover:underline">Global Correspondents</Link></li>
              <li><Link href="/#explore-world" className="hover:text-[var(--foreground)] hover:underline">Interactive 3D World Map</Link></li>
              <li><Link href="/my-feed" className="hover:text-[var(--foreground)] hover:underline">Newsletters &amp; Alerts</Link></li>
              <li><Link href="/corrections" className="hover:text-[var(--foreground)] hover:underline">Editorial Standards</Link></li>
              <li><Link href="/search" className="hover:text-[var(--foreground)] hover:underline">Archive &amp; Research</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-wider mb-3 text-[11px]">
              Standards & Info
            </h4>
            <ul className="space-y-2 text-[var(--muted)]">
              <li><Link href="/corrections" className="hover:text-[var(--foreground)] hover:underline">Corrections & Ethics</Link></li>
              <li><Link href="/search" className="hover:text-[var(--foreground)] hover:underline">Search Archive</Link></li>
              <li><Link href="/my-feed" className="hover:text-[var(--foreground)] hover:underline">Saved & Followed</Link></li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-[var(--muted)]">
          <p>© {new Date().getFullYear()} World 24 Times. All rights reserved.</p>
          <p>The Voice of Truth, The Power of Justice.</p>
        </div>
      </div>
    </footer>
  );
}
