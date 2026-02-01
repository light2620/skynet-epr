"use client";
import { EprDetail } from "@/types";
import { mockSession } from "@/lib/session";

export default function EprInspector({
  epr,
  onEdit,
}: {
  epr: EprDetail | null;
  onEdit: () => void;
}) {
  return (
    <aside className="w-1/4 bg-[#0b0f1a] border-l border-white/10 px-4 py-6 text-white">
      <h2 className="text-xs tracking-widest text-gray-400 uppercase mb-6">
        Record Inspector
      </h2>

      {!epr ? (
        <p className="text-sm text-gray-500">
          Select a record to inspect
        </p>
      ) : (
        <>
          <div className="space-y-4 text-sm">
            <Field label="Period">
              {new Date(epr.period_start).toLocaleDateString()} –{" "}
              {new Date(epr.period_end).toLocaleDateString()}
            </Field>

            <Metric label="Overall" value={epr.overall_rating} />
            <Metric label="Technical" value={epr.technical_skills_rating} />
            <Metric label="Non-Technical (CRM)" value={epr.non_technical_skills_rating} />

            <Field label="Remarks">
              {epr.remarks || "—"}
            </Field>
          </div>

          {/* ✅ EDIT BUTTON */}
          {mockSession.role === "instructor" && <button
            onClick={onEdit}
            className="mt-8 w-full rounded-lg bg-white/10 px-4 py-2
              text-sm text-white hover:bg-white/20"
          >
            Edit Record
          </button>
}
        </>
      )}
    </aside>
  );
}

function Field({ label, children }: any) {
  return (
    <div>
      <div className="text-xs text-gray-400">{label}</div>
      <div className="text-gray-200">{children}</div>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex justify-between">
      <span className="text-gray-400">{label}</span>
      <span className="font-medium text-cyan-400">{value}/5</span>
    </div>
  );
}
