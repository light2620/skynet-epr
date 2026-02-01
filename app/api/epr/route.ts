import { NextResponse } from "next/server";
import { pool } from "@/db";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const personId = searchParams.get("personId");

  const role = req.headers.get("x-user-role");
  const userId = req.headers.get("x-user-id");

  if (!role || !userId || !personId) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 }
    );
  }

  // STUDENT → only own EPRs
  if (role === "student") {
    if (userId !== personId) {
      return NextResponse.json([]);
    }

    const res = await pool.query(
      `
      SELECT id, period_start, period_end, overall_rating,technical_skills_rating,non_technical_skills_rating,remarks
      FROM epr_records
      WHERE person_id = $1
      ORDER BY period_start DESC
      `,
      [userId]
    );

    return NextResponse.json(res.rows);
  }

  // INSTRUCTOR → only EPRs they wrote
  if (role === "instructor") {
    const res = await pool.query(
      `
     SELECT id, period_start, period_end, overall_rating,technical_skills_rating,non_technical_skills_rating,remarks
      FROM epr_records
      WHERE person_id = $1
        AND evaluator_id = $2
      ORDER BY period_start DESC
      `,
      [personId, userId]
    );

    return NextResponse.json(res.rows);
  }

  // ADMIN → all EPRs for person
  const res = await pool.query(
    `
    SELECT id, period_start, period_end, overall_rating,technical_skills_rating,non_technical_skills_rating,remarks
    FROM epr_records
    WHERE person_id = $1
    ORDER BY period_start DESC
    `,
    [personId]
  );

  return NextResponse.json(res.rows);
}


export async function POST(req: Request) {
  const role = req.headers.get("x-user-role");
  const evaluatorId = req.headers.get("x-user-id");

  if (!role || !evaluatorId) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 }
    );
  }

  if (role === "student") {
    return NextResponse.json(
      { error: "Students cannot create EPRs" },
      { status: 403 }
    );
  }

  const body = await req.json();
  const {
    personId,
    roleType,
    periodStart,
    periodEnd,
    overallRating,
    technicalSkillsRating,
    nonTechnicalSkillsRating,
    remarks,
  } = body;

  const res = await pool.query(
    `
    INSERT INTO epr_records (
      person_id,
      evaluator_id,
      role_type,
      period_start,
      period_end,
      overall_rating,
      technical_skills_rating,
      non_technical_skills_rating,
      remarks,
      status
    )
    VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,'submitted')
    RETURNING *
    `,
    [
      personId,
      evaluatorId,
      roleType,
      periodStart,
      periodEnd,
      overallRating,
      technicalSkillsRating,
      nonTechnicalSkillsRating,
      remarks,
    ]
  );

  return NextResponse.json(res.rows[0], { status: 201 });
}
