export type Person = {
  id: string;
  name: string;
  email: string;
  role: "student" | "instructor";
  course_name?: string;
  enrollment_status?: string;
  total_eprs_written?: number;
};

export type Epr = {
  id: string;
  period_start: string;
  period_end: string;
  overall_rating: number;
  status: string;
};

export type EprDetail = {
  id: string;
  period_start: string;
  period_end: string;
  overall_rating: number;
  technical_skills_rating: number;
  non_technical_skills_rating: number;
  remarks: string;
  status: string;
  evaluator_name: string;
  person_name: string;
};

