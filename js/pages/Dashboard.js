import { getMyAttendance } from "../services/attendanceService.js";
import { getMyLeave } from "../services/leaveService.js";
import { getMyPayroll } from "../services/payrollService.js";
import { getCheckInStatus } from "../services/attendanceService.js";

function money(value) {
  return `₹${Number(value || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function greeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}

export function DashboardPage() {
  const container = document.createElement("div");
  container.className = "dashboard-page";
  container.innerHTML = `
    <div class="page-header dashboard-header">
      <div>
        <span class="eyebrow">Employee workspace</span>
        <h1 class="page-title">${greeting()}, Dev B 👋</h1>
        <p class="page-subtitle">Here’s your DayFlow overview for today.</p>
      </div>
      <a href="#leave-form" class="btn btn--primary">+ Request Leave</a>
    </div>
    <div class="loading"><div class="spinner"></div><p>Loading your workspace...</p></div>
  `;

  (async () => {
    try {
      const [{ summary }, leave, payroll, attendanceStatus] = await Promise.all([
        getMyAttendance(),
        getMyLeave(),
        getMyPayroll(),
        getCheckInStatus(),
      ]);

      const latest = payroll.payslips?.[0];
      const leaveRemaining = Object.values(leave.balance || {}).reduce(
        (sum, item) => sum + Number(item.remaining || 0), 0
      );

      container.innerHTML = `
        <div class="page-header dashboard-header">
          <div>
            <span class="eyebrow">Employee workspace</span>
            <h1 class="page-title">${greeting()}, Dev B 👋</h1>
            <p class="page-subtitle">Here’s your DayFlow overview for today.</p>
          </div>
          <a href="#leave-form" class="btn btn--primary">+ Request Leave</a>
        </div>

        <div class="dashboard-grid dashboard-grid--stats">
          <div class="dashboard-card">
            <span class="dashboard-card__icon">✓</span>
            <div><span class="dashboard-card__label">Present days</span><strong>${summary.present_days}</strong></div>
          </div>
          <div class="dashboard-card">
            <span class="dashboard-card__icon">◷</span>
            <div><span class="dashboard-card__label">Late days</span><strong>${summary.late_days}</strong></div>
          </div>
          <div class="dashboard-card">
            <span class="dashboard-card__icon">▣</span>
            <div><span class="dashboard-card__label">Leave remaining</span><strong>${leaveRemaining} days</strong></div>
          </div>
          <div class="dashboard-card">
            <span class="dashboard-card__icon">₹</span>
            <div><span class="dashboard-card__label">Latest net salary</span><strong>${money(latest?.net_salary)}</strong></div>
          </div>
        </div>

        <div class="dashboard-grid dashboard-grid--main">
          <div class="card">
            <div class="card__header">
              <div><h3>Today's attendance</h3><p class="card__muted">Your current check-in status</p></div>
              <span class="badge ${attendanceStatus.is_checked_in ? "badge--success" : "badge--info"}">
                ${attendanceStatus.is_checked_in ? "Checked in" : "Not checked in"}
              </span>
            </div>
            <div class="card__body dashboard-attendance">
              <div class="dashboard-time">${attendanceStatus.last_check_in || "—"}</div>
              <p>${attendanceStatus.is_checked_in ? "Your attendance session is active." : "Start your workday from the Attendance page."}</p>
              <a href="#attendance" class="btn btn--secondary">Open Attendance</a>
            </div>
          </div>

          <div class="card">
            <div class="card__header">
              <div><h3>Quick actions</h3><p class="card__muted">Jump to common tasks</p></div>
            </div>
            <div class="card__body quick-actions">
              <a href="#leave-form" class="quick-action"><span>＋</span><div><strong>Request leave</strong><small>Submit a new request</small></div></a>
              <a href="#leave" class="quick-action"><span>▣</span><div><strong>View leave</strong><small>Check balances and history</small></div></a>
              <a href="#payroll" class="quick-action"><span>₹</span><div><strong>View payroll</strong><small>Open your payslips</small></div></a>
              <a href="#profile" class="quick-action"><span>◎</span><div><strong>My profile</strong><small>View employee details</small></div></a>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="card__header">
            <div><h3>Leave balance</h3><p class="card__muted">Available leave across your categories</p></div>
            <a href="#leave" class="text-link">View all</a>
          </div>
          <div class="dashboard-leave-grid">
            ${Object.entries(leave.balance || {}).map(([key, item]) => `
              <div class="leave-balance-mini">
                <div><strong>${key.charAt(0).toUpperCase() + key.slice(1)}</strong><span>${item.remaining} days left</span></div>
                <div class="mini-progress"><span style="width:${item.total ? (item.remaining / item.total) * 100 : 0}%"></span></div>
              </div>
            `).join("")}
          </div>
        </div>
      `;
    } catch (error) {
      console.error("DashboardPage error:", error);
      container.innerHTML = `<div class="error-message">Unable to load your dashboard.</div>`;
    }
  })();

  return container;
}
