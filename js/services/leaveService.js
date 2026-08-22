// ============================================================
// js/services/leaveService.js
// TEMPORARY MOCK — REPLACE WITH ODOO API
// ============================================================

import {
  MOCK_LEAVE_BALANCE,
  MOCK_LEAVE_REQUESTS,
  MOCK_LEAVE_TYPES,
  MOCK_PENDING_LEAVE_REQUESTS,
} from "../mock/leave.mock.js";

function delay(ms = 400) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function getMyLeave() {
  await delay();
  // TEMPORARY MOCK — REPLACE WITH ODOO API
  return {
    balance: MOCK_LEAVE_BALANCE,
    requests: MOCK_LEAVE_REQUESTS,
  };
}

export async function getLeaveTypes() {
  await delay(200);
  // TEMPORARY MOCK — REPLACE WITH ODOO API
  return MOCK_LEAVE_TYPES;
}

export async function submitLeaveRequest(payload) {
  await delay(800);
  // TEMPORARY MOCK — REPLACE WITH ODOO API
  console.log("[leaveService] submitLeaveRequest:", payload);
  return { success: true, id: 99, status: "pending" };
}

export async function getPendingLeaveRequests() {
  await delay();
  // TEMPORARY MOCK — REPLACE WITH ODOO API
  return MOCK_PENDING_LEAVE_REQUESTS;
}

export async function approveLeave(leaveId) {
  await delay(600);
  // TEMPORARY MOCK — REPLACE WITH ODOO API
  console.log("[leaveService] approveLeave:", leaveId);
  return { success: true };
}

export async function rejectLeave(leaveId, reason) {
  await delay(600);
  // TEMPORARY MOCK — REPLACE WITH ODOO API
  console.log("[leaveService] rejectLeave:", leaveId, reason);
  return { success: true };
}