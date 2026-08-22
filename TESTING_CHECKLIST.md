# Final smoke-test checklist

Validated before packaging:
- JavaScript syntax check for every JS file.
- Module import check for all pages and services.
- Attendance service: employee load, check-in, check-out, HR all-records load.
- Leave service: load, leave types, employee submission, HR approval, HR rejection.
- Payroll service: employee/admin load and salary update calculation.
- Role routing: employee defaults to Employee Dashboard; HR defaults to HR Dashboard.
- Role navigation: employee and HR sections are hidden appropriately.

Demo accounts:
- Employee: devb@dayflow.demo / Demo@123
- HR: hr@dayflow.demo / Demo@123

If an older browser session has stale mock data, clear browser site data/localStorage once and reload.
