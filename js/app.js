import { currentUser, logout } from './services/authService.js';
import { getMyProfile } from './services/profileService.js';
const user = currentUser();
if (!user) window.location.replace('./login.html');
const routes = {
  dashboard: { title: 'Dashboard', roles: ['employee'], load: () => import('./pages/Dashboard.js').then((m) => m.DashboardPage()) },
  attendance: { title: 'Attendance', roles: ['employee', 'hr'], load: () => import('./pages/Attendance.js').then((m) => m.AttendancePage()) },
  leave: { title: 'My Leave', roles: ['employee'], load: () => import('./pages/Leave.js').then((m) => m.LeavePage()) },
  'leave-form': { title: 'New Leave Request', roles: ['employee'], load: () => import('./pages/LeaveForm.js').then((m) => m.LeaveFormPage()) },
  payroll: { title: 'Payroll', roles: ['employee'], load: () => import('./pages/Payroll.js').then((m) => m.PayrollPage()) },
  profile: { title: 'My Profile', roles: ['employee', 'hr'], load: () => import('./pages/Profile.js').then((m) => m.ProfilePage()) },
  hr: { title: 'HR Dashboard', roles: ['hr'], load: () => import('./pages/HRDashboard.js').then((m) => m.HRDashboardPage()) },
  'hr-leaves': { title: 'Leave Approval', roles: ['hr'], load: () => import('./pages/HRLeaveApproval.js').then((m) => m.HRLeaveApprovalPage()) },
  'admin-attendance': { title: 'Attendance Records', roles: ['hr'], load: () => import('./pages/AdminAttendance.js').then((m) => m.AdminAttendancePage()) },
  'admin-payroll': { title: 'Payroll Control', roles: ['hr'], load: () => import('./pages/AdminPayroll.js').then((m) => m.AdminPayrollPage()) },
  reports: { title: 'Reports', roles: ['hr'], load: () => import('./pages/Reports.js').then((m) => m.ReportsPage()) },
  employees: { title: 'Employees', roles: ['hr'], load: () => import('./pages/Employees.js').then((m) => m.EmployeesPage()) },
};
const app = document.querySelector('#app'); const routeTitle = document.querySelector('#route-title');
function setTopbarAvatar(profile = {}) {
  const avatar = document.querySelector('#user-avatar');
  const name = profile.name || user?.name || 'User';
  document.querySelector('#user-name').textContent = name;
  if (profile.profile_picture) avatar.innerHTML = `<img src=\"${profile.profile_picture}\" alt=\"${name}\">`;
  else avatar.textContent = name.split(' ').map((x) => x[0]).join('').slice(0, 2).toUpperCase();
}
if (user) {
  setTopbarAvatar(user);
  getMyProfile().then(setTopbarAvatar).catch(() => {});
  document.querySelectorAll('[data-role="employee"]').forEach((item) => { item.hidden = user.role !== 'employee'; });
  document.querySelectorAll('[data-role="hr"]').forEach((item) => { item.hidden = user.role !== 'hr'; });
}
document.querySelector('#logout-btn').onclick = () => { logout(); window.location.href = './login.html'; };
function defaultRoute() { return user?.role === 'hr' ? 'hr' : 'dashboard'; }
function currentRoute() { const requested = location.hash.replace(/^#/, '') || defaultRoute(); const config = routes[requested]; return config && config.roles.includes(user?.role) ? requested : defaultRoute(); }
function setActive(route) { document.querySelectorAll('.nav-link').forEach((link) => link.classList.toggle('active', link.dataset.route === route)); }
async function render() {
  if (!currentUser()) return;
  const route = currentRoute(); const config = routes[route];
  if (!location.hash) history.replaceState(null, '', `#${route}`);
  routeTitle.textContent = config.title; setActive(route); app.innerHTML = `<div class="loading"><div class="spinner"></div><p>Loading ${config.title}...</p></div>`;
  try { app.replaceChildren(await config.load()); }
  catch (error) { console.error('Route render failed:', route, error); app.innerHTML = `<div class="error-message"><strong>Page failed to load.</strong><p>${error.message || 'Please refresh and try again.'}</p></div>`; }
}
addEventListener('hashchange', render); render();

window.addEventListener('dayflow-profile-updated', (event) => setTopbarAvatar(event.detail));
