// ============================================================
// js/pages/Attendance.js
// Developer B — Attendance page
// ============================================================

import {
  getMyAttendance,
  getCheckInStatus,
  checkIn,
  checkOut,
} from "../services/attendanceService.js";

function getStatusBadgeClass(status) {
  const map = {
    present: "badge--success",
    late:    "badge--warning",
    absent:  "badge--error",
  };
  return map[status] || "badge--info";
}

function formatDate(dateString) {
  if (!dateString) return "—";
  const date = new Date(dateString);
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day:   "numeric",
    year:  "numeric",
  }).format(date);
}

function formatHours(hours) {
  if (!hours || hours === 0) return "—";
  return `${hours.toFixed(1)} hrs`;
}

function buildSummaryHTML(summary) {
  const stats = [
    {
      label: "Present Days",
      value: summary.present_days,
      icon: "✅",
      colorClass: "attendance-stat--success",
    },
    {
      label: "Absent Days",
      value: summary.absent_days,
      icon: "❌",
      colorClass: "attendance-stat--error",
    },
    {
      label: "Late Days",
      value: summary.late_days,
      icon: "⏰",
      colorClass: "attendance-stat--warning",
    },
    {
      label: "Working Days",
      value: summary.total_working_days,
      icon: "📅",
      colorClass: "attendance-stat--info",
    },
  ];

  return stats
    .map(
      (stat) => `
      <div class="attendance-stat ${stat.colorClass}">
        <div class="attendance-stat__icon">${stat.icon}</div>
        <div class="attendance-stat__value">${stat.value}</div>
        <div class="attendance-stat__label">${stat.label}</div>
      </div>
    `
    )
    .join("");
}

function buildTableRowsHTML(records) {
  if (!records || records.length === 0) {
    return `
      <tr>
        <td colspan="5" class="table-empty">No attendance records found.</td>
      </tr>
    `;
  }

  return records
    .map(
      (record) => `
      <tr>
        <td>${formatDate(record.date)}</td>
        <td>${record.check_in  || "—"}</td>
        <td>${record.check_out || "—"}</td>
        <td>${formatHours(record.worked_hours)}</td>
        <td>
          <span class="badge ${getStatusBadgeClass(record.status)}">
            ${record.status}
          </span>
        </td>
      </tr>
    `
    )
    .join("");
}

function buildTableHTML(records) {
  return `
    <div class="table-wrapper">
      <table class="table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Check In</th>
            <th>Check Out</th>
            <th>Hours</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          ${buildTableRowsHTML(records)}
        </tbody>
      </table>
    </div>
  `;
}

function setupCheckInWidget(container) {
  let isCheckedIn = false;
  let isLoading = false;

  const widget = container.querySelector("#checkin-widget");
  if (!widget) return;

  async function loadStatus() {
    try {
      const status = await getCheckInStatus();
      isCheckedIn = status.is_checked_in;
      updateUI();
    } catch (err) {
      console.error("Failed to load check-in status:", err);
    }
  }

  function updateUI() {
    const btn        = widget.querySelector("#checkin-btn");
    const statusText = widget.querySelector("#checkin-status-text");

    if (isCheckedIn) {
      btn.textContent = "Check Out";
      btn.className   = "btn btn--danger";
      statusText.textContent = "You are currently checked in.";
    } else {
      btn.textContent = "Check In";
      btn.className   = "btn btn--success";
      statusText.textContent = "You are not checked in.";
    }
  }

  async function handleClick() {
    if (isLoading) return;
    isLoading = true;

    const btn = widget.querySelector("#checkin-btn");
    btn.disabled    = true;
    btn.textContent = "Please wait...";

    try {
      if (isCheckedIn) {
        await checkOut();
        isCheckedIn = false;
      } else {
        await checkIn();
        isCheckedIn = true;
      }
      updateUI();
    } catch (err) {
      console.error("Check-in/out failed:", err);
      alert("Something went wrong. Please try again.");
    } finally {
      isLoading       = false;
      btn.disabled    = false;
      updateUI();
    }
  }

  const btn = widget.querySelector("#checkin-btn");
  btn.addEventListener("click", handleClick);

  loadStatus();
}

export function AttendancePage() {
  const container = document.createElement("div");
  container.className = "attendance-page";

  container.innerHTML = `
    <div class="page-header">
      <h1 class="page-title">My Attendance</h1>
    </div>
    <div class="loading">
      <div class="spinner"></div>
      <p>Loading attendance...</p>
    </div>
  `;

  (async () => {
    try {
      const { records, summary } = await getMyAttendance();

      container.innerHTML = `
        <div class="page-header">
          <h1 class="page-title">My Attendance</h1>
          <p class="page-subtitle">Track your daily attendance and working hours.</p>
        </div>

        <div class="attendance-summary">
          ${buildSummaryHTML(summary)}
        </div>

        <div class="card" id="checkin-widget">
          <div class="card__header">
            <h3>Today's Attendance</h3>
          </div>
          <div class="card__body checkin-body">
            <p id="checkin-status-text">Checking status...</p>
            <button id="checkin-btn" class="btn btn--primary">
              Check In
            </button>
          </div>
        </div>

        <div class="card">
          <div class="card__header">
            <h3>Attendance History</h3>
          </div>
          <div class="card__body" style="padding: 0;">
            ${buildTableHTML(records)}
          </div>
        </div>
      `;

      setupCheckInWidget(container);

    } catch (error) {
      console.error("AttendancePage error:", error);
      container.innerHTML = `
        <div class="page-header">
          <h1 class="page-title">My Attendance</h1>
        </div>
        <div class="error-message">
          Unable to load attendance. Please try again.
        </div>
      `;
    }
  })();

  return container;
}