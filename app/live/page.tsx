import React from "react";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import { LIVE_UPDATES } from "@/services/newsService";
import { Radio } from "lucide-react";

export default function LiveUpdatesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--background)]">
      <SiteHeader />
      <main className="flex-1 max-w-[920px] w-full mx-auto px-4 py-8">
        <div className="border-b-2 border-[var(--foreground)] pb-5 mb-8">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-red-600 text-white text-[11px] font-black uppercase tracking-widest mb-2">
            <Radio className="w-3.5 h-3.5 animate-pulse" /> Live Coverage
          </div>
          <h1 className="font-editorial text-4xl font-bold">
            {LIVE_UPDATES[0]?.eventTitle || "Live Global Updates"}
          </h1>
          <p className="text-sm text-[var(--muted)] mt-1">
            Minute-by-minute verified dispatches from our correspondents on the ground.
          </p>
        </div>

        <div className="relative border-l-2 border-[var(--foreground)] pl-6 space-y-8">
          {LIVE_UPDATES.map((entry) => (
            <article key={entry.id} className="relative">
              <span
                className={`absolute -left-[31px] top-1 w-3 h-3 rounded-full border-2 border-[var(--background)] ${
                  entry.isKeyEvent ? "bg-red-600" : "bg-[var(--foreground)]"
                }`}
              />
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--muted)]">
                <span className="text-red-600">{entry.timeAgo}</span>
                <span>•</span>
                <span>By {entry.author}</span>
                {entry.isKeyEvent && (
                  <span className="px-1.5 py-0.5 bg-[var(--foreground)] text-[var(--background)] text-[9px]">
                    Key Event
                  </span>
                )}
              </div>
              <h2 className="font-editorial text-2xl font-bold mt-1">
                {entry.headline}
              </h2>
              <p className="text-sm text-[var(--muted)] mt-2 leading-relaxed">
                {entry.body}
              </p>
            </article>
          ))}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
