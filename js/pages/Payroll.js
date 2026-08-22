import { getMyPayroll } from "../services/payrollService.js";

function money(value) {
  return `₹${Number(value || 0).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

function statusClass(status) {
  return status === "paid" ? "badge--success" : "badge--warning";
}

export function PayrollPage() {
  const container = document.createElement("div");
  container.className = "payroll-page";
  container.innerHTML = `
    <div class="page-header">
      <h1 class="page-title">My Payroll</h1>
      <p class="page-subtitle">Review your payslips and payroll status.</p>
    </div>
    <div class="loading"><div class="spinner"></div><p>Loading payroll...</p></div>
  `;

  (async () => {
    try {
      const { payslips } = await getMyPayroll();
      const paid = payslips.filter((p) => p.status === "paid");
      const latest = payslips[0];
      const totalNet = paid.reduce((sum, p) => sum + Number(p.net_salary || 0), 0);

      container.innerHTML = `
        <div class="page-header">
          <h1 class="page-title">My Payroll</h1>
          <p class="page-subtitle">Review your payslips and payroll status.</p>
        </div>
        <div class="payroll-highlight">
          <div class="payroll-stat"><div class="payroll-stat__label">Latest net salary</div><div class="payroll-stat__value payroll-stat__value--positive">${money(latest?.net_salary)}</div><div class="payroll-note">${latest?.period || "No payslip"}</div></div>
          <div class="payroll-stat"><div class="payroll-stat__label">Paid payslips</div><div class="payroll-stat__value">${paid.length}</div><div class="payroll-note">Available records</div></div>
          <div class="payroll-stat"><div class="payroll-stat__label">Net total in records</div><div class="payroll-stat__value">${money(totalNet)}</div><div class="payroll-note">Mock data only</div></div>
        </div>
        <div class="card">
          <div class="card__header"><h3>Payslips</h3></div>
          <div class="card__body" style="padding:0;">
            <div class="table-wrapper">
              <table class="table">
                <thead><tr><th>Period</th><th>Basic</th><th>Deductions</th><th>Net Salary</th><th>Status</th><th>Issued</th></tr></thead>
                <tbody>
                  ${payslips.map((p) => `
                    <tr>
                      <td>${p.period}</td>
                      <td>${money(p.basic_salary)}</td>
                      <td>${money(p.deductions)}</td>
                      <td><strong>${money(p.net_salary)}</strong></td>
                      <td><span class="badge ${statusClass(p.status)}">${p.status}</span></td>
                      <td>${p.issued_date || "—"}</td>
                    </tr>
                  `).join("")}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      `;
    } catch (error) {
      console.error("PayrollPage error:", error);
      container.innerHTML = `<div class="error-message">Unable to load payroll information.</div>`;
    }
  })();

  return container;
}
