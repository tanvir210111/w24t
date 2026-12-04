"use client";

import React, { useState } from "react";
import AdminShell from "@/components/admin/AdminShell";
import { AD_SLOTS } from "@/data/mockNews";
import { Megaphone } from "lucide-react";

export default function AdminAdvertisementsPage() {
  const [slots, setSlots] = useState(AD_SLOTS);

  const toggleSlot = (id: string) => {
    setSlots((p) => p.map((s) => (s.id === id ? { ...s, isActive: !s.isActive } : s)));
  };

  return (
    <AdminShell>
      <div className="max-w-[1000px] mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-black text-[#2B3674] flex items-center gap-2">
            <Megaphone className="w-6 h-6 text-[#7C3AED]" /> Advertisements & Sponsors
          </h1>
          <p className="text-xs text-[#64748B]">Manage IAB ad slots and sponsored placements across the newspaper.</p>
        </div>

        <div className="bg-white border border-[#E8EEF8] rounded-2xl overflow-hidden">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F8FAFC] border-b border-[#E8EEF8] text-[#A3AED0] uppercase text-[10px]">
              <tr>
                <th className="p-4">Slot Name</th>
                <th className="p-4">Placement</th>
                <th className="p-4">Dimensions</th>
                <th className="p-4">Sponsor</th>
                <th className="p-4 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F4F7FC]">
              {slots.map((s) => (
                <tr key={s.id}>
                  <td className="p-4 font-bold text-[#2B3674]">{s.name}</td>
                  <td className="p-4 text-[#64748B]">{s.placement}</td>
                  <td className="p-4 font-mono text-[11px]">{s.dimensions}</td>
                  <td className="p-4 font-semibold">{s.sponsorName}</td>
                  <td className="p-4 text-right">
                    <button
                      type="button"
                      onClick={() => toggleSlot(s.id)}
                      className={`px-3 py-1 rounded-full text-[10px] font-bold cursor-pointer ${
                        s.isActive ? "bg-[#ECFDF5] text-[#0B7A43]" : "bg-gray-100 text-gray-500"
                      }`}
                    >
                      {s.isActive ? "ACTIVE" : "PAUSED"}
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
