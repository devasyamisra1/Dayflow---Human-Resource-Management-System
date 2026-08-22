import {
  getLeaveTypes,
  submitLeaveRequest,
} from "../services/leaveService.js";

function calculateDays(start, end) {
  if (!start || !end) return 0;
  const startDate = new Date(`${start}T00:00:00`);
  const endDate = new Date(`${end}T00:00:00`);
  if (Number.isNaN(startDate.getTime()) || Number.isNaN(endDate.getTime()) || endDate < startDate) return 0;
  return Math.floor((endDate - startDate) / 86400000) + 1;
}

export function LeaveFormPage() {
  const container = document.createElement("div");
  container.className = "leave-form-page";
  container.innerHTML = `
    <div class="page-header">
      <h1 class="page-title">New Leave Request</h1>
      <p class="page-subtitle">Submit a leave request for HR approval.</p>
    </div>
    <div class="card">
      <div class="card__body loading"><div class="spinner"></div><p>Loading leave types...</p></div>
    </div>
  `;

  (async () => {
    try {
      const types = await getLeaveTypes();
      container.innerHTML = `
        <div class="page-header">
          <h1 class="page-title">New Leave Request</h1>
          <p class="page-subtitle">Submit a leave request for HR approval.</p>
        </div>
        <div class="card">
          <div class="card__body">
            <form id="leave-request-form">
              <div class="form-grid">
                <div class="form-field">
                  <label for="leave-type">Leave type</label>
                  <select id="leave-type" name="leaveType" required>
                    <option value="">Select leave type</option>
                    ${types.map((type) => `<option value="${type.id}">${type.name}</option>`).join("")}
                  </select>
                </div>
                <div class="form-field">
                  <label for="leave-days">Requested days</label>
                  <input id="leave-days" value="0" readonly />
                </div>
                <div class="form-field">
                  <label for="start-date">Start date</label>
                  <input id="start-date" name="startDate" type="date" required />
                </div>
                <div class="form-field">
                  <label for="end-date">End date</label>
                  <input id="end-date" name="endDate" type="date" required />
                </div>
                <div class="form-field form-field--full">
                  <label for="reason">Reason</label>
                  <textarea id="reason" name="reason" placeholder="Briefly explain the reason for your leave." required></textarea>
                  <span class="form-help">The request will remain pending until HR approves or rejects it.</span>
                </div>
              </div>
              <div id="leave-form-message"></div>
              <div class="form-actions">
                <a href="#leave" class="btn btn--secondary">Cancel</a>
                <button class="btn btn--primary" type="submit">Submit Request</button>
              </div>
            </form>
          </div>
        </div>
      `;

      const form = container.querySelector("#leave-request-form");
      const startInput = container.querySelector("#start-date");
      const endInput = container.querySelector("#end-date");
      const daysInput = container.querySelector("#leave-days");
      const message = container.querySelector("#leave-form-message");

      function updateDays() {
        daysInput.value = calculateDays(startInput.value, endInput.value);
      }

      startInput.addEventListener("change", updateDays);
      endInput.addEventListener("change", updateDays);

      form.addEventListener("submit", async (event) => {
        event.preventDefault();
        const days = calculateDays(startInput.value, endInput.value);
        if (!days) {
          message.innerHTML = `<div class="error-message" style="margin-top:16px;">Please choose a valid date range.</div>`;
          return;
        }

        const button = form.querySelector("button[type=submit]");
        button.disabled = true;
        button.textContent = "Submitting...";
        message.innerHTML = "";

        try {
          await submitLeaveRequest({
            leave_type_id: Number(form.leaveType.value),
            start_date: form.startDate.value,
            end_date: form.endDate.value,
            days,
            reason: form.reason.value.trim(),
          });
          message.innerHTML = `<div class="badge badge--success" style="margin-top:16px;">Request submitted successfully.</div>`;
          setTimeout(() => { window.location.hash = "leave"; }, 700);
        } catch (error) {
          console.error("Leave request error:", error);
          message.innerHTML = `<div class="error-message" style="margin-top:16px;">Could not submit the request. Please try again.</div>`;
          button.disabled = false;
          button.textContent = "Submit Request";
        }
      });
    } catch (error) {
      console.error("LeaveFormPage error:", error);
      container.innerHTML = `<div class="error-message">Unable to load leave types.</div>`;
    }
  })();

  return container;
}
