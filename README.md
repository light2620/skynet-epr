# ✈️ Skynet EPR — Electronic Performance Records System

Skynet EPR is a **role-based performance evaluation system** inspired by aviation training workflows.  
It allows **Admins**, **Instructors**, and **Students** to manage and view **Electronic Progress & Performance Records (EPRs)** through clean, dashboard-driven interfaces.

This project was built as part of a **Full-Stack / Backend Intern Technical Assessment**.

---

## 🚀 What This Project Demonstrates

- Strong **PostgreSQL + SQL fundamentals**
- Clean **REST API design**
- **Role-Based Access Control (RBAC)** without full authentication complexity
- Scalable **Next.js App Router** architecture
- Dashboard-style **real-world UX**
- Clear separation of concerns (API, state, UI)

---

## ✅ Features Implemented

### Level 1 — Core (Required)

- PostgreSQL schema:
  - `users`
  - `courses`
  - `enrollments`
  - `epr_records`
- REST APIs:
  - People directory
  - EPR list & detail
  - Create & update EPR
- Clean web UI using Tailwind CSS
- Admin can view all users and EPRs

---

### Level 2 — Advanced (Implemented)

#### 🔐 Role-Based UX (Option B)

- Admin / Instructor / Student dashboards
- Role-specific sidebar navigation
- Backend RBAC enforcement (403 on invalid access)
- Single reusable Sidebar driven by configuration

#### 📊 Performance Snapshot & Analytics (Option A)

- Average ratings:
  - Overall
  - Technical
  - Non-Technical
- Total EPR count
- Recent performance trend

#### 🧩 Advanced UX & Product Features

- Admin Users page with filtering & search
- User Detail Drawer:
  - Snapshot
  - EPR list
- Reusable EPR modal:
  - Create EPR
  - Edit EPR
- Polished Student & Instructor dashboards
- Read-only student experience
- Instructor-focused evaluation workflow

---

## 🧰 Tech Stack

### Frontend
- Next.js 14 (App Router)
- React + TypeScript
- Tailwind CSS
- Redux Toolkit
- React Icons

### Backend
- Next.js API Routes
- PostgreSQL
- Raw SQL (no ORM)

---

## 📂 High-Level Project Structure

```
app/
 ├── admin/
 │   ├── dashboard/
 │   ├── users/
 │   └── layout.tsx
 ├── instructor/
 │   ├── dashboard/
 │   ├── students/
 │   └── layout.tsx
 ├── student/
 │   ├── snapshot/
 │   ├── eprs/
 │   └── layout.tsx
 └── api/
     ├── epr/
     ├── admin/
     ├── instructor/
     └── people/

components/
 ├── layout/
 ├── dashboard/
 ├── admin/
 └── epr/

lib/
 ├── navigation.ts
 ├── api.ts
 └── session.client.ts
```

---

## 🗄️ Database Setup (PostgreSQL)

### 1️⃣ Create Database

```bash
createdb skynet_epr
```

### 2️⃣ Run Migrations

```bash
psql skynet_epr < migrations/001_init.sql
```

### 3️⃣ (Optional) Seed Data

```bash
psql skynet_epr < migrations/002_seed.sql
```

---

## ⚙️ Environment Variables

Create a `.env.local` file:

```env
DATABASE_URL=postgresql://<username>@localhost:5432/skynet_epr
```

---

## 🧪 Mock Session (Important)

Authentication is intentionally **mocked** to demonstrate **RBAC logic** without introducing JWT / OAuth complexity.

### 📁 `src/lib/session.client.ts`

```ts
export const mockSession = {
  role: "admin", // "admin" | "instructor" | "student"
  userId: "",    // ⬅️ PASTE USER ID HERE
};
```

---

### 🔁 Testing Different Roles

#### 👑 Admin
```ts
role: "admin"
userId: "f0b2cffc-ceef-44f2-8fdf-660fe6275adf"
```

#### 🧑‍✈️ Instructor
```ts
role: "instructor"
userId: "9f1df1dd-ee9e-43f2-8e24-4d763534bf2e"
```

#### 🎓 Student
```ts
role: "student"
userId: "68936cf9-5b23-429a-aa59-12b3c5add9f9"
```

Backend APIs validate access using request headers:
```
x-user-id
x-user-role
```

---

## ▶️ Running the Application

```bash
npm install
npm run dev
```

Application runs at:

```
http://localhost:3000
```

---

## 🔗 Key Routes

| Role | Route |
|----|------|
Admin Dashboard | `/admin/dashboard` |
Admin Users | `/admin/users` |
Instructor Dashboard | `/instructor/dashboard` |
Instructor Students | `/instructor/students` |
Student Snapshot | `/student/snapshot` |
Student EPRs | `/student/eprs` |

---

## 🔐 Access Control Summary

| Role | Capabilities |
|---|---|
Admin | Full access |
Instructor | Create & edit student EPRs |
Student | Read-only access to own data |

RBAC is enforced **server-side**:
- Students cannot access others’ data
- Students cannot create or edit EPRs
- Admin & Instructor permissions are validated on every request

---

## 🧠 Key Design Decisions

- **Raw SQL** used intentionally to demonstrate DB fundamentals
- Role-based navigation driven by configuration, not conditionals
- Single reusable Sidebar for all roles
- EPR modal implemented as a pure controlled component
- Drawer-based UX avoids unnecessary page navigation

---


