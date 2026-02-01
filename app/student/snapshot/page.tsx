"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import { mockSession } from "@/lib/session";
import {
  FiTrendingUp,
  FiCpu,
  FiUsers,
} from "react-icons/fi";

export default function StudentSnapshotPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiFetch(`/api/epr/summary/${mockSession.userId}`)
      .then(setData)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div>Loading snapshot…</div>;
  if (!data) return <div>No data available</div>;

  return (
    <>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-gray-900">
          Performance Snapshot
        </h1>
        <p className="text-sm text-gray-500">
          Your overall training performance summary
        </p>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-3 gap-6 mb-10 max-w-5xl">
        <MetricCard
          icon={<FiTrendingUp />}
          label="Overall Avg"
          value={data.averageOverallRating}
          gradient="from-green-400 to-emerald-500"
        />
        <MetricCard
          icon={<FiCpu />}
          label="Technical Avg"
          value={data.averageTechnicalRating}
          gradient="from-blue-400 to-cyan-500"
        />
        <MetricCard
          icon={<FiUsers />}
          label="Non-Technical Avg"
          value={data.averageNonTechnicalRating}
          gradient="from-purple-400 to-pink-500"
        />
      </div>

      {/* Trend Section */}
      <div className="max-w-3xl bg-white border rounded-2xl p-6">
        <h2 className="text-lg font-semibold mb-4">
          Recent Performance Trend
        </h2>

        <div className="space-y-3">
          {data.lastThreePeriods.map((p: any) => (
            <div
              key={p.periodLabel}
              className="flex items-center justify-between rounded-lg bg-gray-50 px-4 py-3"
            >
              <span className="text-sm text-gray-600">
                {p.periodLabel}
              </span>
              <span className="text-sm font-semibold">
                {p.overallRating}/5
              </span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

/* ---------- UI Helpers ---------- */

function MetricCard({
  icon,
  label,
  value,
  gradient,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
  gradient: string;
}) {
  return (
    <div
      className={`rounded-2xl p-5 text-white shadow
      bg-gradient-to-br ${gradient}`}
    >
      <div className="flex items-center gap-3 mb-2 text-white/90">
        <div className="text-xl">{icon}</div>
        <div className="text-sm">{label}</div>
      </div>

      <div className="text-3xl font-semibold">
        {value}
      </div>
    </div>
  );
}
