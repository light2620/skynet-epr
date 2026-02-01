import React from "react";
import {
  FiHome,
  FiUsers,
  FiBookOpen,
  FiBarChart2,
  FiFileText,
} from "react-icons/fi";

export type Role = "admin" | "instructor" | "student";

export type NavItem = {
  label: string;
  href: string;
icon: React.ComponentType<{ className?: string }>;
};

export const NAVIGATION: Record<Role, NavItem[]> = {
  admin: [
    {
      label: "Dashboard",
      href: "/admin/dashboard",
      icon: FiHome,
    },
    {
      label: "Users",
      href: "/admin/users",
      icon: FiUsers,
    },
  ],

  instructor: [
    {
      label: "Dashboard",
      href: "/instructor/dashboard",
      icon: FiHome,
    },
    {
      label: "Students",
      href: "/instructor/students",
      icon: FiBookOpen,
    },
  ],

  student: [
    {
      label: "Snapshot",
      href: "/student/snapshot",
      icon: FiBarChart2,
    },
    {
      label: "EPRs",
      href: "/student/eprs",
      icon: FiFileText,
    },
  ],
};
