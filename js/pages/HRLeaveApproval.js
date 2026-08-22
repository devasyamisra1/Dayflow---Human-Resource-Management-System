import { getPendingLeaveRequests, approveLeave, rejectLeave } from '../services/leaveService.js';
const formatDate = (value) => value ? new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).format(new Date(`${value}T00:00:00`)) : '—';
function rows(requests) { return requests.length ? requests.map((r) => `<tr data-request-id="${r.id}"><td><strong>${r.employee_name || 'Employee'}</strong><br><span class="form-help">${r.department || '—'}</span></td><td>${r.type || 'Leave'}</td><td>${formatDate(r.start_date)} – ${formatDate(r.end_date)}</td><td>${r.days || 0}</td><td>${r.reason || '—'}</td><td><span class="badge badge--warning">Pending</span></td><td><div style="display:flex;gap:7px"><button class="btn btn--success btn--small" data-action="approve">Approve</button><button class="btn btn--danger btn--small" data-action="reject">Reject</button></div></td></tr>`).join('') : '<tr><td colspan="7" class="table-empty">No pending leave requests.</td></tr>'; }
export function HRLeaveApprovalPage() {
  const container = document.createElement('div'); container.innerHTML = '<div class="loading"><div class="spinner"></div><p>Loading leave requests...</p></div>';
  const render = async () => {
    const requests = await getPendingLeaveRequests();
    container.innerHTML = `<div class="page-header"><h1 class="page-title">Leave Approval</h1><p class="page-subtitle">Approve or reject pending employee leave requests.</p></div><div class="card"><div class="card__header"><h3>Pending Requests (${requests.length})</h3><button id="refresh-leaves" class="btn btn--secondary btn--small">Refresh</button></div><div class="card__body" style="padding:0"><div class="table-wrapper"><table class="table"><thead><tr><th>Employee</th><th>Type</th><th>Dates</th><th>Days</th><th>Reason</th><th>Status</th><th>Action</th></tr></thead><tbody>${rows(requests)}</tbody></table></div></div></div>`;
    container.querySelector('#refresh-leaves').onclick = () => render().catch(showError);
    container.querySelectorAll('[data-action]').forEach((button) => button.onclick = async () => {
      const row = button.closest('[data-request-id]'); const id = row.dataset.requestId; const action = button.dataset.action;
      row.querySelectorAll('button').forEach((item) => { item.disabled = true; });
      try { if (action === 'approve') { const comment = window.prompt('Approval comment (optional):', 'Approved'); await approveLeave(id, comment === null ? 'Approved' : comment); } else { const reason = window.prompt('Rejection reason (optional):', ''); await rejectLeave(id, reason === null ? 'Rejected' : reason); } await render(); }
      catch (error) { console.error('Leave approval error:', error); row.querySelectorAll('button').forEach((item) => { item.disabled = false; }); window.alert(error.message || 'The action failed. Please try again.'); }
    });
  };
  const showError = (error) => { console.error('HRLeaveApprovalPage error:', error); container.innerHTML = `<div class="error-message"><strong>Unable to load leave requests.</strong><p>${error.message || 'Please refresh and try again.'}</p></div>`; };
  render().catch(showError); return container;
}
