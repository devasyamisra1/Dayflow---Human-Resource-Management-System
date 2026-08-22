import {
  getMyLeave,
} from "../services/leaveService.js";

function statusClass(status) {
  return {
    approved: "badge--success",
    rejected: "badge--error",
    pending: "badge--warning",
  }[status] || "badge--info";
}

function formatDate(value) {
  if (!value) return "—";
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(value));
}

function buildBalanceCards(balance) {
  return Object.entries(balance).map(([key, item]) => {
    const usedPercent = item.total ? Math.min(100, (item.used / item.total) * 100) : 0;
    const title = key.charAt(0).toUpperCase() + key.slice(1);
    return `
      <div class="leave-balance">
        <div class="leave-balance__top"><span>${title} Leave</span><strong>${item.remaining} left</strong></div>
        <div class="leave-balance__value">${item.remaining}</div>
        <div class="leave-balance__meta">${item.used} used of ${item.total}</div>
        <div class="progress"><span style="width:${usedPercent}%"></span></div>
      </div>
    `;
  }).join("");
}

function buildRequests(requests) {
  if (!requests.length) {
    return `<tr><td colspan="6" class="table-empty">No leave requests found.</td></tr>`;
  }
  return requests.map((request) => `
    <tr>
      <td>${request.type}</td>
      <td>${formatDate(request.start_date)}</td>
      <td>${formatDate(request.end_date)}</td>
      <td>${request.days}</td>
      <td><span class="badge ${statusClass(request.status)}">${request.status}</span></td>
      <td>${request.reason || "—"}</td>
    </tr>
  `).join("");
}

export function LeavePage() {
  const container = document.createElement("div");
  container.className = "leave-page";
  container.innerHTML = `
    <div class="page-header">
      <h1 class="page-title">My Leave</h1>
      <p class="page-subtitle">View your leave balance and submitted requests.</p>
    </div>
    <div class="loading"><div class="spinner"></div><p>Loading leave...</p></div>
  `;

  (async () => {
    try {
      const { balance, requests } = await getMyLeave();
      container.innerHTML = `
        <div class="page-header">
          <h1 class="page-title">My Leave</h1>
          <p class="page-subtitle">View your leave balance and submitted requests.</p>
        </div>
        <div class="leave-actions">
          <a href="#leave-form" class="btn btn--primary">+ New Leave Request</a>
        </div>
        <div class="leave-summary">${buildBalanceCards(balance)}</div>
        <div class="card">
          <div class="card__header"><h3>Leave Requests</h3></div>
          <div class="card__body" style="padding:0;">
            <div class="table-wrapper">
              <table class="table">
                <thead><tr><th>Type</th><th>Start</th><th>End</th><th>Days</th><th>Status</th><th>Reason</th></tr></thead>
                <tbody>${buildRequests(requests)}</tbody>
              </table>
            </div>
          </div>
        </div>
      `;
    } catch (error) {
      console.error("LeavePage error:", error);
      container.innerHTML = `<div class="error-message">Unable to load leave information.</div>`;
    }
  })();

  return container;
}
