"use client";

import React, { useState } from "react";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import { NEWS_QUIZ } from "@/services/newsService";
import { Award, CheckCircle2, XCircle } from "lucide-react";

export default function QuizPage() {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const score = NEWS_QUIZ.reduce(
    (acc, q) => (answers[q.id] === q.correctIndex ? acc + 1 : acc),
    0
  );
  const allAnswered = Object.keys(answers).length === NEWS_QUIZ.length;

  return (
    <div className="min-h-screen flex flex-col bg-[var(--background)]">
      <SiteHeader />
      <main className="flex-1 max-w-[780px] w-full mx-auto px-4 py-8">
        <div className="border-b-2 border-[var(--foreground)] pb-5 mb-8">
          <span className="text-xs font-bold uppercase tracking-widest text-[var(--muted)]">
            Interactive Edition
          </span>
          <h1 className="font-editorial text-4xl font-bold mt-1">
            World 24 Times Weekly News Quiz
          </h1>
          <p className="text-sm text-[var(--muted)] mt-1">
            Test how closely you followed global diplomacy, trade, and technology this week.
          </p>
        </div>

        <div className="space-y-6">
          {NEWS_QUIZ.map((q, idx) => {
            const chosen = answers[q.id];
            const isAnswered = chosen !== undefined;
            return (
              <div key={q.id} className="border border-[var(--border-color)] p-5 bg-[var(--surface)] space-y-3">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[var(--muted)]">
                  Question {idx + 1} • {q.category}
                </span>
                <h2 className="font-editorial text-xl font-bold">{q.question}</h2>
                <div className="space-y-2">
                  {q.options.map((opt, optIdx) => {
                    const isCorrect = optIdx === q.correctIndex;
                    const isSelected = chosen === optIdx;
                    let cls = "border-[var(--border-color)] bg-[var(--background)]";
                    if (isAnswered) {
                      if (isCorrect) cls = "border-emerald-600 bg-emerald-600/10 font-bold";
                      else if (isSelected) cls = "border-red-600 bg-red-600/10";
                    }
                    return (
                      <button
                        key={optIdx}
                        type="button"
                        disabled={isAnswered}
                        onClick={() => setAnswers((p) => ({ ...p, [q.id]: optIdx }))}
                        className={`w-full text-left px-4 py-2.5 border text-sm flex items-center justify-between cursor-pointer disabled:cursor-default ${cls}`}
                      >
                        <span>{opt}</span>
                        {isAnswered && isCorrect && <CheckCircle2 className="w-4 h-4 text-emerald-600" />}
                        {isAnswered && isSelected && !isCorrect && <XCircle className="w-4 h-4 text-red-600" />}
                      </button>
                    );
                  })}
                </div>
                {isAnswered && (
                  <p className="text-xs text-[var(--muted)] pt-2 border-t border-[var(--border-color)]">
                    {q.explanation}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        {allAnswered && (
          <div className="mt-8 p-6 border-2 border-[var(--foreground)] bg-[var(--surface)] text-center space-y-2">
            <Award className="w-8 h-8 mx-auto" />
            <h3 className="font-editorial text-2xl font-bold">
              Your Score: {score} / {NEWS_QUIZ.length}
            </h3>
            <button
              type="button"
              onClick={() => setAnswers({})}
              className="mt-2 px-4 py-2 bg-[var(--foreground)] text-[var(--background)] text-xs font-bold uppercase tracking-wider cursor-pointer"
            >
              Retake Quiz
            </button>
          </div>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
