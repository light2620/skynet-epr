"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import EprModal from "../EprModal";

type User = {
  id: string;
  name: string;
  email: string;
  role: string;
};

export default function UserDetailDrawer({
  user,
  onClose,
}: {
  user: User | null;
  onClose: () => void;
}) {
  const [snapshot, setSnapshot] = useState<any>(null);
  const [eprs, setEprs] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  /* Modal state */
  const [showEprModal, setShowEprModal] = useState(false);
  const [editingEpr, setEditingEpr] = useState<any | null>(null);

  /* Fetch snapshot + EPRs */
  async function loadData() {
    if (!user) return;
    setLoading(true);

    const [summary, list] = await Promise.all([
      apiFetch(`/api/epr/summary/${user.id}`),
      apiFetch(`/api/epr?personId=${user.id}`),
    ]);

    setSnapshot(summary);
    setEprs(list);
    setLoading(false);
  }

  useEffect(() => {
    if (user) loadData();
  }, [user]);

  if (!user) return null;

  /* Save handler (CREATE or UPDATE) */
  async function handleSaveEpr(form: any) {
    if (!user) return;
    const isEdit = Boolean(editingEpr);

    await apiFetch(
      isEdit ? `/api/epr/${editingEpr.id}` : "/api/epr",
      {
        method: isEdit ? "PATCH" : "POST",
        body: JSON.stringify({
          personId: user.id,
          roleType: user.role,
          periodStart: form.periodStart,
          periodEnd: form.periodEnd,
          overallRating: form.overallRating,
          technicalSkillsRating: form.technicalRating,
          nonTechnicalSkillsRating: form.nonTechnicalRating,
          remarks: form.remarks,
        }),
      }
    );

    setShowEprModal(false);
    setEditingEpr(null);
    await loadData(); // refresh drawer
  }

  return (
    <div className="fixed inset-0 z-50 flex">
      {/* Overlay */}
      <div
        className="flex-1 bg-black/40"
        onClick={onClose}
      />

      {/* Drawer */}
      <div className="w-[440px] bg-white h-full shadow-xl overflow-y-auto">
        {/* Header */}
        <div className="p-5 border-b flex justify-between items-center">
          <div>
            <div className="font-semibold">{user.name}</div>
            <div className="text-sm text-gray-500">{user.email}</div>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => {
                setEditingEpr(null);
                setShowEprModal(true);
              }}
              className="text-sm px-3 py-1 border rounded"
            >
              + EPR
            </button>

            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-5 space-y-6">
          {loading ? (
            <div className="text-sm text-gray-400">Loading…</div>
          ) : (
            <>
              {/* Snapshot */}
              {snapshot && (
                <div>
                  <h3 className="text-sm font-semibold mb-2">
                    Performance Snapshot
                  </h3>

                  <div className="grid grid-cols-3 gap-3">
                    <SnapshotCard
                      label="Overall"
                      value={snapshot.averageOverallRating}
                    />
                    <SnapshotCard
                      label="Technical"
                      value={snapshot.averageTechnicalRating}
                    />
                    <SnapshotCard
                      label="Non-Tech"
                      value={snapshot.averageNonTechnicalRating}
                    />
                  </div>
                </div>
              )}

              {/* EPR List */}
              <div>
                <h3 className="text-sm font-semibold mb-2">
                  Performance Records
                </h3>

                {eprs.length === 0 ? (
                  <div className="text-sm text-gray-400">
                    No EPRs found
                  </div>
                ) : (
                  <div className="space-y-2">
                    {eprs.map((epr) => (
                      <div
                        key={epr.id}
                        onClick={() => {
                          setEditingEpr(epr);
                          setShowEprModal(true);
                        }}
                        className="border rounded p-3 text-sm cursor-pointer hover:bg-gray-50"
                      >
                        <div className="flex justify-between">
                          <span>
                            {new Date(
                              epr.period_start
                            ).toLocaleDateString()} –{" "}
                            {new Date(
                              epr.period_end
                            ).toLocaleDateString()}
                          </span>
                          <span className="font-medium">
                            {epr.overall_rating}/5
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>

      {/* EPR MODAL */}
      <EprModal
        open={showEprModal}
        onClose={() => {
          setShowEprModal(false);
          setEditingEpr(null);
        }}
        initialData={editingEpr}
        onSave={handleSaveEpr}
      />
    </div>
  );
}

/* Small helper */
function SnapshotCard({
  label,
  value,
}: {
  label: string;
  value: number;
}) {
  return (
    <div className="bg-gray-50 p-3 rounded">
      <div className="text-xs text-gray-500">{label}</div>
      <div className="text-lg font-semibold">{value}</div>
    </div>
  );
}
