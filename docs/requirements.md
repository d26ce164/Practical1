# StudentHub Portal — Functional Requirements

## Actors
- Student
- Faculty
- Admin
- Guest (unauthenticated visitor)

## Functional Requirements

| ID | Requirement | Actor |
|----|-------------|-------|
| FR1 | Guest can view the Home page and Contact page without logging in | Guest |
| FR2 | Guest can register for a new account | Guest |
| FR3 | User can log in and is routed to a dashboard matching their role | Student/Faculty/Admin |
| FR4 | Student can view their attendance % per course | Student |
| FR5 | Faculty can mark attendance for a course session | Faculty |
| FR6 | Faculty can post an assignment with a due date | Faculty |
| FR7 | Student can view assignments and their submission status | Student |
| FR8 | Student can view published results/grades | Student |
| FR9 | All logged-in users can view the timetable relevant to them | Student/Faculty |
| FR10 | Faculty/Admin can publish a notice; all users can view notices | Faculty/Admin/Student |
| FR11 | User can view and edit their own profile | Student/Faculty/Admin |
| FR12 | Admin can view/manage the list of registered users | Admin |
| FR13 | User can log out from any page | Student/Faculty/Admin |
| FR14 | Broken/unknown URLs show a custom 404 page with a link back home | Guest/any |

## Non-Functional Requirements
- Pages must be usable on both desktop and mobile viewport widths.
- Navigation (navbar) must be identical in structure across all pages.
- No page should be an orphan — every page must be reachable from at least
  one link elsewhere in the site.

## Out of Scope (this stage)
- Real authentication/session management (mocked via `localStorage` for now)
- Database persistence (no backend yet)
- Payment/fees module
