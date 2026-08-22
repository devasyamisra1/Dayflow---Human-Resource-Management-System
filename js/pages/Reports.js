import { getReports } from "../services/reportService.js";

const clamp = (value) => Math.max(0, Math.min(100, Number(value) || 0));

function buildTrendChart(trends) {
  const max = Math.max(...trends.map((item) => item.attendance), 1);
  return `<div class="report-chart" role="img" aria-label="Monthly attendance trend">
    ${trends.map((item) => `<div class="report-bar-group"><span class="report-bar-value">${item.attendance}%</span><div class="report-bar-track"><span class="report-bar" style="height:${(item.attendance / max) * 100}%"></span></div><span class="report-bar-label">${item.month}</span></div>`).join("")}
  </div>`;
}

function buildOverview(overview) {
  const cards = [
    ["Attendance rate", `${clamp(overview.attendance_rate)}%`, "success"],
    ["Leave utilization", `${clamp(overview.leave_utilization)}%`, "warning"],
    ["Payroll processed", `${overview.payroll_processed}/${overview.headcount}`, "info"],
    ["Total headcount", overview.headcount, "primary"],
  ];
  return cards.map(([label, value, tone]) => `<article class="report-kpi report-kpi--${tone}"><span>${label}</span><strong>${value}</strong></article>`).join("");
}

export function ReportsPage() {
  const container = document.createElement("div");
  container.className = "reports-page";
  container.innerHTML = `<div class="page-header"><h1 class="page-title">Reports</h1><p class="page-subtitle">Attendance, leave and payroll insights for the current reporting period.</p></div><div class="loading"><div class="spinner"></div><p>Loading reports...</p></div>`;

  (async () => {
    try {
      const { overview, trends, departments } = await getReports();
      container.innerHTML = `
        <div class="page-header"><h1 class="page-title">Reports</h1><p class="page-subtitle">Attendance, leave and payroll insights for the current reporting period.</p></div>
        <div class="report-kpis">${buildOverview(overview)}</div>
        <div class="reports-grid">
          <section class="card"><div class="card__header"><h3>Attendance trend</h3><span class="form-help">Last 6 months</span></div>${buildTrendChart(trends)}</section>
          <section class="card"><div class="card__header"><h3>Department snapshot</h3></div><div class="department-list">${departments.map((item) => `<div class="department-row"><div class="department-row__top"><strong>${item.department}</strong><span>${item.attendance}% attendance</span></div><div class="mini-progress"><span style="width:${clamp(item.attendance)}%"></span></div><small>${item.headcount} employees · ${item.on_leave} on leave</small></div>`).join("")}</div></section>
        </div>
        <section class="card"><div class="card__header"><h3>Department report</h3><span class="form-help">Mock data · API-ready service boundary</span></div><div class="card__body" style="padding:0"><div class="table-wrapper"><table class="table"><thead><tr><th>Department</th><th>Headcount</th><th>Attendance</th><th>On Leave</th></tr></thead><tbody>${departments.map((item) => `<tr><td><strong>${item.department}</strong></td><td>${item.headcount}</td><td>${item.attendance}%</td><td>${item.on_leave}</td></tr>`).join("")}</tbody></table></div></div></section>`;
    } catch (error) {
      console.error("ReportsPage error:", error);
      container.innerHTML = `<div class="error-message">Unable to load reports. Please try again.</div>`;
    }
  })();
  return container;
}
