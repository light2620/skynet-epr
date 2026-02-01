-- USERS
INSERT INTO users (name, email, role) VALUES
('Admin User', 'admin@skynet.com', 'admin'),
('Rahul Instructor', 'rahul@skynet.com', 'instructor'),
('Neha Instructor', 'neha@skynet.com', 'instructor'),
('Amit Student', 'amit@skynet.com', 'student'),
('Riya Student', 'riya@skynet.com', 'student');

-- COURSES
INSERT INTO courses (name, license_type, total_required_hours) VALUES
('CPL Integrated', 'CPL', 200),
('PPL', 'PPL', 60);

-- ENROLLMENTS
INSERT INTO enrollments (student_id, course_id, start_date, status)
SELECT u.id, c.id, '2025-01-01', 'active'
FROM users u, courses c
WHERE u.name = 'Amit Student' AND c.name = 'CPL Integrated';

INSERT INTO enrollments (student_id, course_id, start_date, status)
SELECT u.id, c.id, '2025-01-01', 'active'
FROM users u, courses c
WHERE u.name = 'Riya Student' AND c.name = 'PPL';

-- EPR RECORDS (for instructor count later)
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
SELECT
  s.id,
  i.id,
  'student',
  '2025-01-01',
  '2025-03-31',
  4,
  4,
  5,
  'Good progress',
  'submitted'
FROM users s, users i
WHERE s.name = 'Amit Student'
AND i.name = 'Rahul Instructor';
