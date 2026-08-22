import { MOCK_EMPLOYEES } from "../mock/employees.mock.js";

function delay(ms = 350) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function getEmployees() {
  await delay();
  return [...MOCK_EMPLOYEES];
}
