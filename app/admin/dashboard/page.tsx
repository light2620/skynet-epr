"use client";

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchAdminDashboard } from "@/store/adminSlice";
import { RootState, AppDispatch } from "@/store";
import StatCard from "@/components/dashboard/StatCard";

export default function AdminDashboardPage() {
  const dispatch = useDispatch<AppDispatch>();
  const { data, loading } = useSelector(
    (state: RootState) => state.admin
  );

  useEffect(() => {
    dispatch(fetchAdminDashboard());
  }, [dispatch]);

  if (loading || !data) {
    return <div>Loading dashboard...</div>;
  }

  return (
    <>
      <h1 className="text-2xl font-semibold mb-8">
        Admin Dashboard
      </h1>

      <div className="grid grid-cols-4 gap-6 mb-10">
        <StatCard
          label="Total Users"
          value={data.totalUsers}
          icon="👥"
        />
        <StatCard
          label="Students"
          value={data.totalStudents}
          icon="🎓"
        />
        <StatCard
          label="Instructors"
          value={data.totalInstructors}
          icon="🧑‍✈️"
        />
        <StatCard
          label="Total EPRs"
          value={data.totalEprs}
          icon="📄"
        />
      </div>
    </>
  );
}
