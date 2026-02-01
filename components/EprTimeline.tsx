"use client";
import { Epr } from "@/types";
import { mockSession } from "@/lib/session";

export default function EprTimeline({
  eprs,
  selectedId,
  onSelect,
  onCreate,
}: {
  eprs: Epr[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  onCreate: () => void;
}) {
  return (
    <section className="w-2/4 bg-[#0e1322] px-6 py-6 text-white overflow-y-auto">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-xs tracking-widest text-gray-400 uppercase">
          Performance Timeline
        </h2>

        {/* ✅ PRIMARY CTA */}
        {mockSession.role === "instructor" && <button
  onClick={onCreate}
  disabled={!onCreate}
  className="rounded-lg bg-cyan-500 px-4 py-2 text-sm font-medium
    text-black hover:bg-cyan-400 shadow shadow-cyan-500/30
    disabled:opacity-40 disabled:cursor-not-allowed"
>
  + New EPR
</button>}
      </div>

      {eprs.length === 0 ? (
        <p className="text-sm text-gray-500">
          No performance records found
        </p>
      ) : (
        <div className="space-y-4">
          {eprs.map((epr) => (
            <div
              key={epr.id}
              onClick={() => onSelect(epr.id)}
              className={`rounded-xl border border-white/10 p-4 cursor-pointer
                transition
                ${
                  selectedId === epr.id
                    ? "bg-cyan-500/10 border-cyan-400/40"
                    : "hover:bg-white/5"
                }`}
            >
              <div className="flex justify-between items-center">
                <div className="text-sm font-medium">
                  {new Date(epr.period_start).toLocaleDateString()} –{" "}
                  {new Date(epr.period_end).toLocaleDateString()}
                </div>
                <span className="text-xs text-gray-400">
                  Overall {epr.overall_rating}/5
                </span>
              </div>

              {/* Web3 progress bar */}
              <div className="mt-3 h-1.5 w-full rounded bg-white/10">
                <div
                  className="h-1.5 rounded bg-cyan-400"
                  style={{ width: `${epr.overall_rating * 20}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
