"use client";

import React, { useState } from "react";
import AdminShell from "@/components/admin/AdminShell";
import { MARKET_TICKERS } from "@/data/mockNews";
import { MarketTickerItem } from "@/types/news";
import { TrendingUp, Plus, Trash2 } from "lucide-react";

export default function AdminMarketsPage() {
  const [tickers, setTickers] = useState<MarketTickerItem[]>(MARKET_TICKERS);
  const [symbol, setSymbol] = useState("");
  const [value, setValue] = useState("");
  const [change, setChange] = useState("+0.25%");
  const [isUp, setIsUp] = useState(true);

  const addTicker = (e: React.FormEvent) => {
    e.preventDefault();
    if (!symbol.trim() || !value.trim()) return;
    setTickers((p) => [
      ...p,
      {
        id: `m-${Date.now()}`,
        symbol: symbol.trim().toUpperCase(),
        name: symbol.trim(),
        value: value.trim(),
        change,
        isUp,
      },
    ]);
    setSymbol("");
    setValue("");
  };

  return (
    <AdminShell>
      <div className="max-w-[1000px] mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-black text-[#2B3674] flex items-center gap-2">
            <TrendingUp className="w-6 h-6 text-[#059669]" /> Markets & Currency Tickers
          </h1>
          <p className="text-xs text-[#64748B]">
            Control the live financial strip displayed below the World 24 Times navigation bar.
          </p>
        </div>

        <form onSubmit={addTicker} className="bg-white border border-[#E8EEF8] rounded-2xl p-5 grid grid-cols-1 sm:grid-cols-5 gap-3 items-end">
          <div>
            <label className="block text-[11px] font-bold mb-1">Symbol</label>
            <input type="text" required value={symbol} onChange={(e) => setSymbol(e.target.value)} placeholder="BTC/USD" className="w-full px-3 py-2 border border-[#E8EEF8] rounded-xl text-xs" />
          </div>
          <div>
            <label className="block text-[11px] font-bold mb-1">Value</label>
            <input type="text" required value={value} onChange={(e) => setValue(e.target.value)} placeholder="96,400" className="w-full px-3 py-2 border border-[#E8EEF8] rounded-xl text-xs" />
          </div>
          <div>
            <label className="block text-[11px] font-bold mb-1">Change</label>
            <input type="text" value={change} onChange={(e) => setChange(e.target.value)} className="w-full px-3 py-2 border border-[#E8EEF8] rounded-xl text-xs" />
          </div>
          <div>
            <label className="block text-[11px] font-bold mb-1">Direction</label>
            <select value={isUp ? "up" : "down"} onChange={(e) => setIsUp(e.target.value === "up")} className="w-full px-3 py-2 border border-[#E8EEF8] rounded-xl text-xs font-bold">
              <option value="up">Positive (+)</option>
              <option value="down">Negative (-)</option>
            </select>
          </div>
          <button type="submit" className="py-2 bg-[#0B7A43] text-white rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1 cursor-pointer">
            <Plus className="w-4 h-4" /> Add Ticker
          </button>
        </form>

        <div className="bg-white border border-[#E8EEF8] rounded-2xl overflow-hidden">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F8FAFC] border-b border-[#E8EEF8] text-[#A3AED0] uppercase text-[10px]">
              <tr>
                <th className="p-4">Symbol</th>
                <th className="p-4">Value</th>
                <th className="p-4">Change</th>
                <th className="p-4 text-right">Remove</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F4F7FC]">
              {tickers.map((t) => (
                <tr key={t.id}>
                  <td className="p-4 font-bold text-[#2B3674]">{t.symbol}</td>
                  <td className="p-4 font-semibold">{t.value}</td>
                  <td className={`p-4 font-bold ${t.isUp ? "text-emerald-600" : "text-red-600"}`}>{t.change}</td>
                  <td className="p-4 text-right">
                    <button type="button" onClick={() => setTickers((p) => p.filter((x) => x.id !== t.id))} className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg cursor-pointer">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminShell>
  );
}
