"use client";

export default function Topbar() {
  return (
    <header className="h-16 bg-white border-b flex items-center justify-between px-6">
      <button className="text-sm text-gray-500 hover:text-gray-700">
        ☰ Hide Menu
      </button>

      <div className="flex items-center gap-3">
        <span className="text-sm font-medium text-gray-700">
          Admin
        </span>
        <div className="h-9 w-9 rounded-full bg-gray-300" />
      </div>
    </header>
  );
}
