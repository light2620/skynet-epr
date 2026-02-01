"use client";
import { Person } from "@/types";

export default function SidebarPeople({
  people,
  selected,
  onSelect,
}: {
  people: Person[];
  selected: Person | null;
  onSelect: (p: Person) => void;
}) {
  return (
    <aside className="w-1/4 bg-[#0b0f1a] border-r border-white/10 px-4 py-6 text-white">
      <h2 className="text-xs tracking-widest text-cyan-400 uppercase mb-6">
        People
      </h2>

      <div className="space-y-1">
        {people.map((p) => (
          <button
            key={p.id}
            onClick={() => onSelect(p)}
            className={`w-full rounded-lg px-3 py-2 text-left transition
              ${
                selected?.id === p.id
                  ? "bg-cyan-500/10 border border-cyan-400/30"
                  : "hover:bg-white/5"
              }`}
          >
            <div className="text-sm font-medium">{p.name}</div>
            <div className="text-xs text-gray-400">{p.role}</div>
          </button>
        ))}
      </div>
    </aside>
  );
}
