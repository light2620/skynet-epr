import { NextResponse } from "next/server";
import { pool } from "@/db";

export async function PATCH(
  req: Request,
  context:  { params : Promise<{ id: string }> }
) {
   const {id} = await context.params;
  const role = req.headers.get("x-user-role");
  const userId = req.headers.get("x-user-id");

  if (!role || !userId) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 }
    );
  }

  if (role === "student") {
    return NextResponse.json(
      { error: "Students cannot edit EPRs" },
      { status: 403 }
    );
  }

  if (role === "instructor") {
    const check = await pool.query(
      `SELECT evaluator_id FROM epr_records WHERE id = $1`,
      [id]
    );

     console.log("EPR Check:", check.rows);
    if (
      check.rows.length === 0 ||
      check.rows[0].evaluator_id !== userId
    ) {
    
      return NextResponse.json(
       
        { error: "Forbidden",
          message : "Instructors can only edit EPRs they have written"
         },
        { status: 403 }
      );
    }
  }

  const body = await req.json();
  const {
    overallRating,
    technicalSkillsRating,
    nonTechnicalSkillsRating,
    remarks,
  } = body;

  const res = await pool.query(
    `
    UPDATE epr_records
    SET
      overall_rating = $1,
      technical_skills_rating = $2,
      non_technical_skills_rating = $3,
      remarks = $4,
      updated_at = NOW()
    WHERE id = $5
    RETURNING *
    `,
    [
      overallRating,
      technicalSkillsRating,
      nonTechnicalSkillsRating,
      remarks,
      id,
    ]
  );

  return NextResponse.json(res.rows[0]);
}
