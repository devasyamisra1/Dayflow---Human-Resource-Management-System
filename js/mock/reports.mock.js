// TEMPORARY MOCK — REPLACE WITH ODOO API
export const MOCK_REPORT_OVERVIEW = {
  generated_at: "2026-08-22T09:00:00.000Z",
  attendance_rate: 86,
  leave_utilization: 31,
  payroll_processed: 38,
  headcount: 42,
};

export const MOCK_MONTHLY_TRENDS = [
  { month: "Mar", attendance: 82, leave: 8 },
  { month: "Apr", attendance: 85, leave: 11 },
  { month: "May", attendance: 88, leave: 9 },
  { month: "Jun", attendance: 86, leave: 13 },
  { month: "Jul", attendance: 90, leave: 10 },
  { month: "Aug", attendance: 86, leave: 12 },
];

export const MOCK_DEPARTMENT_REPORT = [
  { department: "Engineering", headcount: 15, attendance: 93, on_leave: 1 },
  { department: "Marketing", headcount: 9, attendance: 89, on_leave: 1 },
  { department: "Finance", headcount: 7, attendance: 86, on_leave: 1 },
  { department: "HR", headcount: 5, attendance: 100, on_leave: 0 },
  { department: "Operations", headcount: 6, attendance: 50, on_leave: 1 },
];
