import { MOCK_PROFILE } from "../mock/profile.mock.js";

function delay(ms = 300) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function getMyProfile() {
  await delay();
  return { ...MOCK_PROFILE };
}
