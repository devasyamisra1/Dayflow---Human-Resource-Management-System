// ============================================================
// TEMPORARY MOCK — REPLACE WITH ODOO API
// js/mock/admin.mock.js
// ============================================================

export const MOCK_ADMIN_STATS = {
  total_employees: 42,
  present_today: 36,
  on_leave: 4,
  pending_requests: 2,
};

export const MOCK_DEPARTMENT_BREAKDOWN = [
  { name: "Engineering", employees: 15, present: 14 },
  { name: "Marketing", employees: 9, present: 8 },
  { name: "Finance", employees: 7, present: 6 },
  { name: "HR", employees: 5, present: 5 },
  { name: "Operations", employees: 6, present: 3 },
];

export const MOCK_WEEKLY_ATTENDANCE = [
  { day: "Mon", present: 38, absent: 4 },
  { day: "Tue", present: 40, absent: 2 },
  { day: "Wed", present: 37, absent: 5 },
  { day: "Thu", present: 39, absent: 3 },
  { day: "Fri", present: 36, absent: 6 },
];
