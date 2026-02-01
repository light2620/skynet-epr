"use client";

import Sidebar from "./Sidebar";

export default function DashboardShell({
  role,
  children,
}: {
  role: "admin" | "instructor" | "student";
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen w-screen bg-gray-100">
      <Sidebar role={role} />

      <div className="flex-1 overflow-y-auto">
        <div className="max-w-7xl mx-auto px-8 py-6">
          {children}
        </div>
      </div>
    </div>
  );
}
