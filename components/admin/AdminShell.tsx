"use client";

import React, { useState, useEffect } from "react";
import AdminNavbar from "./AdminNavbar";
import AdminSidebar from "./AdminSidebar";

export default function AdminShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      setSidebarOpen(false);
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#F4F7FC] text-[#0A2540] flex flex-col overflow-x-hidden">
      <AdminNavbar
        isSidebarOpen={sidebarOpen}
        onToggleSidebar={() => setSidebarOpen((p) => !p)}
      />
      <div className="flex flex-1 min-w-0 relative">
        <AdminSidebar isOpen={sidebarOpen} />
        {sidebarOpen && (
          <div
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 top-[60px] z-20 bg-black/30 lg:hidden"
          />
        )}
        <main className="flex-1 p-4 sm:p-7 min-w-0">{children}</main>
      </div>
    </div>
  );
}
