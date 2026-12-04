import React from "react";
import Link from "next/link";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import { CORRECTIONS } from "@/services/newsService";
import { ShieldCheck } from "lucide-react";

export default function CorrectionsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--background)]">
      <SiteHeader />
      <main className="flex-1 max-w-[860px] w-full mx-auto px-4 py-8 space-y-8">
        <div className="border-b-2 border-[var(--foreground)] pb-5">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[var(--muted)]">
            <ShieldCheck className="w-4 h-4 text-[var(--foreground)]" />
            <span>Editorial Transparency</span>
          </div>
          <h1 className="font-editorial text-4xl font-bold mt-1">
            Corrections & Editorial Standards
          </h1>
          <p className="text-sm text-[var(--muted)] mt-2">
            World 24 Times is committed to accuracy, independent verification, and prompt public corrections whenever errors occur.
          </p>
        </div>

        <div className="space-y-4">
          {CORRECTIONS.map((c) => (
            <div key={c.id} className="border border-[var(--border-color)] p-5 bg-[var(--surface)] space-y-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--muted)]">
                {c.date}
              </span>
              <h2 className="font-editorial text-xl font-bold">
                <Link href={`/news/${c.articleSlug}`} className="hover:underline">
                  {c.articleTitle}
                </Link>
              </h2>
              <p className="text-sm text-[var(--muted)]">{c.note}</p>
            </div>
          ))}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
