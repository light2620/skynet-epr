import { NextResponse } from "next/server";
import { pool } from "@/db";

export async function GET(req: Request) {
  const role = req.headers.get("x-user-role");
  const userId = req.headers.get("x-user-id");

  if (role !== "instructor") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const eprRes = await pool.query(
    `
    SELECT
      COUNT(*)::int AS epr_count,
      COUNT(DISTINCT person_id)::int AS students_count,
      COALESCE(AVG(overall_rating), 0)::float AS avg_rating
    FROM epr_records
    WHERE evaluator_id = $1
    `,
    [userId]
  );

  return NextResponse.json(eprRes.rows[0]);
}
