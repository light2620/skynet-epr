CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  role TEXT CHECK (role IN ('student', 'instructor', 'admin')) NOT NULL,
  created_at TIMESTAMP DEFAULT now(),
  updated_at TIMESTAMP DEFAULT now()
);

CREATE TABLE courses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  license_type TEXT NOT NULL,
  total_required_hours NUMERIC NOT NULL
);

CREATE TABLE enrollments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id UUID REFERENCES users(id) ON DELETE CASCADE,
  course_id UUID REFERENCES courses(id) ON DELETE RESTRICT,
  start_date DATE NOT NULL,
  status TEXT CHECK (status IN ('active', 'completed', 'dropped')) NOT NULL
);

CREATE TABLE epr_records (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  person_id UUID REFERENCES users(id) ON DELETE CASCADE,
  evaluator_id UUID REFERENCES users(id) ON DELETE RESTRICT,
  role_type TEXT CHECK (role_type IN ('student', 'instructor')) NOT NULL,
  period_start DATE NOT NULL,
  period_end DATE NOT NULL,
  overall_rating INT CHECK (overall_rating BETWEEN 1 AND 5),
  technical_skills_rating INT CHECK (technical_skills_rating BETWEEN 1 AND 5),
  non_technical_skills_rating INT CHECK (non_technical_skills_rating BETWEEN 1 AND 5),
  remarks TEXT,
  status TEXT CHECK (status IN ('draft', 'submitted', 'archived')) NOT NULL,
  created_at TIMESTAMP DEFAULT now(),
  updated_at TIMESTAMP DEFAULT now(),
  CHECK (period_end >= period_start)
);

CREATE INDEX idx_epr_person ON epr_records(person_id);
CREATE INDEX idx_epr_evaluator ON epr_records(evaluator_id);
CREATE INDEX idx_epr_period ON epr_records(period_start, period_end);
