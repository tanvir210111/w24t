import React from "react";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import { EXPLAINERS } from "@/services/newsService";
import { HelpCircle } from "lucide-react";

export default function ExplainersPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--background)]">
      <SiteHeader />
      <main className="flex-1 max-w-[960px] w-full mx-auto px-4 py-8">
        <div className="border-b-2 border-[var(--foreground)] pb-5 mb-8">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[var(--muted)]">
            <HelpCircle className="w-4 h-4 text-[var(--foreground)]" />
            <span>In-Depth Q&A</span>
          </div>
          <h1 className="font-editorial text-4xl font-bold mt-1">
            World 24 Times Explainers
          </h1>
          <p className="text-sm text-[var(--muted)] mt-1">
            Complex global policies, economics, and technology broken down into clear questions and answers.
          </p>
        </div>

        <div className="space-y-10">
          {EXPLAINERS.map((exp) => (
            <article key={exp.id} className="border border-[var(--foreground)] bg-[var(--surface)] overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-12">
                <div className="md:col-span-5">
                  <img src={exp.image} alt={exp.title} className="w-full h-full min-h-[220px] object-cover" />
                </div>
                <div className="md:col-span-7 p-6 space-y-4">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[var(--muted)]">
                    {exp.category} • {exp.country}
                  </span>
                  <h2 className="font-editorial text-2xl font-bold">{exp.title}</h2>
                  <p className="text-sm text-[var(--muted)]">{exp.subtitle}</p>
                  <div className="space-y-3 pt-2 border-t border-[var(--border-color)]">
                    {exp.qaPairs.map((qa, i) => (
                      <div key={i} className="space-y-1">
                        <h3 className="text-sm font-bold">{qa.question}</h3>
                        <p className="text-xs text-[var(--muted)] leading-relaxed">{qa.answer}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
