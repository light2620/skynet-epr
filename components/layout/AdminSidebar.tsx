"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const menu = [
  { label: "Dashboard", href: "/admin/dashboard", icon: "🏠" },
  { label: "Users", href: "/admin/users", icon: "👥" },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="h-full bg-gradient-to-b from-indigo-900 to-indigo-950 text-white flex flex-col">
      {/* Logo */}
      <div className="px-6 py-6 text-2xl font-bold tracking-wide">
        Skynet
      </div>

      {/* Menu */}
      <nav className="flex-1 px-3 space-y-1">
        {menu.map((item) => {
          const active = pathname.startsWith(item.href);

          return (
            <Link
              key={item.label}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm
                ${
                  active
                    ? "bg-white/15"
                    : "hover:bg-white/10 text-white/80"
                }`}
            >
              <span className="text-lg">{item.icon}</span>
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

    
    </aside>
  );
}
