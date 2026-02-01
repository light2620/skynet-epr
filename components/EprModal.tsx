"use client";
import { useEffect, useState } from "react";

/* ---------- Types ---------- */
type FormState = {
  periodStart: string;
  periodEnd: string;
  overallRating: number;
  technicalRating: number;
  nonTechnicalRating: number;
  remarks: string;
};

/* ---------- Constants ---------- */
const EMPTY_FORM: FormState = {
  periodStart: "",
  periodEnd: "",
  overallRating: 3,
  technicalRating: 3,
  nonTechnicalRating: 3,
  remarks: "",
};

/* ---------- Component ---------- */
export default function EprModal({
  open,
  onClose,
  onSave,
  initialData,
}: {
  open: boolean;
  onClose: () => void;
  onSave: (data: FormState) => void;
  initialData?: any;
}) {
  const [form, setForm] = useState<FormState>(EMPTY_FORM);

  /* 🔁 Reset form on open / edit */
  useEffect(() => {
    if (!open) return;
    console.log("initialData", initialData);

    if (initialData) {
      setForm({
        periodStart: initialData.period_start,
        periodEnd: initialData.period_end,
        overallRating: initialData.overall_rating,
        technicalRating: initialData.technical_skills_rating,
        nonTechnicalRating: initialData.non_technical_skills_rating,
        remarks: initialData.remarks || "",
      });
    } else {
      setForm(EMPTY_FORM);
    }
  }, [open, initialData]);

  if (!open) return null;

  /* ---------- Validation ---------- */
  const errors: string[] = [];

  if (!form.periodStart) errors.push("Start date is required");
  if (!form.periodEnd) errors.push("End date is required");

  if (
    form.periodStart &&
    form.periodEnd &&
    new Date(form.periodEnd) < new Date(form.periodStart)
  ) {
    errors.push("End date cannot be before start date");
  }

  if (!form.remarks.trim()) {
    errors.push("Evaluator remarks are required");
  }

  if (
    form.overallRating < 1 ||
    form.technicalRating < 1 ||
    form.nonTechnicalRating < 1
  ) {
    errors.push("All performance ratings must be selected");
  }

  const isValid = errors.length === 0;

  /* ---------- UI ---------- */
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div
        className="relative w-full max-w-2xl rounded-2xl
        border border-white/10 bg-gradient-to-br
        from-[#0b0f1a] to-[#111827]
        p-8 text-white shadow-2xl"
      >
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xs tracking-widest text-cyan-400 uppercase">
            Performance Record
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white"
          >
            ✕
          </button>
        </div>

        {/* Review Period */}
        <Section title="Review Period">
          <div className="grid grid-cols-2 gap-4">
            <GlassInput
              label="Start Date"
              type="date"
              value={form.periodStart.split("T")[0]}
              onChange={(v) =>
                setForm({ ...form, periodStart: v })
              }
            />
            <GlassInput
  label="End Date"
  type="date"
value={form.periodEnd.split("T")[0]}
  min={form.periodStart || undefined}
  onChange={(v) =>
    setForm({ ...form, periodEnd: v })
  }
/>

          </div>
        </Section>

        {/* Ratings */}
        <Section title="Performance Scores">
          <RatingRow
            label="Overall Performance"
            value={form.overallRating}
            onChange={(v) =>
              setForm({ ...form, overallRating: v })
            }
          />
          <RatingRow
            label="Technical Proficiency"
            value={form.technicalRating}
            onChange={(v) =>
              setForm({ ...form, technicalRating: v })
            }
          />
          <RatingRow
            label="Non-Technical (CRM)"
            value={form.nonTechnicalRating}
            onChange={(v) =>
              setForm({ ...form, nonTechnicalRating: v })
            }
          />
        </Section>

        {/* Remarks */}
        <Section title="Evaluator Remarks">
          <textarea
            rows={4}
            className="w-full rounded-xl border border-white/10
              bg-white/5 p-3 text-sm outline-none
              focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400"
            placeholder="Enter evaluator observations..."
            value={form.remarks}
            onChange={(e) =>
              setForm({ ...form, remarks: e.target.value })
            }
          />
        </Section>

        {/* Validation Errors */}
        {errors.length > 0 && (
          <div className="mb-4 rounded-lg border border-red-500/30 bg-red-500/10 p-3">
            <ul className="text-xs text-red-400 space-y-1">
              {errors.map((err) => (
                <li key={err}>• {err}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Actions */}
        <div className="mt-6 flex justify-end gap-4">
          <button
            onClick={onClose}
            className="rounded-lg px-4 py-2 text-sm text-gray-300 hover:text-white"
          >
            Cancel
          </button>

          <button
            onClick={() => onSave(form)}
            disabled={!isValid}
            className={`rounded-lg px-6 py-2 text-sm font-medium transition
              ${
                isValid
                  ? "bg-cyan-500 text-black hover:bg-cyan-400 shadow-lg shadow-cyan-500/30"
                  : "bg-white/10 text-gray-400 cursor-not-allowed"
              }`}
          >
            Commit Record
          </button>
        </div>
      </div>
    </div>
  );
}

/* ---------- UI Helpers ---------- */

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mb-6">
      <div className="mb-3 text-xs tracking-widest text-gray-400 uppercase">
        {title}
      </div>
      <div className="rounded-xl border border-white/10 bg-white/5 p-4">
        {children}
      </div>
    </div>
  );
}

function GlassInput({
  label,
  type,
  value,
  min,
  onChange,
}: {
  label: string;
  type: string;
  value: string;
  min?: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <div className="mb-1 text-xs text-gray-400">{label}</div>
      <input
  type={type}
  value={value}
  min={min}
  onChange={(e) => onChange(e.target.value)}
  className="w-full rounded-lg border border-white/10
    bg-white/5 p-2 text-sm outline-none
    focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400"
/>

    </div>
  );
}

function RatingRow({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
}) {
  return (
    <div className="mb-4 flex items-center justify-between">
      <div className="text-sm text-gray-300">{label}</div>
      <div className="flex gap-2">
        {[1, 2, 3, 4, 5].map((i) => (
          <button
            key={i}
            onClick={() => onChange(i)}
            className={`h-8 w-8 rounded-lg text-sm font-medium transition
              ${
                i <= value
                  ? "bg-cyan-500 text-black shadow shadow-cyan-500/40"
                  : "bg-white/10 text-gray-400 hover:bg-white/20"
              }`}
          >
            {i}
          </button>
        ))}
      </div>
    </div>
  );
}
