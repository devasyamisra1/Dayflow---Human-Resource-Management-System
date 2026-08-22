# Merge Notes

This package merges the two uploaded frontend projects.

- The modular `dayflow-frontend` project is the application foundation because it already contains attendance, leave, payroll, HR dashboard, employee directory and reports.
- The `Odoo hackathon-sreyas` project contributed the login/sign-up/session concept and profile-edit interaction.
- Authentication was consolidated into `login.html`, `js/auth.js`, and `js/services/authService.js` rather than preserving a second conflicting application shell.
- The resulting project intentionally excludes both source `.git` directories. Initialize or merge it into the team's actual Git repository rather than copying Git metadata.

## Important backend integration points
Replace the mock/localStorage service implementations under `js/services/` with backend/Odoo API calls while preserving their page-facing function contracts where possible.
