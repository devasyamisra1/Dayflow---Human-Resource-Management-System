import { getEmployees } from "../services/employeeService.js";

function statusClass(status) {
  return status === "active" ? "badge--success" : "badge--warning";
}

export function EmployeesPage() {
  const container = document.createElement("div");
  container.className = "employees-page";
  container.innerHTML = `
    <div class="page-header">
      <div>
        <h1 class="page-title">Employee Directory</h1>
        <p class="page-subtitle">Search and review employee records.</p>
      </div>
    </div>
    <div class="loading"><div class="spinner"></div><p>Loading employees...</p></div>
  `;

  (async () => {
    try {
      const employees = await getEmployees();

      container.innerHTML = `
        <div class="page-header">
          <div>
            <span class="eyebrow">HR tools</span>
            <h1 class="page-title">Employee Directory</h1>
            <p class="page-subtitle">Search and review employee records.</p>
          </div>
          <span class="directory-count">${employees.length} employees</span>
        </div>

        <div class="card">
          <div class="directory-toolbar">
            <input id="employee-search" class="form-input" type="search" placeholder="Search by name, ID, role or email..." />
            <select id="department-filter" class="form-input">
              <option value="all">All departments</option>
              ${[...new Set(employees.map((e) => e.department))].sort().map((d) => `<option value="${d}">${d}</option>`).join("")}
            </select>
          </div>
          <div class="card__body" style="padding:0;">
            <div class="table-wrapper">
              <table class="table">
                <thead><tr><th>Employee</th><th>ID</th><th>Department</th><th>Role</th><th>Status</th><th>Email</th></tr></thead>
                <tbody id="employee-rows"></tbody>
              </table>
            </div>
          </div>
        </div>
      `;

      const rows = container.querySelector("#employee-rows");
      const search = container.querySelector("#employee-search");
      const department = container.querySelector("#department-filter");

      function renderRows() {
        const query = search.value.trim().toLowerCase();
        const dept = department.value;
        const filtered = employees.filter((employee) => {
          const matchesQuery = !query || [
            employee.name, employee.employee_code, employee.department,
            employee.job_title, employee.email
          ].some((value) => value.toLowerCase().includes(query));
          return matchesQuery && (dept === "all" || employee.department === dept);
        });

        rows.innerHTML = filtered.length
          ? filtered.map((employee) => `
              <tr>
                <td><strong>${employee.name}</strong></td>
                <td>${employee.employee_code}</td>
                <td>${employee.department}</td>
                <td>${employee.job_title}</td>
                <td><span class="badge ${statusClass(employee.status)}">${employee.status === "on_leave" ? "On leave" : "Active"}</span></td>
                <td>${employee.email}</td>
              </tr>
            `).join("")
          : `<tr><td colspan="6" class="table-empty">No employees match your search.</td></tr>`;
      }

      search.addEventListener("input", renderRows);
      department.addEventListener("change", renderRows);
      renderRows();
    } catch (error) {
      console.error("EmployeesPage error:", error);
      container.innerHTML = `<div class="error-message">Unable to load employee directory.</div>`;
    }
  })();

  return container;
}
