import {
  getPendingLeaveRequests,
  approveLeave,
  rejectLeave,
} from "../services/leaveService.js";

function formatDate(value) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(value));
}

function renderRows(requests) {
  if (!requests.length) {
    return `<tr><td colspan="7" class="table-empty">No pending leave requests.</td></tr>`;
  }

  return requests.map((request) => `
    <tr data-request-id="${request.id}">
      <td><strong>${request.employee_name}</strong><br><span class="form-help">${request.department}</span></td>
      <td>${request.type}</td>
      <td>${formatDate(request.start_date)} – ${formatDate(request.end_date)}</td>
      <td>${request.days}</td>
      <td>${request.reason || "—"}</td>
      <td><span class="badge badge--warning">Pending</span></td>
      <td>
        <div style="display:flex;gap:7px;">
          <button class="btn btn--success btn--small" data-action="approve">Approve</button>
          <button class="btn btn--danger btn--small" data-action="reject">Reject</button>
        </div>
      </td>
    </tr>
  `).join("");
}

export function HRLeaveApprovalPage() {
  const container = document.createElement("div");
  container.innerHTML = `
    <div class="page-header">
      <h1 class="page-title">Leave Approval</h1>
      <p class="page-subtitle">Review pending employee leave requests.</p>
    </div>
    <div class="card">
      <div class="card__body loading"><div class="spinner"></div><p>Loading requests...</p></div>
    </div>
  `;

  (async () => {
    try {
      const requests = await getPendingLeaveRequests();
      container.innerHTML = `
        <div class="page-header">
          <h1 class="page-title">Leave Approval</h1>
          <p class="page-subtitle">Review pending employee leave requests.</p>
        </div>
        <div class="card">
          <div class="card__header">
            <h3>Pending Requests (${requests.length})</h3>
            <a href="#hr" class="btn btn--secondary btn--small">Back to HR Dashboard</a>
          </div>
          <div class="card__body" style="padding:0;">
            <div class="table-wrapper">
              <table class="table">
                <thead><tr><th>Employee</th><th>Type</th><th>Dates</th><th>Days</th><th>Reason</th><th>Status</th><th>Action</th></tr></thead>
                <tbody>${renderRows(requests)}</tbody>
              </table>
            </div>
          </div>
        </div>
      `;

      container.querySelectorAll("[data-action]").forEach((button) => {
        button.addEventListener("click", async () => {
          const row = button.closest("[data-request-id]");
          const id = Number(row.dataset.requestId);
          const action = button.dataset.action;
          const buttons = row.querySelectorAll("button");
          buttons.forEach((item) => { item.disabled = true; });

          try {
            if (action === "approve") {
              await approveLeave(id);
            } else {
              const reason = window.prompt("Optional rejection reason:", "");
              await rejectLeave(id, reason || "");
            }
            row.remove();
          } catch (error) {
            console.error("Leave approval error:", error);
            buttons.forEach((item) => { item.disabled = false; });
            window.alert("The action failed. Please try again.");
          }
        });
      });
    } catch (error) {
      console.error("HRLeaveApprovalPage error:", error);
      container.innerHTML = `<div class="error-message">Unable to load pending leave requests.</div>`;
    }
  })();

  return container;
}
