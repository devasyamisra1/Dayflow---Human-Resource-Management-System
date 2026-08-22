# DayFlow HRMS — Merged Hackathon Frontend

Merged frontend for the Odoo Hackathon HRMS project.

## Run
Open `login.html` with VS Code Live Server. Sign in and the application loads through `index.html`.

## Demo accounts
- Employee: `devb@dayflow.demo` / `Demo@123`
- HR/Admin: `hr@dayflow.demo` / `Demo@123`

## Included features
### Authentication & authorization
- Sign up with Employee ID, name, email, password and role
- Password security validation: 8+ characters, uppercase, lowercase, number and special character
- Simulated email verification flow for the frontend demo
- Sign in error handling
- Session persistence with localStorage
- Role-based navigation and route protection for Employee vs HR
- Logout

### Employee
- Dashboard with quick actions and alerts/status cards
- Editable contact profile; work fields remain read-only for employee
- Attendance daily and weekly views
- Check-in / check-out state
- Leave balance, history and application form
- Pending / approved / rejected leave states
- Read-only payroll and payslips

### HR/Admin
- HR dashboard and employee directory
- All-employee attendance records
- Leave approval/rejection with comments
- Employee switching/search support through employee lists and filters
- Payroll control with editable basic salary and deductions
- Reports/charts for attendance, leave and headcount

## Mock data
The project intentionally uses mock services and localStorage so the full frontend can be demonstrated before backend/Odoo API integration. Service files provide clear replacement boundaries for real APIs.


## Final frontend additions
- HR attendance trend chart with Present, Absent, Half-day and Leave series.
- HR employee switcher and filtered attendance records.
- Leave rows display the leave type.
- Employee dashboard recent activity and alerts.
- Profile picture upload/change with browser persistence for both employee and HR self-profile.
