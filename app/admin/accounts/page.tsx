"use client";

import React, { useState } from "react";
import AdminShell from "@/components/admin/AdminShell";
import { ADMIN_ACCOUNTS } from "@/data/mockNews";
import { AdminAccount } from "@/types/news";
import { Users, Plus } from "lucide-react";

export default function AdminAccountsPage() {
  const [accounts, setAccounts] = useState<AdminAccount[]>(ADMIN_ACCOUNTS);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<AdminAccount["role"]>("REPORTER");

  return (
    <AdminShell>
      <div className="max-w-[1000px] mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-black text-[#2B3674] flex items-center gap-2">
            <Users className="w-6 h-6 text-[#2B3674]" /> Account Management
          </h1>
          <p className="text-xs text-[#64748B]">Manage newsroom staff, editors, correspondents, and role permissions.</p>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!name.trim() || !email.trim()) return;
            setAccounts((p) => [
              ...p,
              {
                id: `adm-${Date.now()}`,
                name: name.trim(),
                email: email.trim(),
                role,
                status: "ACTIVE",
                lastActive: "Just added",
              },
            ]);
            setName("");
            setEmail("");
          }}
          className="bg-white border border-[#E8EEF8] rounded-2xl p-5 grid grid-cols-1 sm:grid-cols-4 gap-3 items-end"
        >
          <div>
            <label className="block text-[11px] font-bold mb-1">Full Name</label>
            <input type="text" required value={name} onChange={(e) => setName(e.target.value)} className="w-full px-3 py-2 border border-[#E8EEF8] rounded-xl text-xs" />
          </div>
          <div>
            <label className="block text-[11px] font-bold mb-1">Email</label>
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-3 py-2 border border-[#E8EEF8] rounded-xl text-xs" />
          </div>
          <div>
            <label className="block text-[11px] font-bold mb-1">Role</label>
            <select value={role} onChange={(e) => setRole(e.target.value as AdminAccount["role"])} className="w-full px-3 py-2 border border-[#E8EEF8] rounded-xl text-xs font-bold">
              <option value="SUPER_ADMIN">SUPER_ADMIN</option>
              <option value="ADMIN">ADMIN</option>
              <option value="EDITOR">EDITOR</option>
              <option value="REPORTER">REPORTER</option>
            </select>
          </div>
          <button type="submit" className="py-2 bg-[#0B7A43] text-white rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1 cursor-pointer">
            <Plus className="w-4 h-4" /> Invite Staff
          </button>
        </form>

        <div className="bg-white border border-[#E8EEF8] rounded-2xl overflow-hidden">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F8FAFC] border-b border-[#E8EEF8] text-[#A3AED0] uppercase text-[10px]">
              <tr>
                <th className="p-4">Staff Member</th>
                <th className="p-4">Email</th>
                <th className="p-4">Role</th>
                <th className="p-4">Last Active</th>
                <th className="p-4 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F4F7FC]">
              {accounts.map((acc) => (
                <tr key={acc.id}>
                  <td className="p-4 font-bold text-[#2B3674]">{acc.name}</td>
                  <td className="p-4 text-[#64748B]">{acc.email}</td>
                  <td className="p-4 font-bold text-[#0284C7]">{acc.role}</td>
                  <td className="p-4 text-[#64748B]">{acc.lastActive}</td>
                  <td className="p-4 text-right">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#ECFDF5] text-[#0B7A43] text-[10px] font-bold">
                      {acc.status}
                    </span>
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
