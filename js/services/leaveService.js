import { MOCK_LEAVE_BALANCE, MOCK_LEAVE_REQUESTS, MOCK_LEAVE_TYPES, MOCK_PENDING_LEAVE_REQUESTS } from '../mock/leave.mock.js';

const KEY = 'dayflow_leave_state_v3';
const delay = (ms = 180) => new Promise((resolve) => setTimeout(resolve, ms));
const clone = (value) => JSON.parse(JSON.stringify(value));

function freshState() {
  return {
    balance: clone(MOCK_LEAVE_BALANCE),
    requests: [...clone(MOCK_LEAVE_REQUESTS), ...clone(MOCK_PENDING_LEAVE_REQUESTS)],
  };
}
function loadState() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.balance && Array.isArray(parsed.requests)) return parsed;
    }
  } catch (error) {
    console.warn('Resetting invalid leave storage', error);
  }
  const value = freshState();
  saveState(value);
  return value;
}
function saveState(value) { localStorage.setItem(KEY, JSON.stringify(value)); }
function normalizePayload(payload) {
  const leaveType = payload.leaveType ?? payload.leave_type ?? payload.leave_type_id;
  const type = typeof leaveType === 'number'
    ? (MOCK_LEAVE_TYPES.find((item) => item.id === leaveType)?.name || 'Leave')
    : (MOCK_LEAVE_TYPES.find((item) => item.name === leaveType)?.name || leaveType || 'Leave');
  return {
    type,
    start_date: payload.startDate ?? payload.start_date,
    end_date: payload.endDate ?? payload.end_date,
    days: Number(payload.days),
    reason: String(payload.reason || '').trim(),
  };
}
export async function getMyLeave() {
  await delay();
  const state = loadState();
  return { balance: clone(state.balance), requests: clone(state.requests.filter((r) => !r.employee_name || r.employee_name === 'Dev B')) };
}
export async function getLeaveTypes() { await delay(80); return clone(MOCK_LEAVE_TYPES); }
export async function submitLeaveRequest(payload) {
  await delay(220);
  const request = normalizePayload(payload || {});
  if (!request.start_date || !request.end_date || !Number.isFinite(request.days) || request.days <= 0) {
    throw new Error('Please choose a valid leave type and date range.');
  }
  const state = loadState();
  const id = Date.now();
  state.requests.unshift({ id, employee_name: 'Dev B', department: 'Engineering', ...request, status: 'pending', admin_comment: '' });
  saveState(state);
  return { success: true, id, status: 'pending' };
}
export async function getPendingLeaveRequests() {
  await delay();
  return clone(loadState().requests.filter((request) => request.status === 'pending'));
}
export async function getAllLeaveRequests() {
  await delay(100);
  return clone(loadState().requests);
}
function updateRequest(id, status, comment) {
  const state = loadState();
  const request = state.requests.find((item) => Number(item.id) === Number(id));
  if (!request) throw new Error('Leave request not found.');
  request.status = status;
  request.admin_comment = String(comment || '');
  saveState(state);
  return clone(request);
}
export async function approveLeave(id, comment = 'Approved') { await delay(180); return { success: true, request: updateRequest(id, 'approved', comment) }; }
export async function rejectLeave(id, reason = 'Rejected') { await delay(180); return { success: true, request: updateRequest(id, 'rejected', reason) }; }
