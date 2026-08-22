// TEMPORARY MOCK — REPLACE WITH ODOO API
import { MOCK_REPORT_OVERVIEW, MOCK_MONTHLY_TRENDS, MOCK_DEPARTMENT_REPORT } from "../mock/reports.mock.js";

const delay = (ms = 350) => new Promise((resolve) => setTimeout(resolve, ms));

export async function getReports() {
  await delay();
  return {
    overview: { ...MOCK_REPORT_OVERVIEW },
    trends: MOCK_MONTHLY_TRENDS.map((item) => ({ ...item })),
    departments: MOCK_DEPARTMENT_REPORT.map((item) => ({ ...item })),
  };
}
