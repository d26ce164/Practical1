/* ==========================================================================
   StudentHub Portal — script.js
   Minimal shared behaviour used on EVERY page (nav toggle, active link,
   footer year). Page-specific logic (form validation, AJAX calls to PHP
   endpoints, dynamic table/list rendering) should live in its own file
   under assets/js/ (e.g. assets/js/login.js, assets/js/attendance.js)
   and be linked only on the pages that need it — see the comment at the
   bottom of each HTML file for where that <script> tag goes.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  highlightActiveNavLink();
  setFooterYear();
  wireNavToggle();
  wireRoleSelector();
});

/* ---- Highlights the current page's link in #mainNav ------------------ */
function highlightActiveNavLink() {
  const currentFile = window.location.pathname.split("/").pop();
  document.querySelectorAll("#mainNav .nav-link").forEach((link) => {
    const linkFile = link.getAttribute("href");
    if (linkFile === currentFile) {
      link.classList.add("nav-link--active");
    }
  });
}

/* ---- Footer copyright year, so it never goes stale -------------------- */
function setFooterYear() {
  const yearEl = document.getElementById("currentYear");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}

/* ---- Mobile hamburger menu: toggles .site-nav--open on #mainNav ------ */
function wireNavToggle() {
  const toggleBtn = document.getElementById("navToggle");
  const nav = document.getElementById("mainNav");
  if (!toggleBtn || !nav) return;

  toggleBtn.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("site-nav--open");
    toggleBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });
}

/* ---- Login page: role buttons set #roleInput's hidden value ----------
   PHP HOOK: once login.php exists, this hidden field's value ("student",
   "faculty", or "admin") is what gets POSTed and checked server-side. */
function wireRoleSelector() {
  const roleButtons = document.querySelectorAll(".role-btn");
  const roleInput = document.getElementById("roleInput");
  if (!roleButtons.length || !roleInput) return;

  roleButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      roleButtons.forEach((b) => b.classList.remove("role-btn--selected"));
      btn.classList.add("role-btn--selected");
      roleInput.value = btn.dataset.role;
    });
  });

  // Default to the first role button so #roleInput always has a value
  roleButtons[0].classList.add("role-btn--selected");
}

/* --------------------------------------------------------------------
   TODO (next practicals):
   - login.js:        validate #loginForm, POST to login.php via fetch,
                       show #loginError on failure
   - register.js:      validate #registerForm (password match), POST to
                       register.php
   - attendance.js:    fetch records into #attendanceTableBody, compute
                       #attendancePercentValue
   - notices.js:       fetch/render #noticeList and #noticeListPreview
                       from the same PHP endpoint
   - profile.js:        submit #profileForm to update-profile.php
   -------------------------------------------------------------------- */
