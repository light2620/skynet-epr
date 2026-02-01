"use client";

type Snapshot = {
  averageOverallRating: number;
  averageTechnicalRating: number;
  averageNonTechnicalRating: number;
  eprCount: number;
  lastThreePeriods: {
    periodStart: string;
    periodEnd: string;
    overallRating: number;
  }[];
};

export default function PerformanceSnapshot({
  data,
}: {
  data: Snapshot;
}) {
  return (
    <div className="mb-6 rounded-xl border border-white/10 bg-white/5 p-4 text-white">
      <div className="mb-3 text-xs tracking-widest text-gray-400 uppercase">
        Performance Snapshot
      </div>

      {/* Overall Average */}
      <div className="mb-4">
        <div className="text-3xl font-semibold text-cyan-400">
          {data.averageOverallRating.toFixed(1)}
          <span className="text-sm text-gray-400"> / 5</span>
        </div>
        <div className="text-xs text-gray-400">
          Average Overall ({data.eprCount} reviews)
        </div>
      </div>

      {/* Skill Averages */}
      <div className="mb-4 flex gap-2">
        <Badge
          label="Technical"
          value={data.averageTechnicalRating}
        />
        <Badge
          label="Non-Technical"
          value={data.averageNonTechnicalRating}
        />
      </div>

      {/* Trend */}
      <div>
        <div className="mb-2 text-xs text-gray-400 uppercase">
          Recent Reviews
        </div>

        <div className="space-y-2">
          {data.lastThreePeriods.map((p, i) => (
            <div
              key={i}
              className="flex items-center justify-between text-sm"
            >
              <span className="text-gray-300">
                {formatDate(p.periodStart)} –{" "}
                {formatDate(p.periodEnd)}
              </span>
              <span className="text-cyan-400 font-medium">
                {p.overallRating}/5
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------- Helpers ---------- */

function Badge({
  label,
  value,
}: {
  label: string;
  value: number;
}) {
  return (
    <div className="rounded-lg border border-white/10 bg-white/5 px-3 py-1 text-xs">
      <span className="text-gray-400">{label}:</span>{" "}
      <span className="text-cyan-400 font-medium">
        {value.toFixed(1)}
      </span>
    </div>
  );
}

function formatDate(value: string | Date | null | undefined) {
  if (!value) return "—";

  const date =
    value instanceof Date ? value : new Date(value);

  if (isNaN(date.getTime())) return "—";

  return date.toLocaleDateString(undefined, {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}
