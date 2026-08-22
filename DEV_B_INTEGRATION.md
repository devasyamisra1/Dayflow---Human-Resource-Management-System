# Developer B Integration

Copy these Developer B files into the shared frontend root:
- `js/pages/Attendance.js`
- `js/pages/Leave.js`
- `js/pages/LeaveForm.js`
- `js/pages/Payroll.js`
- `js/pages/HRDashboard.js`
- `js/pages/HRLeaveApproval.js`
- `js/pages/Reports.js`
- `js/services/attendanceService.js`
- `js/services/leaveService.js`
- `js/services/payrollService.js`
- `js/services/adminService.js`
- `js/services/reportService.js`
- `js/mock/attendance.mock.js`
- `js/mock/leave.mock.js`
- `js/mock/payroll.mock.js`
- `js/mock/admin.mock.js`
- `js/mock/reports.mock.js`
- `css/attendance.css`, `css/leave.css`, `css/payroll.css`, `css/hr-dashboard.css`

## Developer A integration (small changes only)
Add the `reports` route to `js/app.js`:
```js
reports: { title: "Reports", load: () => import("./pages/Reports.js").then((m) => m.ReportsPage()) },
```

Add `#reports` to the HR navigation in the shell, and ensure `css/hr-dashboard.css` is loaded. No Developer A page/component needs to be copied or overwritten.
