// ============================================================
// TEMPORARY MOCK — REPLACE WITH ODOO API
// js/mock/attendance.mock.js
// ============================================================

export const MOCK_ATTENDANCE_SUMMARY = {
  present_days: 18,
  absent_days: 2,
  late_days: 3,
  total_working_days: 23,
};

export const MOCK_ATTENDANCE_RECORDS = [
  {
    id: 1,
    date: "2025-07-14",
    check_in: "08:32",
    check_out: "17:45",
    worked_hours: 9.2,
    status: "present",
  },
  {
    id: 2,
    date: "2025-07-13",
    check_in: "09:15",
    check_out: "17:30",
    worked_hours: 8.3,
    status: "late",
  },
  {
    id: 3,
    date: "2025-07-12",
    check_in: null,
    check_out: null,
    worked_hours: 0,
    status: "absent",
  },
  {
    id: 4,
    date: "2025-07-11",
    check_in: "08:45",
    check_out: "17:00",
    worked_hours: 8.3,
    status: "present",
  },
  {
    id: 5,
    date: "2025-07-10",
    check_in: "08:20",
    check_out: "17:50",
    worked_hours: 9.5,
    status: "present",
  },
];

export const MOCK_CHECKIN_STATUS = {
  is_checked_in: false,
  last_check_in: null,
};