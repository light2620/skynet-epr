"use client";
import { EprDetail } from "@/types";

export default function EprDetailView({ epr }: { epr: EprDetail }) {
  return (
    <div className="border rounded p-4 mb-6 bg-white">
      <h3 className="text-sm font-semibold text-gray-500 mb-3">
        PERFORMANCE REVIEW
      </h3>

      <div className="text-sm mb-3">
        Period:{" "}
        {new Date(epr.period_start).toLocaleDateString()} –{" "}
        {new Date(epr.period_end).toLocaleDateString()}
      </div>

      <div className="grid grid-cols-3 gap-4 mb-4">
        <Metric label="Overall" value={epr.overall_rating} />
        <Metric label="Technical" value={epr.technical_skills_rating} />
        <Metric label="Non-Technical (CRM)" value={epr.non_technical_skills_rating} />
      </div>

      <div>
        <div className="text-xs text-gray-500 mb-1">Remarks</div>
        <div className="text-sm text-gray-700">
          {epr.remarks || "—"}
        </div>
      </div>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: number }) {
  return (
    <div className="border rounded p-3">
      <div className="text-xs text-gray-500">{label}</div>
      <div className="text-lg font-semibold">{value}/5</div>
    </div>
  );
}
