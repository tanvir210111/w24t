"use client";

import React, { useState } from "react";
import AdminShell from "@/components/admin/AdminShell";
import { COUNTRIES, CONTINENTS } from "@/data/countries";
import { CountryInfo, Continent } from "@/types/news";
import { Globe2, Plus, Trash2 } from "lucide-react";

export default function AdminCountriesPage() {
  const [countries, setCountries] = useState<CountryInfo[]>(COUNTRIES);
  const [filterCont, setFilterCont] = useState<string>("All");
  const [name, setName] = useState("");
  const [continent, setContinent] = useState<Continent>("Asia");
  const [code, setCode] = useState("");

  const addCountry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    const slug = name.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-");
    setCountries((p) => [
      {
        name: name.trim(),
        slug,
        continent,
        isoNumeric: "000",
        code: (code || name.slice(0, 2)).toUpperCase(),
        lat: 20,
        lng: 80,
      },
      ...p,
    ]);
    setName("");
    setCode("");
  };

  const shown = countries.filter(
    (c) => filterCont === "All" || c.continent === filterCont
  );

  return (
    <AdminShell>
      <div className="max-w-[1200px] mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-black text-[#2B3674] flex items-center gap-2">
            <Globe2 className="w-6 h-6 text-[#0284C7]" /> 3D Globe & Country Desks
          </h1>
          <p className="text-xs text-[#64748B]">
            Manage countries, continents, and coordinates displayed on the interactive colored 3D Earth Globe.
          </p>
        </div>

        <form onSubmit={addCountry} className="bg-white border border-[#E8EEF8] rounded-2xl p-5 grid grid-cols-1 sm:grid-cols-4 gap-3 items-end">
          <div>
            <label className="block text-[11px] font-bold text-[#2B3674] mb-1">Country Name</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Malaysia"
              className="w-full px-3 py-2 border border-[#E8EEF8] rounded-xl text-xs"
            />
          </div>
          <div>
            <label className="block text-[11px] font-bold text-[#2B3674] mb-1">Continent</label>
            <select
              value={continent}
              onChange={(e) => setContinent(e.target.value as Continent)}
              className="w-full px-3 py-2 border border-[#E8EEF8] rounded-xl text-xs font-bold"
            >
              {CONTINENTS.map((c) => (
                <option key={c.name} value={c.name}>{c.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-[11px] font-bold text-[#2B3674] mb-1">ISO Code</label>
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="MY"
              className="w-full px-3 py-2 border border-[#E8EEF8] rounded-xl text-xs"
            />
          </div>
          <button type="submit" className="py-2 bg-[#0B7A43] text-white rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1 cursor-pointer">
            <Plus className="w-4 h-4" /> Add Country Desk
          </button>
        </form>

        <div className="flex flex-wrap gap-2">
          {["All", ...CONTINENTS.map((c) => c.name)].map((cont) => (
            <button
              key={cont}
              type="button"
              onClick={() => setFilterCont(cont)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                filterCont === cont ? "bg-[#2B3674] text-white" : "bg-white border border-[#E8EEF8] text-[#64748B]"
              }`}
            >
              {cont}
            </button>
          ))}
        </div>

        <div className="bg-white border border-[#E8EEF8] rounded-2xl overflow-hidden">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F8FAFC] border-b border-[#E8EEF8] text-[#A3AED0] uppercase text-[10px]">
              <tr>
                <th className="p-4">Country</th>
                <th className="p-4">Continent</th>
                <th className="p-4">ISO / Code</th>
                <th className="p-4">Globe Coordinates</th>
                <th className="p-4 text-right">Remove</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F4F7FC]">
              {shown.map((c) => (
                <tr key={c.slug} className="hover:bg-[#F8FAFC]">
                  <td className="p-4 font-bold text-[#2B3674]">{c.name}</td>
                  <td className="p-4 font-semibold">{c.continent}</td>
                  <td className="p-4 text-[#64748B]">{c.code} ({c.isoNumeric})</td>
                  <td className="p-4 text-[#64748B]">{c.lat.toFixed(2)}, {c.lng.toFixed(2)}</td>
                  <td className="p-4 text-right">
                    <button
                      type="button"
                      onClick={() => setCountries((p) => p.filter((x) => x.slug !== c.slug))}
                      className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg cursor-pointer"
                    >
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
