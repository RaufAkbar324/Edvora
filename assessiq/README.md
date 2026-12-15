# AssessIQ: AI-Based Assessment & Integrity System
React (Vite) frontend + Node/Express + MongoDB backend. Roles: student, teacher, admin (API only).

## Run
1. Backend: `cd backend && cp .env.example .env && npm i && npm run seed && npm run dev`
2. Frontend: `cd frontend && npm i && npm run dev`  (set `VITE_API` if the API is not on :5000)
Logins after seeding: `23-Arid-571` (student), `T-001` (teacher), `A-001` (admin); password `password`.
The login page also has "Try the demo", which runs the UI on sample data without a backend.

## Institution admin invitations
To send real invitation emails, configure the backend environment using `backend/.env.example`:
set `FRONTEND_URL` to the deployed frontend URL, and set `EMAIL_USER` and `EMAIL_PASS` to a Gmail
account and its Google App Password. For another email provider, set `SMTP_HOST`, `SMTP_PORT`,
`SMTP_SECURE`, `SMTP_USER`, and `SMTP_PASS`. Restart the backend after changing these values.

When the Super Admin creates an institution admin, Edvora emails the invitation link to that
address. Opening the link verifies access to that email and allows the invitee to set a password.
If the email cannot be sent, Edvora reports an error and removes the pending account instead of
showing a success message. Never commit real email credentials to source control.

## Pipeline (matches the project plan)
Teacher task + AI rubric -> student submit (typed/code/scan) -> AI marks by meaning -> integrity signals
(similarity, shared rare errors, AI-content estimate) -> teacher approves/overrides -> student sees approved marks only.
`backend/server.js` uses heuristics by default. Set `AI_URL` to your Python (PyTorch / Hugging Face) service exposing
POST /grade, /ocr, /ai-detect, /rubric to switch to real models.
