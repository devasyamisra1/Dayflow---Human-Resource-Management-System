import { MOCK_PAYSLIPS } from '../mock/payroll.mock.js';
import { MOCK_EMPLOYEES } from '../mock/employees.mock.js';
const KEY = 'dayflow_payroll_state_v3';
const delay = (ms = 180) => new Promise((resolve) => setTimeout(resolve, ms));
const clone = (value) => JSON.parse(JSON.stringify(value));
function loadState() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) { const parsed = JSON.parse(raw); if (parsed && Array.isArray(parsed.payslips) && Array.isArray(parsed.employees)) return parsed; }
  } catch (error) { console.warn('Resetting invalid payroll storage', error); }
  const state = { payslips: clone(MOCK_PAYSLIPS), employees: MOCK_EMPLOYEES.map((e, i) => ({ ...e, basic_salary: 45000 + i * 3500, deductions: 2500 + i * 250, net_salary: 42500 + i * 3250 })) };
  saveState(state); return state;
}
function saveState(value) { localStorage.setItem(KEY, JSON.stringify(value)); }
export async function getMyPayroll() { await delay(); const state = loadState(); return { payslips: clone(state.payslips).sort((a, b) => (b.year * 12 + b.month) - (a.year * 12 + a.month)) }; }
export async function getAllPayroll() { await delay(); return clone(loadState().employees); }
export async function updateSalary(id, basicSalary, deductions = 0) {
  await delay(); const basic = Number(basicSalary), deduction = Number(deductions);
  if (!Number.isFinite(basic) || basic < 0 || !Number.isFinite(deduction) || deduction < 0) throw new Error('Salary values must be valid positive numbers.');
  const state = loadState(); const employee = state.employees.find((item) => Number(item.id) === Number(id));
  if (!employee) throw new Error('Employee not found.');
  employee.basic_salary = basic; employee.deductions = deduction; employee.net_salary = Math.max(0, basic - deduction); saveState(state); return clone(employee);
}
