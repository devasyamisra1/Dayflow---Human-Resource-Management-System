// ============================================================
// TEMPORARY MOCK — REPLACE WITH ODOO API
// js/mock/leave.mock.js
// ============================================================

export const MOCK_LEAVE_BALANCE = {
  annual: { total: 15, used: 5,  remaining: 10 },
  sick:   { total: 10, used: 2,  remaining: 8  },
  unpaid: { total: 0,  used: 0,  remaining: 0  },
};

export const MOCK_LEAVE_REQUESTS = [
  {
    id: 1,
    type: "Annual Leave",
    start_date: "2025-07-20",
    end_date: "2025-07-22",
    days: 3,
    status: "pending",
    reason: "Family vacation",
  },
  {
    id: 2,
    type: "Sick Leave",
    start_date: "2025-07-05",
    end_date: "2025-07-06",
    days: 2,
    status: "approved",
    reason: "Not feeling well",
  },
  {
    id: 3,
    type: "Annual Leave",
    start_date: "2025-06-10",
    end_date: "2025-06-11",
    days: 2,
    status: "rejected",
    reason: "Personal errands",
  },
];

export const MOCK_LEAVE_TYPES = [
  { id: 1, name: "Annual Leave" },
  { id: 2, name: "Sick Leave"   },
  { id: 3, name: "Unpaid Leave" },
];

export const MOCK_PENDING_LEAVE_REQUESTS = [
  {
    id: 10,
    employee_name: "Alice Johnson",
    department: "Engineering",
    type: "Annual Leave",
    start_date: "2025-07-20",
    end_date: "2025-07-22",
    days: 3,
    reason: "Family vacation",
    status: "pending",
  },
  {
    id: 11,
    employee_name: "Bob Smith",
    department: "Marketing",
    type: "Sick Leave",
    start_date: "2025-07-15",
    end_date: "2025-07-15",
    days: 1,
    reason: "Doctor appointment",
    status: "pending",
  },
];