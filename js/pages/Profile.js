import { getMyProfile } from "../services/profileService.js";

function initials(name) {
  return name.split(" ").map((part) => part[0]).join("").slice(0, 2).toUpperCase();
}

export function ProfilePage() {
  const container = document.createElement("div");
  container.className = "profile-page";
  container.innerHTML = `<div class="loading"><div class="spinner"></div><p>Loading profile...</p></div>`;

  (async () => {
    try {
      const profile = await getMyProfile();
      container.innerHTML = `
        <div class="page-header">
          <h1 class="page-title">My Profile</h1>
          <p class="page-subtitle">Your employee information and work details.</p>
        </div>

        <div class="profile-layout">
          <div class="card profile-summary">
            <div class="profile-avatar">${initials(profile.name)}</div>
            <h2>${profile.name}</h2>
            <p>${profile.job_title}</p>
            <span class="badge badge--success">Active</span>
            <div class="profile-code">${profile.employee_code}</div>
          </div>

          <div class="card">
            <div class="card__header"><h3>Personal & work information</h3></div>
            <div class="profile-details">
              <div><span>Work email</span><strong>${profile.email}</strong></div>
              <div><span>Phone</span><strong>${profile.phone}</strong></div>
              <div><span>Department</span><strong>${profile.department}</strong></div>
              <div><span>Manager</span><strong>${profile.manager}</strong></div>
              <div><span>Location</span><strong>${profile.location}</strong></div>
              <div><span>Joining date</span><strong>${profile.joining_date}</strong></div>
              <div><span>Employment type</span><strong>${profile.employment_type}</strong></div>
            </div>
          </div>
        </div>
      `;
    } catch (error) {
      console.error("ProfilePage error:", error);
      container.innerHTML = `<div class="error-message">Unable to load your profile.</div>`;
    }
  })();

  return container;
}
