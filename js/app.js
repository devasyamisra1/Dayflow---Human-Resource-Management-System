const routes = {
  dashboard: {
    title: "Dashboard",
    load: () => import("./pages/Dashboard.js").then((m) => m.DashboardPage()),
  },
  attendance: {
    title: "Attendance",
    load: () => import("./pages/Attendance.js").then((m) => m.AttendancePage()),
  },
  leave: {
    title: "My Leave",
    load: () => import("./pages/Leave.js").then((m) => m.LeavePage()),
  },
  "leave-form": {
    title: "New Leave Request",
    load: () => import("./pages/LeaveForm.js").then((m) => m.LeaveFormPage()),
  },
  payroll: {
    title: "Payroll",
    load: () => import("./pages/Payroll.js").then((m) => m.PayrollPage()),
  },
  profile: {
    title: "My Profile",
    load: () => import("./pages/Profile.js").then((m) => m.ProfilePage()),
  },
  hr: {
    title: "HR Dashboard",
    load: () => import("./pages/HRDashboard.js").then((m) => m.HRDashboardPage()),
  },
  "hr-leaves": {
    title: "Leave Approval",
    load: () => import("./pages/HRLeaveApproval.js").then((m) => m.HRLeaveApprovalPage()),
  },
  reports: {
    title: "Reports",
    load: () => import("./pages/Reports.js").then((m) => m.ReportsPage()),
  },
  employees: {
    title: "Employee Directory",
    load: () => import("./pages/Employees.js").then((m) => m.EmployeesPage()),
  },
};


const app = document.querySelector("#app");
const routeTitle = document.querySelector("#route-title");

function currentRoute() {
  const route = window.location.hash.replace(/^#/, "");
  return routes[route] ? route : "dashboard";
}

function updateActiveLink(route) {
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.classList.toggle("active", link.dataset.route === route);
  });
}

async function render() {
  const route = currentRoute();
  const config = routes[route];
  routeTitle.textContent = config.title;
  updateActiveLink(route);
  app.innerHTML = `<div class="loading"><div class="spinner"></div><p>Loading ${config.title}...</p></div>`;

  try {
    const page = await config.load();
    app.replaceChildren(page);
  } catch (error) {
    console.error("Router error:", error);
    app.innerHTML = `
      <div class="error-message">
        <strong>Page failed to load.</strong>
        <p style="margin-bottom:0;">Check the browser console for the exact error.</p>
      </div>
    `;
  }
}

window.addEventListener("hashchange", render);
render();
