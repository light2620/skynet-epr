import { NextResponse } from "next/server";
import { pool } from "@/db";

export async function GET(
  req: Request,
  context: { params: Promise<{ personId: string }> }
) {
  const { personId } = await context.params;

  /* 1️⃣ Validate person + role */
  const userRes = await pool.query(
    `SELECT role FROM users WHERE id = $1`,
    [personId]
  );

  if (userRes.rows.length === 0) {
    return NextResponse.json(
      { error: "Person not found" },
      { status: 404 }
    );
  }

  const roleType = userRes.rows[0].role;

  /* 2️⃣ Aggregated metrics */
  const aggRes = await pool.query(
    `
    SELECT
      COUNT(*)::int AS epr_count,
      COALESCE(AVG(overall_rating), 0)::float AS avg_overall,
      COALESCE(AVG(technical_skills_rating), 0)::float AS avg_technical,
      COALESCE(AVG(non_technical_skills_rating), 0)::float AS avg_non_technical
    FROM epr_records
    WHERE person_id = $1
    `,
    [personId]
  );

  const agg = aggRes.rows[0];

  /* 3️⃣ Last 3 EPR periods (actual dates) */
  const lastRes = await pool.query(
    `
    SELECT
      period_start,
      period_end,
      overall_rating
    FROM epr_records
    WHERE person_id = $1
    ORDER BY period_start DESC
    LIMIT 3
    `,
    [personId]
  );

  const lastThreePeriods = lastRes.rows.map((row) => ({
    periodStart: row.period_start,
    periodEnd: row.period_end,
    overallRating: Number(row.overall_rating),
  }));

  /* 4️⃣ Final response */
  return NextResponse.json({
    personId,
    roleType,
    averageOverallRating: Number(agg.avg_overall.toFixed(2)),
    averageTechnicalRating: Number(agg.avg_technical.toFixed(2)),
    averageNonTechnicalRating: Number(
      agg.avg_non_technical.toFixed(2)
    ),
    eprCount: agg.epr_count,
    lastThreePeriods,
  });
}
