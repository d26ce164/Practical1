<<<<<<< HEAD
# StudentHub Portal

A semester-long web project: a role-based college student portal built with
HTML, CSS, and vanilla JavaScript (front-end only for now — backend added in
later practicals).

## 1. Problem Scope

Students, faculty, and admin staff currently rely on scattered channels
(WhatsApp groups, notice boards, email) for attendance, assignments,
timetables, and announcements. **StudentHub** centralizes these into a single
portal with role-based views, so each user type sees only what's relevant to
them.

## 2. User Roles

| Role    | Can do |
|---------|--------|
| Student | View courses, attendance, results, timetable, assignments, notices; edit own profile |
| Faculty | Mark attendance, post assignments, publish notices, view timetable |
| Admin   | Manage users and courses, publish site-wide notices, view overall records |

## 3. Key Modules

1. **Authentication** — login / register (role-based)
2. **Dashboard** — role-specific landing page after login
3. **Courses** — enrolled/taught course listing
4. **Attendance** — view (student) / mark (faculty)
5. **Assignments** — post, view, track submission status
6. **Results** — semester-wise grades
7. **Timetable** — weekly class schedule
8. **Notices** — announcements, college-wide and course-specific
9. **Profile** — view/edit personal details
10. **Contact/Support** — helpdesk form

## 4. Pages (15)

| # | Page | File |
|---|------|------|
| 1 | Home | `pages/index.html` |
| 2 | Login | `pages/login.html` |
| 3 | Register | `pages/register.html` |
| 4 | Student Dashboard | `pages/dashboard-student.html` |
| 5 | Faculty Dashboard | `pages/dashboard-faculty.html` |
| 6 | Admin Dashboard | `pages/dashboard-admin.html` |
| 7 | Courses | `pages/courses.html` |
| 8 | Attendance | `pages/attendance.html` |
| 9 | Assignments | `pages/assignments.html` |
| 10 | Results | `pages/results.html` |
| 11 | Timetable | `pages/timetable.html` |
| 12 | Notices | `pages/notices.html` |
| 13 | Profile | `pages/profile.html` |
| 14 | Contact / Support | `pages/contact.html` |
| 15 | 404 (Not Found) | `pages/404.html` |

## 5. Navigation Flow

```
index.html (Home)
  ├── login.html ──► role picked ──► dashboard-{student|faculty|admin}.html
  │                                        │
  │                                        ├── courses.html
  │                                        ├── attendance.html
  │                                        ├── assignments.html
  │                                        ├── results.html      (student only)
  │                                        ├── timetable.html
  │                                        ├── notices.html
  │                                        └── profile.html
  ├── register.html ──► login.html
  └── contact.html
```

A shared `<header class="navbar">` (same markup on every page, styled from
`assets/css/style.css`) gives every page access to every other page — so
navigation doesn't depend on the visitor's role staying "on track"; role
restriction is enforced later at the backend/auth layer, not by hiding pages.

`assets/js/script.js` currently mocks login by storing the chosen role in
`localStorage` and redirecting to the matching dashboard. It will be replaced
by real authentication once a backend module is added.

## 6. Project Structure

```
studenthub-portal/
├── README.md
├── docs/
│   ├── requirements.md       # functional requirements
│   ├── sitemap.md            # sitemap diagram (Mermaid)
│   └── wireframes/
│       └── low-fi-wireframes.svg
├── assets/
│   ├── css/style.css
│   ├── js/script.js
│   └── images/
└── pages/
    ├── index.html
    ├── login.html
    ├── register.html
    ├── dashboard-student.html
    ├── dashboard-faculty.html
    ├── dashboard-admin.html
    ├── courses.html
    ├── attendance.html
    ├── assignments.html
    ├── results.html
    ├── timetable.html
    ├── notices.html
    ├── profile.html
    ├── contact.html
    └── 404.html
```

## 7. Tools

VS Code · Draw.io / Figma (diagrams) · Git & GitHub (version control)

## 8. Git / GitHub Workflow

- One commit per practical, pushed to `main` right after the session.
- Commit message format: `Practical <N>: <what changed>`
  (e.g. `Practical 2: Add login and dashboard pages`).
- Every commit should leave the repo in a working state (all links resolve,
  no broken pages) — don't commit half-finished markup.
- Tag a release at the end of each major milestone (e.g. `v0.1-sitemap`,
  `v0.2-wireframes`, `v0.3-static-pages`).
- `.gitignore` excludes editor/OS junk files only — this is a static
  front-end project, so there's no `node_modules` yet.

## 9. Roadmap (future practicals)

- Intermediate extension: responsive wireframes in Figma
- Advanced extension: ER diagram + REST-style route plan for a backend
  (Node/Express or similar) to replace the mock `localStorage` login
=======
# Practical1
>>>>>>> 708c04264f0c6ddcede00fcbcbe653691f309202
