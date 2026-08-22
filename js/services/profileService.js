import { MOCK_PROFILE } from '../mock/profile.mock.js';
const KEY = 'dayflow_profile_v3'; const delay = (ms = 120) => new Promise((r) => setTimeout(r, ms));
function profile() { try { const stored = JSON.parse(localStorage.getItem(KEY) || 'null'); if (stored && typeof stored === 'object') return stored; } catch (error) { console.warn('Resetting invalid profile storage', error); } const value = { ...MOCK_PROFILE, address: 'Indiranagar, Bengaluru', documents: ['Offer Letter', 'ID Proof'], profile_picture: '' }; localStorage.setItem(KEY, JSON.stringify(value)); return value; }
export async function getMyProfile() { await delay(); return { ...profile() }; }
export async function updateMyProfile(payload = {}) { await delay(); const allowed = ['phone','address','location','profile_picture']; const next = { ...profile() }; allowed.forEach((key) => { if (key in payload) next[key] = payload[key]; }); localStorage.setItem(KEY, JSON.stringify(next)); return { ...next }; }
