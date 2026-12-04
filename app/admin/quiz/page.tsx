"use client";

import React, { useState } from "react";
import AdminShell from "@/components/admin/AdminShell";
import { NEWS_QUIZ } from "@/data/mockNews";
import { QuizQuestion } from "@/types/news";
import { Award, Plus, Trash2 } from "lucide-react";

export default function AdminQuizPage() {
  const [questions, setQuestions] = useState<QuizQuestion[]>(NEWS_QUIZ);
  const [question, setQuestion] = useState("");
  const [opt1, setOpt1] = useState("");
  const [opt2, setOpt2] = useState("");

  const addQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim() || !opt1.trim() || !opt2.trim()) return;
    setQuestions((p) => [
      ...p,
      {
        id: `q-${Date.now()}`,
        question: question.trim(),
        options: [opt1.trim(), opt2.trim()],
        correctIndex: 0,
        explanation: "Verified by World 24 Times Editorial Desk.",
        category: "World",
      },
    ]);
    setQuestion("");
    setOpt1("");
    setOpt2("");
  };

  return (
    <AdminShell>
      <div className="max-w-[1000px] mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-black text-[#2B3674] flex items-center gap-2">
            <Award className="w-6 h-6 text-[#2563EB]" /> Weekly News Quiz Manager
          </h1>
          <p className="text-xs text-[#64748B]">
            Add and manage interactive quiz questions for readers.
          </p>
        </div>

        <form onSubmit={addQuestion} className="bg-white border border-[#E8EEF8] rounded-2xl p-5 space-y-3">
          <input type="text" required value={question} onChange={(e) => setQuestion(e.target.value)} placeholder="Quiz Question..." className="w-full px-3.5 py-2 border border-[#E8EEF8] rounded-xl text-sm" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input type="text" required value={opt1} onChange={(e) => setOpt1(e.target.value)} placeholder="Correct Answer Option..." className="px-3.5 py-2 border border-[#E8EEF8] rounded-xl text-xs" />
            <input type="text" required value={opt2} onChange={(e) => setOpt2(e.target.value)} placeholder="Second Option..." className="px-3.5 py-2 border border-[#E8EEF8] rounded-xl text-xs" />
          </div>
          <button type="submit" className="px-4 py-2 bg-[#0B7A43] text-white rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer">
            <Plus className="w-4 h-4" /> Add Quiz Question
          </button>
        </form>

        <div className="space-y-3">
          {questions.map((q, i) => (
            <div key={q.id} className="bg-white border border-[#E8EEF8] rounded-2xl p-4 flex items-start justify-between gap-4">
              <div>
                <span className="text-[10px] font-bold uppercase text-[#64748B]">Q{i + 1} • {q.category}</span>
                <h3 className="font-bold text-sm text-[#2B3674]">{q.question}</h3>
                <p className="text-xs text-emerald-700 mt-1">Answer: {q.options[q.correctIndex]}</p>
              </div>
              <button type="button" onClick={() => setQuestions((p) => p.filter((x) => x.id !== q.id))} className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg cursor-pointer">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </AdminShell>
  );
}
