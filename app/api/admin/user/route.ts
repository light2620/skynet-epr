import { NextResponse } from "next/server";
import { pool } from "@/db";

export async function GET(req: Request) {
  // 🔐 Admin-only access
  const role = req.headers.get("x-user-role");
  if (role !== "admin") {
    return NextResponse.json(
      { error: "Forbidden" },
      { status: 403 }
    );
  }

  const { searchParams } = new URL(req.url);
  const roleFilter = searchParams.get("role");
  const search = searchParams.get("search");

  let where: string[] = [];
  let values: any[] = [];

  if (roleFilter && roleFilter !== "all") {
    values.push(roleFilter);
    where.push(`role = $${values.length}`);
  }

  if (search) {
    values.push(`%${search}%`);
    where.push(
      `(name ILIKE $${values.length} OR email ILIKE $${values.length})`
    );
  }

  const whereClause =
    where.length > 0 ? `WHERE ${where.join(" AND ")}` : "";

  const result = await pool.query(
    `
    SELECT id, name, email, role, created_at
    FROM users
    ${whereClause}
    ORDER BY created_at DESC
    `,
    values
  );

  return NextResponse.json(result.rows);
}
