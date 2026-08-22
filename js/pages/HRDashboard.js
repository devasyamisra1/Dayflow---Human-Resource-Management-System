import {
  getAdminDashboardStats,
  getWeeklyAttendance,
} from "../services/adminService.js";

function buildStats(stats) {
  const cards = [
    ["Total Employees", stats.total_employees, "info"],
    ["Present Today", stats.present_today, "success"],
    ["On Leave", stats.on_leave, "warning"],
    ["Pending Requests", stats.pending_requests, "error"],
  ];
  return cards.map(([label, value]) => `
    <div class="hr-stat">
      <div class="hr-stat__label">${label}</div>
      <div class="hr-stat__value">${value}</div>
    </div>
  `).join("");
}

function buildChart(data) {
  const max = Math.max(...data.flatMap((item) => [item.present, item.absent]), 1);
  return `
    <div class="chart-wrap">
      <div class="bar-chart">
        ${data.map((item) => `
          <div class="bar-group">
            <div class="bar" style="height:${(item.present / max) * 100}%"></div>
            <div class="bar bar--absent" style="height:${(item.absent / max) * 100}%"></div>
            <span class="bar-label">${item.day}</span>
          </div>
        `).join("")}
      </div>
      <div class="chart-legend">
        <span><i class="legend-dot"></i>Present</span>
        <span><i class="legend-dot legend-dot--absent"></i>Absent</span>
      </div>
    </div>
  `;
}

function buildDepartments(departments) {
  return departments.map((department) => {
    const percent = department.employees ? (department.present / department.employees) * 100 : 0;
    return `
      <div class="department-row">
        <div class="department-row__top"><strong>${department.name}</strong><span>${department.present}/${department.employees}</span></div>
        <div class="mini-progress"><span style="width:${percent}%"></span></div>
      </div>
    `;
  }).join("");
}

export function HRDashboardPage() {
  const container = document.createElement("div");
  container.innerHTML = `<div class="loading"><div class="spinner"></div><p>Loading HR dashboard...</p></div>`;

  (async () => {
    try {
      const [{ stats, departments }, weekly] = await Promise.all([
        getAdminDashboardStats(),
        getWeeklyAttendance(),
      ]);

      container.innerHTML = `
        <div class="page-header">
          <h1 class="page-title">HR Dashboard</h1>
          <p class="page-subtitle">A quick overview of workforce attendance and HR activity.</p>
        </div>
        <div class="hr-stats">${buildStats(stats)}</div>
        <div class="hr-grid">
          <div class="card">
            <div class="card__header"><h3>Weekly Attendance</h3></div>
            ${buildChart(weekly)}
          </div>
          <div class="card">
            <div class="card__header"><h3>Department Attendance</h3></div>
            <div class="department-list">${buildDepartments(departments)}</div>
          </div>
        </div>
        <div class="card">
          <div class="card__header"><h3>HR Actions</h3></div>
          <div class="card__body hr-links">
            <a href="#hr-leaves" class="btn btn--primary">Review Leave Requests</a>
            <a href="#attendance" class="btn btn--secondary">View Employee Attendance</a>
          </div>
        </div>
      `;
    } catch (error) {
      console.error("HRDashboardPage error:", error);
      container.innerHTML = `<div class="error-message">Unable to load HR dashboard.</div>`;
    }
  })();

  return container;
}
