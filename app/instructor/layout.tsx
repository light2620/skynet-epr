"use client";

import Sidebar from "@/components/layout/Sidebar";

export default function InstructorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen w-screen bg-gray-100">
      <Sidebar role="instructor" />

      <div className="flex-1 overflow-y-auto">
        <div className="max-w-7xl mx-auto px-8 py-6">
          {children}
        </div>
      </div>
    </div>
  );
}
