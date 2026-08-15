# StudentHub Portal — Sitemap

```mermaid
graph TD
    A[Home - index.html] --> B[Login]
    A --> C[Register]
    A --> H[Contact]

    B -->|role: student| D[Student Dashboard]
    B -->|role: faculty| E[Faculty Dashboard]
    B -->|role: admin| F[Admin Dashboard]
    C --> B

    D --> G1[Courses]
    D --> G2[Attendance]
    D --> G3[Assignments]
    D --> G4[Results]
    D --> G5[Timetable]
    D --> G6[Notices]
    D --> G7[Profile]

    E --> G1
    E --> G2
    E --> G3
    E --> G5
    E --> G6
    E --> G7

    F --> G1
    F --> G6
    F --> G7
    F --> I[Manage Users]

    Z[404 Not Found] -.-> A
```

**Notes**
- All module pages (Courses, Attendance, Assignments, Timetable, Notices,
  Profile) sit under a single flat `pages/` folder and share one navbar, so
  every page links to every other page directly (no deep nesting).
- Results is student-only in this iteration; faculty/admin variants can be
  split out once role-based rendering exists.
- 404.html is not part of the main flow — it only appears on a broken/typo'd
  link and points back to Home.
