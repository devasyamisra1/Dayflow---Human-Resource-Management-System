import { getMyAttendance, getCheckInStatus, checkIn, checkOut, getAllAttendance } from '../services/attendanceService.js';
import { currentUser } from '../services/authService.js';

const statusClass = (status) => ({ present: 'badge--success', late: 'badge--warning', absent: 'badge--error', leave: 'badge--info', 'half-day': 'badge--info' }[String(status).toLowerCase()] || 'badge--info');
const dateText = (value) => value ? new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).format(new Date(`${value}T00:00:00`)) : '—';
const hoursText = (value) => Number(value) > 0 ? `${Number(value).toFixed(1)} hrs` : '—';
function employeeRows(records) { return records.length ? records.map((record) => `<tr><td>${dateText(record.date)}</td><td>${record.check_in || '—'}</td><td>${record.check_out || '—'}</td><td>${hoursText(record.worked_hours)}</td><td><span class="badge ${statusClass(record.status)}">${record.status}</span></td></tr>`).join('') : '<tr><td colspan="5" class="table-empty">No attendance records found.</td></tr>'; }
function summaryCards(summary) { return [['Present Days', summary.present_days, '✓'], ['Absent Days', summary.absent_days, '✕'], ['Late Days', summary.late_days, '◷'], ['Working Days', summary.total_working_days, '◫']].map(([label, value, icon]) => `<div class="attendance-stat"><div class="attendance-stat__icon">${icon}</div><div class="attendance-stat__value">${Number(value) || 0}</div><div class="attendance-stat__label">${label}</div></div>`).join(''); }
function adminRows(records) { return records.map((record) => `<tr><td><strong>${record.employee_name || 'Employee'}</strong><br><span class="form-help">${record.department || '—'}</span></td><td>${dateText(record.date)}</td><td>${record.check_in || '—'}</td><td>${record.check_out || '—'}</td><td>${hoursText(record.worked_hours)}</td><td><span class="badge ${statusClass(record.status)}">${record.status}</span></td></tr>`).join('') || '<tr><td colspan="6" class="table-empty">No attendance records found.</td></tr>'; }

export function AttendancePage() {
  const container = document.createElement('div');
  const user = currentUser();
  const isHR = user?.role === 'hr';
  container.innerHTML = '<div class="loading"><div class="spinner"></div><p>Loading attendance...</p></div>';
  (async () => {
    try {
      if (isHR) {
        const records = await getAllAttendance(); let query = '';
        const draw = () => { const filtered = records.filter((r) => `${r.employee_name} ${r.department} ${r.status}`.toLowerCase().includes(query)); container.innerHTML = `<div class="page-header"><h1 class="page-title">Attendance Records</h1><p class="page-subtitle">Review daily attendance for all employees.</p></div><div class="card"><div class="card__header"><input id="attendance-search" class="form-input" placeholder="Search employee, department or status"></div><div class="card__body" style="padding:0"><div class="table-wrapper"><table class="table"><thead><tr><th>Employee</th><th>Date</th><th>Check In</th><th>Check Out</th><th>Hours</th><th>Status</th></tr></thead><tbody>${adminRows(filtered)}</tbody></table></div></div></div>`; const input = container.querySelector('#attendance-search'); input.value = query; input.oninput = (event) => { query = event.target.value.toLowerCase(); draw(); }; };
        draw(); return;
      }
      const { records, summary } = await getMyAttendance();
      container.innerHTML = `<div class="page-header"><h1 class="page-title">My Attendance</h1><p class="page-subtitle">Track your daily and weekly attendance and working hours.</p></div><div class="attendance-summary">${summaryCards(summary)}</div><div class="card" id="checkin-widget"><div class="card__header"><h3>Today's Attendance</h3></div><div class="card__body checkin-body"><p id="checkin-status-text">Checking status...</p><button id="checkin-btn" class="btn btn--primary">Check In</button></div></div><div class="card"><div class="card__header"><div><h3>Attendance History</h3><p class="card__muted">Daily and weekly view</p></div><div style="display:flex;gap:8px"><button class="btn btn--secondary btn--small" data-view="daily">Daily</button><button class="btn btn--secondary btn--small" data-view="weekly">Weekly</button></div></div><div class="card__body" id="attendance-history" style="padding:0"></div></div>`;
      const history = container.querySelector('#attendance-history'); const daily = container.querySelector('[data-view="daily"]'); const weekly = container.querySelector('[data-view="weekly"]');
      const renderDaily = () => { history.innerHTML = `<div class="table-wrapper"><table class="table"><thead><tr><th>Date</th><th>Check In</th><th>Check Out</th><th>Hours</th><th>Status</th></tr></thead><tbody>${employeeRows(records)}</tbody></table></div>`; daily.classList.add('btn--primary'); weekly.classList.remove('btn--primary'); };
      const renderWeekly = () => { const grouped = records.slice(0, 7); history.innerHTML = `<div class="weekly-attendance">${grouped.map((r) => `<div class="attendance-stat"><div class="attendance-stat__value">${Number(r.worked_hours || 0).toFixed(1)}</div><div class="attendance-stat__label">${dateText(r.date)}</div><span class="badge ${statusClass(r.status)}">${r.status}</span></div>`).join('')}</div>`; weekly.classList.add('btn--primary'); daily.classList.remove('btn--primary'); };
      daily.onclick = renderDaily; weekly.onclick = renderWeekly; renderDaily();
      const widget = container.querySelector('#checkin-widget'); const button = widget.querySelector('#checkin-btn'); const statusText = widget.querySelector('#checkin-status-text'); let busy = false;
      const syncStatus = async () => { const status = await getCheckInStatus(); button.textContent = status.is_checked_in ? 'Check Out' : 'Check In'; button.className = `btn ${status.is_checked_in ? 'btn--danger' : 'btn--success'}`; statusText.textContent = status.is_checked_in ? `Checked in at ${status.last_check_in}.` : 'You are not checked in.'; return status; };
      await syncStatus();
      button.onclick = async () => { if (busy) return; busy = true; button.disabled = true; try { const status = await getCheckInStatus(); if (status.is_checked_in) await checkOut(); else await checkIn(); await syncStatus(); } catch (error) { console.error('Attendance action failed', error); statusText.textContent = 'Unable to update attendance. Please try again.'; } finally { busy = false; button.disabled = false; } };
    } catch (error) { console.error('AttendancePage error:', error); container.innerHTML = `<div class="error-message"><strong>Unable to load attendance.</strong><p>${error.message || 'Please refresh and try again.'}</p></div>`; }
  })();
  return container;
}
