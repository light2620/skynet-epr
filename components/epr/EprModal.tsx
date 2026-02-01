"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";

type Props = {
  open: boolean;
  onClose: () => void;
  personId: string;
  eprId?: string | null;
  onSaved: () => void;
};

export default function EprModal({
  open,
  onClose,
  personId,
  eprId,
  onSaved,
}: Props) {
  const isEdit = Boolean(eprId);

  const [form, setForm] = useState({
    periodStart: "",
    periodEnd: "",
    overallRating: 3,
    technicalRating: 3,
    nonTechnicalRating: 3,
    remarks: "",
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!eprId) return;

    apiFetch(`/api/epr/${eprId}`).then((data) => {
      setForm({
        periodStart: data.period_start,
        periodEnd: data.period_end,
        overallRating: data.overall_rating,
        technicalRating: data.technical_skills_rating,
        nonTechnicalRating: data.non_technical_skills_rating,
        remarks: data.remarks,
      });
    });
  }, [eprId]);

  if (!open) return null;

  async function handleSave() {
    if (!form.periodStart || !form.periodEnd || !form.remarks) return;

    if (new Date(form.periodEnd) < new Date(form.periodStart)) {
      alert("End date must be after start date");
      return;
    }

    setLoading(true);

    await apiFetch(isEdit ? `/api/epr/${eprId}` : `/api/epr`, {
      method: isEdit ? "PATCH" : "POST",
      body: JSON.stringify({
        personId,
        roleType: "student",
        periodStart: form.periodStart,
        periodEnd: form.periodEnd,
        overallRating: form.overallRating,
        technicalSkillsRating: form.technicalRating,
        nonTechnicalSkillsRating: form.nonTechnicalRating,
        remarks: form.remarks,
      }),
    });

    setLoading(false);
    onSaved();
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="absolute inset-0 bg-black/30"
        onClick={onClose}
      />

      <div className="relative bg-white w-[420px] rounded-xl p-6">
        <h2 className="text-lg font-semibold mb-4">
          {isEdit ? "Edit EPR" : "Create EPR"}
        </h2>

        <div className="space-y-3">
          <div className="flex gap-3">
            <input
              type="date"
              value={form.periodStart}
              onChange={(e) =>
                setForm({ ...form, periodStart: e.target.value })
              }
              className="border rounded px-3 py-2 w-full"
            />
            <input
              type="date"
              value={form.periodEnd}
              onChange={(e) =>
                setForm({ ...form, periodEnd: e.target.value })
              }
              className="border rounded px-3 py-2 w-full"
            />
          </div>

          <div className="grid grid-cols-3 gap-2">
            <input
              type="number"
              min={1}
              max={5}
              value={form.overallRating}
              onChange={(e) =>
                setForm({
                  ...form,
                  overallRating: Number(e.target.value),
                })
              }
              className="border rounded px-2 py-2"
              placeholder="Overall"
            />
            <input
              type="number"
              min={1}
              max={5}
              value={form.technicalRating}
              onChange={(e) =>
                setForm({
                  ...form,
                  technicalRating: Number(e.target.value),
                })
              }
              className="border rounded px-2 py-2"
              placeholder="Technical"
            />
            <input
              type="number"
              min={1}
              max={5}
              value={form.nonTechnicalRating}
              onChange={(e) =>
                setForm({
                  ...form,
                  nonTechnicalRating: Number(e.target.value),
                })
              }
              className="border rounded px-2 py-2"
              placeholder="Non-Tech"
            />
          </div>

          <textarea
            rows={4}
            value={form.remarks}
            onChange={(e) =>
              setForm({ ...form, remarks: e.target.value })
            }
            className="border rounded px-3 py-2 w-full"
            placeholder="Remarks"
          />
        </div>

        <div className="mt-5 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm border rounded"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={loading}
            className="px-4 py-2 text-sm bg-blue-600 text-white rounded"
          >
            {loading ? "Saving…" : "Save"}
          </button>
        </div>
      </div>
    </div>
  );
}
