// ============================================================
// js/services/attendanceService.js
// TEMPORARY MOCK — REPLACE WITH ODOO API
// ============================================================

import {
  MOCK_ATTENDANCE_RECORDS,
  MOCK_ATTENDANCE_SUMMARY,
  MOCK_CHECKIN_STATUS,
} from "../mock/attendance.mock.js";

function delay(ms = 400) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function getMyAttendance() {
  await delay();
  // TEMPORARY MOCK — REPLACE WITH ODOO API
  return {
    records: MOCK_ATTENDANCE_RECORDS,
    summary: MOCK_ATTENDANCE_SUMMARY,
  };
}

export async function getCheckInStatus() {
  await delay(200);
  // TEMPORARY MOCK — REPLACE WITH ODOO API
  return { ...MOCK_CHECKIN_STATUS };
}

export async function checkIn() {
  await delay(600);
  // TEMPORARY MOCK — REPLACE WITH ODOO API
  return {
    success: true,
    timestamp: new Date().toISOString(),
  };
}

export async function checkOut() {
  await delay(600);
  // TEMPORARY MOCK — REPLACE WITH ODOO API
  return {
    success: true,
    timestamp: new Date().toISOString(),
  };
}