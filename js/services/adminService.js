// ============================================================
// js/services/adminService.js
// TEMPORARY MOCK — REPLACE WITH ODOO API
// ============================================================

import {
  MOCK_ADMIN_STATS,
  MOCK_DEPARTMENT_BREAKDOWN,
  MOCK_WEEKLY_ATTENDANCE,
} from "../mock/admin.mock.js";

function delay(ms = 400) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function getAdminDashboardStats() {
  await delay();
  // TEMPORARY MOCK — REPLACE WITH ODOO API
  return {
    stats: MOCK_ADMIN_STATS,
    departments: MOCK_DEPARTMENT_BREAKDOWN,
  };
}

export async function getWeeklyAttendance() {
  await delay();
  // TEMPORARY MOCK — REPLACE WITH ODOO API
  return MOCK_WEEKLY_ATTENDANCE;
}