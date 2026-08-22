// ============================================================
// js/services/payrollService.js
// TEMPORARY MOCK — REPLACE WITH ODOO API
// ============================================================

import { MOCK_PAYSLIPS } from "../mock/payroll.mock.js";

function delay(ms = 400) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function getMyPayroll() {
  await delay();
  // TEMPORARY MOCK — REPLACE WITH ODOO API
  return { payslips: MOCK_PAYSLIPS };
}