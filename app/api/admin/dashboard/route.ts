import { NextResponse } from "next/server";
import { pool } from "@/db";

export async function GET(req: Request) {

  const role = req.headers.get("x-user-role");
  if (role !== "admin") {
    return NextResponse.json(
      { error: "Forbidden" },
      { status: 403 }
    );
  }

  // Total users
  const totalUsersRes = await pool.query(
    `SELECT COUNT(*)::int FROM users`
  );

  // Students
  const studentsRes = await pool.query(
    `SELECT COUNT(*)::int FROM users WHERE role = 'student'`
  );

  // Instructors
  const instructorsRes = await pool.query(
    `SELECT COUNT(*)::int FROM users WHERE role = 'instructor'`
  );

  // Total EPRs
  const eprsRes = await pool.query(
    `SELECT COUNT(*)::int FROM epr_records`
  );

  return NextResponse.json({
    totalUsers: totalUsersRes.rows[0].count,
    totalStudents: studentsRes.rows[0].count,
    totalInstructors: instructorsRes.rows[0].count,
    totalEprs: eprsRes.rows[0].count,
  });
}
