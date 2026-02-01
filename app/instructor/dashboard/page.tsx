"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import { mockSession } from "@/lib/session";
import StatCard from "@/components/dashboard/StatCard";
import { FiUsers, FiFileText, FiStar } from "react-icons/fi";

export default function InstructorDashboardPage() {
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    apiFetch(`/api/instructor/dashboard?evaluatorId=${mockSession.userId}`)
      .then(setStats);
  }, []);

  if (!stats) return <div>Loading dashboard…</div>;

  return (
    <>
      <h1 className="text-2xl font-semibold mb-8">
        Instructor Dashboard
      </h1>

      <div className="grid grid-cols-3 gap-6">
  <StatCard
    label="Students Reviewed"
    value={stats.students_count}
    icon={<FiUsers />}
  />

  <StatCard
    label="EPRs Written"
    value={stats.epr_count}
    icon={<FiFileText />}
  />

  <StatCard
    label="Avg Rating Given"
    value={stats.avg_rating.toFixed(2)}
    icon={<FiStar />}
  />
</div>
    </>
  );
}
