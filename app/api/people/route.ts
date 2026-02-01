import { NextResponse } from "next/server";
import { pool } from "@/db";

export async function GET(req: Request) {
  const role = req.headers.get("x-user-role");
  const userId = req.headers.get("x-user-id");

  if (!role || !userId) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 }
    );
  }

  // STUDENT → only self
  if (role === "student") {
    const res = await pool.query(
      `SELECT id, name, email, role FROM users WHERE id = $1`,
      [userId]
    );
    return NextResponse.json(res.rows);
  }

  // INSTRUCTOR → students + instructors
  if (role === "instructor") {
    const res = await pool.query(
      `
      SELECT id, name, email, role
      FROM users
      WHERE role IN ('student')
      `
    );
    return NextResponse.json(res.rows);
  }

  // ADMIN → all users
  const res = await pool.query(
    `SELECT id, name, email, role FROM users`
  );
  return NextResponse.json(res.rows);
}
