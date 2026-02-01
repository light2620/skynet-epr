"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import { mockSession } from "@/lib/session";
import {
  FiStar,
  FiCpu,
  FiUsers,
  FiCalendar,
} from "react-icons/fi";

export default function StudentEprsPage() {
  const [eprs, setEprs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiFetch(`/api/epr?personId=${mockSession.userId}`)
      .then(setEprs)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div>Loading EPRs…</div>;

  return (
    <>
      {/* Header */}
      <div className="mb-8 max-w-4xl">
        <h1 className="text-2xl font-semibold text-gray-900">
          My Performance Records
        </h1>
        <p className="text-sm text-gray-500">
          Instructor evaluations across training periods
        </p>
      </div>

      <div className="max-w-4xl space-y-6">
        {eprs.length === 0 ? (
          <div className="text-gray-400">
            No performance records available
          </div>
        ) : (
          eprs.map((epr) => (
            <EprCard key={epr.id} epr={epr} />
          ))
        )}
      </div>
    </>
  );
}

/* ------------------ Card ------------------ */

function EprCard({ epr }: { epr: any }) {
  return (
    <div
      className="
        relative rounded-xl bg-white p-5
        border border-gray-200
        shadow-sm hover:shadow-md transition
      "
    >
      {/* Accent strip */}
      <div className="absolute left-0 top-0 h-full w-1 rounded-l-xl bg-gradient-to-b from-cyan-500 to-blue-600" />

      {/* Header */}
      <div className="flex justify-between items-start mb-4 pl-3">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <FiCalendar />
          <span>
            {new Date(epr.period_start).toLocaleDateString()} –{" "}
            {new Date(epr.period_end).toLocaleDateString()}
          </span>
        </div>

        <OverallBadge rating={epr.overall_rating} />
      </div>

      {/* Ratings */}
      <div className="grid grid-cols-3 gap-4 mb-4 pl-3">
        <RatingPill
          icon={<FiStar />}
          label="Overall"
          value={epr.overall_rating}
          color="text-yellow-600"
        />
        <RatingPill
          icon={<FiCpu />}
          label="Technical"
          value={epr.technical_skills_rating}
          color="text-blue-600"
        />
        <RatingPill
          icon={<FiUsers />}
          label="Non-Technical"
          value={epr.non_technical_skills_rating}
          color="text-green-600"
        />
      </div>

      {/* Remarks */}
      <div className="pl-3 text-sm text-gray-700 leading-relaxed">
        <span className="font-medium text-gray-900">
          Remarks:
        </span>{" "}
        {epr.remarks}
      </div>
    </div>
  );
}

/* ------------------ Helpers ------------------ */

function RatingPill({
  icon,
  label,
  value,
  color,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
  color: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-lg bg-gray-50 px-3 py-2">
      <div className={`text-lg ${color}`}>{icon}</div>
      <div>
        <div className="text-xs text-gray-500">{label}</div>
        <div className="text-base font-semibold text-gray-900">
          {value} / 5
        </div>
      </div>
    </div>
  );
}

function OverallBadge({ rating }: { rating: number }) {
  const color =
    rating >= 4
      ? "bg-green-500"
      : rating >= 3
      ? "bg-yellow-500"
      : "bg-red-500";

  return (
    <div
      className={`px-3 py-1 rounded-full text-xs font-semibold text-white ${color}`}
    >
      Overall {rating}/5
    </div>
  );
}
