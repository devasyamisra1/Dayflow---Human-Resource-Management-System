# DayFlow Frontend — Hackathon Handoff

## Run locally

This version is plain HTML/CSS/JavaScript using ES modules. No npm install is required.

1. Open this folder in VS Code.
2. Start a local server from the project root. Recommended:
   - VS Code: install/use **Live Server**, then right-click `index.html` → **Open with Live Server**
   - Or run: `python -m http.server 5500`
3. Open `http://localhost:5500`.
4. Use the sidebar to test Attendance, Leave, Payroll, HR Dashboard and Leave Approval.

Do **not** open `index.html` directly with `file://...`; ES module imports are blocked by many browsers in that mode.

## Current architecture

- `js/mock/` — temporary frontend data
- `js/services/` — service/API boundary; this is what the backend integration should replace
- `js/pages/` — UI pages
- `css/` — page and shared styles
- `js/app.js` — small hash-based SPA router
- `index.html` — frontend entry point

## Backend integration

The mock services intentionally stay separate from pages. When the Odoo backend is ready, update the functions in `js/services/` rather than rewriting the page components.

## Important fix

`js/mock/admin.mock.js` was previously containing payroll data even though `adminService.js` imports admin statistics from it. It has been corrected with:
- admin KPI stats
- department attendance data
- weekly attendance data

## Charts

`HRDashboard.js` now contains a dependency-free weekly attendance bar chart and department attendance progress bars, so the dashboard works without Chart.js/npm.

## V2 additions

- Employee Dashboard
- My Profile
- HR Employee Directory with search and department filtering
- Shared dashboard/profile/directory styling
- Dashboard and Profile navigation
- Service boundaries for profile and employee data
