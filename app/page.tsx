"use client";

import { useEffect } from "react";
import { useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import { RootState } from "@/store";
import { mockSession } from "@/lib/session";

export default function HomePage() {
  const router = useRouter();
  const role = mockSession.role;

  useEffect(() => {
    if (role === "admin") {
      router.replace("/admin/dashboard");
    } else if (role === "instructor") {
      router.replace("/instructor/dashboard");
    } else if (role === "student") {
      router.replace("/student/snapshot");
    }
  }, [role, router]);

  return (
    <div className="h-screen flex items-center justify-center text-gray-500">
      Redirecting…
    </div>
  );
}
