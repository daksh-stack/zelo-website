# Tech EdTech Pro (zelo-ai)

> Personalized learning platform that turns career goals into daily execution — with roadmaps, tasks, XP, levels, and streaks.

A modern EdTech backend + frontend that helps users build technical skills consistently through structured roadmaps and gamified daily plans.

---

## Features

- **Authentication** – Email/password signup & login (JWT)
- **User Profiles** – Personal info + target role
- **Smart Roadmaps** – Role-based multi-phase learning paths (stored as structured JSON)
- **Daily Plans & Tasks** – Actionable daily tasks with estimated time, resource links, and XP rewards
- **Gamification**
  - Experience Points (XP) & Levels
  - Daily Streaks (with streak freezes)
- **Progress Tracking** – Monitor completion across roadmap phases and daily plans

---

## Tech Stack

### Backend
- **FastAPI** (Python 3.13+)
- SQLAlchemy (async) + Alembic
- PostgreSQL
- JWT Authentication
- Pydantic Settings

### Frontend
- React 19 + Vite
- (Tailwind CSS + modern UI planned)

---

## Project Structure

---

## Public Website (zelo.co.in)

The marketing website and the learning platform share this repo and stack. Public pages
(`/`, `/about`, `/services/*`, `/work/*`, `/insights/*`, `/contact`, `/privacy`, `/terms`)
live in `frontend/src/pages/site/` with content in `frontend/src/data/siteData.js`; the
authenticated app routes (`/login`, `/dashboard`, …) are unchanged. See
`docs/AUDIT_AND_BUILD.md` for the full audit, verification results and missing business info.

### Run locally
```bash
# Backend (Python 3.13+, PostgreSQL)
cd backend && cp .env.example .env   # set SECRET_KEY + DATABASE_URL
alembic upgrade head
uvicorn app.main:app --reload        # http://localhost:8000

# Frontend
cd frontend && cp .env.example .env  # VITE_API_BASE_URL=http://localhost:8000/api/v1
npm install && npm run dev           # http://localhost:5173
```

### Enquiry flow
`POST /api/v1/enquiries` validates (Pydantic), rejects honeypot/duplicate submissions,
rate-limits per IP, and stores the enquiry in the `enquiries` table (`status=new`).
No notification is sent yet — wire email/CRM delivery before relying on it in production.

### Deployment notes
- Frontend: set `VITE_API_BASE_URL` to the deployed API's `/api/v1` URL; keep SPA rewrites.
- Backend: set `SECRET_KEY`, `DATABASE_URL`, `DEBUG=False`; run `alembic upgrade head`.
- CORS already allows `https://zelo.co.in` and `https://www.zelo.co.in` in code.
