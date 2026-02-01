"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import UserDetailDrawer from "@/components/admin/UserDetailDrawer";

export default function InstructorStudentsPage() {
  const [students, setStudents] = useState<any[]>([]);
  const [selectedStudent, setSelectedStudent] = useState<any>(null);

  useEffect(() => {
    apiFetch("/api/people?role=student").then(setStudents);
  }, []);

  return (
    <>
      <h1 className="text-2xl font-semibold mb-6">
        My Students
      </h1>

      <div className="bg-white border rounded-xl overflow-hidden max-w-4xl">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-600">
            <tr>
              <th className="px-4 py-3 text-left">Name</th>
              <th className="px-4 py-3 text-left">Email</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s) => (
              <tr
                key={s.id}
                onClick={() => setSelectedStudent(s)}
                className="border-t hover:bg-gray-50 cursor-pointer"
              >
                <td className="px-4 py-3 font-medium">{s.name}</td>
                <td className="px-4 py-3">{s.email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selectedStudent && (
        <UserDetailDrawer
          user={selectedStudent}
          onClose={() => setSelectedStudent(null)}
        />
      )}
    </>
  );
}
