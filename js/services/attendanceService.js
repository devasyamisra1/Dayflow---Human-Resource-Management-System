import { MOCK_ATTENDANCE_RECORDS, MOCK_ATTENDANCE_SUMMARY, MOCK_CHECKIN_STATUS } from '../mock/attendance.mock.js';
import { getAllLeaveRequests } from './leaveService.js';

const KEY = 'dayflow_attendance_state_v4';
const delay = (ms = 120) => new Promise((resolve) => setTimeout(resolve, ms));
const clone = (value) => JSON.parse(JSON.stringify(value));

function freshState() {
  return { records: clone(MOCK_ATTENDANCE_RECORDS), summary: clone(MOCK_ATTENDANCE_SUMMARY), checkin: { ...MOCK_CHECKIN_STATUS } };
}
function loadState() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const state = JSON.parse(raw);
      if (state && Array.isArray(state.records) && state.summary && state.checkin) return state;
    }
  } catch (error) { console.warn('Resetting invalid attendance storage', error); }
  const state = freshState(); saveState(state); return state;
}
function saveState(state) { localStorage.setItem(KEY, JSON.stringify(state)); }
function currentTime() { return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false }); }

export async function getMyAttendance() { await delay(); const s = loadState(); return { records: clone(s.records), summary: clone(s.summary) }; }
export async function getCheckInStatus() { await delay(60); return { ...loadState().checkin }; }
export async function checkIn() { await delay(); const s = loadState(); if (!s.checkin.is_checked_in) { s.checkin = { is_checked_in: true, last_check_in: currentTime() }; saveState(s); } return { success: true }; }
export async function checkOut() {
  await delay(); const s = loadState();
  if (!s.checkin.is_checked_in) return { success: false, message: 'Not checked in.' };
  const today = new Date().toISOString().slice(0, 10);
  const index = s.records.findIndex((r) => r.date === today);
  const record = { id: index >= 0 ? s.records[index].id : Date.now(), date: today, check_in: s.checkin.last_check_in, check_out: currentTime(), worked_hours: 8, status: 'present' };
  if (index >= 0) s.records[index] = record; else s.records.unshift(record);
  s.summary.present_days = Number(s.summary.present_days || 0) + (index >= 0 ? 0 : 1);
  s.summary.total_working_days = Number(s.summary.total_working_days || 0) + (index >= 0 ? 0 : 1);
  s.checkin = { is_checked_in: false, last_check_in: null }; saveState(s); return { success: true };
}

const demoRecords = [
  { employee_name: 'Alice Johnson', department: 'Engineering', employee_code: 'DF-1001', status: 'present', check_in: '09:05', check_out: '17:30', worked_hours: 8.4 },
  { employee_name: 'Bob Smith', department: 'Marketing', employee_code: 'DF-1002', status: 'absent', check_in: null, check_out: null, worked_hours: 0 },
  { employee_name: 'Priya Sharma', department: 'HR', employee_code: 'DF-1003', status: 'present', check_in: '08:55', check_out: '17:10', worked_hours: 8.25 },
  { employee_name: 'Sara Khan', department: 'Operations', employee_code: 'DF-1005', status: 'leave', leave_type: 'Paid Leave', check_in: null, check_out: null, worked_hours: 0 },
  { employee_name: 'Arjun Rao', department: 'Engineering', employee_code: 'DF-1006', status: 'half-day', check_in: '09:00', check_out: '13:00', worked_hours: 4 },
  { employee_name: 'Meera Nair', department: 'Engineering', employee_code: 'DF-1007', status: 'leave', leave_type: 'Sick Leave', check_in: null, check_out: null, worked_hours: 0 },
  { employee_name: 'Karan Patel', department: 'Operations', employee_code: 'DF-1008', status: 'present', check_in: '09:10', check_out: '17:40', worked_hours: 8.5 },
];

export async function getAllAttendance() {
  await delay(); const own = loadState().records.map((r) => ({ ...r, employee_name: 'Dev B', department: 'Engineering', employee_code: 'DF-0101' }));
  const today = new Date().toISOString().slice(0, 10);
  const leaves = await getAllLeaveRequests();
  const activeLeaveRecords = leaves.filter((r) => r.status === 'approved' && r.employee_name && r.start_date <= today && r.end_date >= today).map((r, i) => ({ id: `leave-${r.id}-${i}`, date: today, employee_name: r.employee_name, department: r.department || '—', employee_code: r.employee_code || r.employee_name, status: 'leave', leave_type: r.type || 'Leave', check_in: null, check_out: null, worked_hours: 0 }));
  return [...own, ...demoRecords.map((r, i) => ({ id: 900 + i, date: today, ...r })), ...activeLeaveRecords].sort((a,b) => String(b.date).localeCompare(String(a.date))); 
}

export async function getEmployeeAttendance(employeeCode) {
  const records = await getAllAttendance(); return records.filter((r) => r.employee_code === employeeCode);
}

export async function getAttendanceTrend(period = '7d') {
  await delay();
  const points = period === '30d'
    ? Array.from({ length: 8 }, (_, i) => ({ label: `W${i + 1}`, present: 32 + (i * 2) % 9, absent: 2 + (i * 3) % 5, half_day: 1 + (i % 3), leave: 2 + ((i + 1) % 3) }))
    : ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map((label, i) => ({ label, present: [36,39,37,40,35,18,8][i], absent: [3,2,4,1,5,4,2][i], half_day: [2,1,2,1,3,1,0][i], leave: [1,2,1,2,2,1,0][i] }));
  return points;
}
