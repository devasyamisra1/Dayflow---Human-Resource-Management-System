// ============================================================
// TEMPORARY MOCK — REPLACE WITH ODOO API
// js/mock/payroll.mock.js
// ============================================================

export const MOCK_PAYSLIPS = [
  {
    id: 1,
    period: "June 2025",
    month: 6,
    year: 2025,
    basic_salary: 5000.00,
    deductions: 250.00,
    net_salary: 4750.00,
    status: "paid",
    issued_date: "2025-06-30",
  },
  {
    id: 2,
    period: "May 2025",
    month: 5,
    year: 2025,
    basic_salary: 5000.00,
    deductions: 300.00,
    net_salary: 4700.00,
    status: "paid",
    issued_date: "2025-05-31",
  },
  {
    id: 3,
    period: "July 2025",
    month: 7,
    year: 2025,
    basic_salary: 5000.00,
    deductions: 0,
    net_salary: 0,
    status: "pending",
    issued_date: null,
  },
];