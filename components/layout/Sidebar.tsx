"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAVIGATION, Role } from "@/lib/navigation";

export default function Sidebar({ role }: { role: Role }) {
  const pathname = usePathname();
  const menu = NAVIGATION[role];

  return (
    <aside className="w-64 shrink-0 bg-linear-to-b from-indigo-900 to-indigo-950 text-white flex flex-col bg-amber-600">
      {/* Logo */}
      <div className="px-6 py-6 text-2xl font-bold">
        Skynet EPR
      </div>

      {/* Menu */}
      <nav className="flex-1 px-3 space-y-1">
        {menu.map((item) => {
          const active = pathname.startsWith(item.href);
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm
                ${
                  active
                    ? "bg-white/15"
                    : "hover:bg-white/10 text-white/80"
                }`}
            >
              <span className="text-lg">
                 <Icon className="w-5 h-5" />
              </span>
               
           
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 text-xs text-white/50">
        Logged in as {role}
      </div>
    </aside>
  );
}
