# Job Platform Simulation

This folder contains a full-stack simulation of a small job portal with:

- `backend/`: Express.js API with PostgreSQL, Sequelize, JWT auth, bcrypt password hashing, and role-based access.
- `frontend/`: React + Vite SPA using Axios for auth, employer job management, candidate applications, candidate profiles, and auto-apply.

## Project structure

```text
job-platform-simulation/
  backend/
    sql/schema.sql
    src/
      config/
      middleware/
      models/
      routes/
      utils/
      app.js
      server.js
  frontend/
    src/
      api/
      components/
      context/
      pages/
      styles/
```

## Backend configuration

Use this environment in `backend/.env`:

```env
PORT=3000
NODE_ENV=development
DB_HOST=localhost
DB_PORT=5433
DB_USERNAME=postgres
DB_PASSWORD=password
DB_NAME=job_scraper
JWT_SECRET=change-this-secret
```

## Frontend configuration

Use this environment in `frontend/.env`:

```env
VITE_API_URL=http://localhost:3000
```

## Database schema

The Sequelize models align with the SQL bootstrap file in [backend/sql/schema.sql](/Users/rahulkumar/Downloads/Ailoitte.com/Apuphi/Simulation/job-platform-simulation/backend/sql/schema.sql).

Core tables:

- `users`
- `profiles`
- `jobs`
- `job_applications`

`job_applications.application_data` stores the simulated filled application payload for both manual and auto-apply submissions.

## API endpoints

Authentication:

- `POST /auth/signup`
- `POST /auth/login`

Employer:

- `POST /jobs`
- `PATCH /jobs/:id/publish`
- `GET /jobs/employer`
- `GET /jobs/:id/applications`

Candidate:

- `GET /jobs`
- `GET /jobs/:id`
- `POST /jobs/:id/apply`
- `POST /jobs/:id/auto-apply`

Profile:

- `GET /profile`
- `PUT /profile`

## Run locally

1. Start PostgreSQL and create the database:

```sql
CREATE DATABASE job_scraper;
```

2. Backend:

```bash
cd /Users/rahulkumar/Downloads/Ailoitte.com/Apuphi/Simulation/job-platform-simulation/backend
cp .env.example .env
npm install
npm run dev
```

3. Frontend:

```bash
cd /Users/rahulkumar/Downloads/Ailoitte.com/Apuphi/Simulation/job-platform-simulation/frontend
cp .env.example .env
npm install
npm run dev
```

Frontend runs on `http://localhost:5173` and targets the backend on `http://localhost:3000`.

## Example requests

Signup candidate:

```bash
curl -X POST http://localhost:3000/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "email": "candidate@example.com",
    "password": "Password123",
    "role": "candidate"
  }'
```

Signup employer:

```bash
curl -X POST http://localhost:3000/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "email": "employer@example.com",
    "password": "Password123",
    "role": "employer"
  }'
```

Create a job:

```bash
curl -X POST http://localhost:3000/jobs \
  -H "Authorization: Bearer EMPLOYER_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Full Stack Engineer",
    "companyName": "Apuphi Labs",
    "description": "Build backend APIs and React dashboards.",
    "location": "Bengaluru",
    "salary": "18-24 LPA",
    "skillsRequired": "Node.js, Express.js, PostgreSQL, React",
    "applicationDeadline": "2026-04-15",
    "isPublished": true
  }'
```

Update candidate profile:

```bash
curl -X PUT http://localhost:3000/profile \
  -H "Authorization: Bearer CANDIDATE_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Rahul Kumar",
    "phone": "9999999999",
    "resumeLink": "https://example.com/resume.pdf",
    "skills": "React, Node.js, PostgreSQL",
    "experience": "3 years full-stack development",
    "education": "B.Tech Computer Science"
  }'
```

Manual apply:

```bash
curl -X POST http://localhost:3000/jobs/1/apply \
  -H "Authorization: Bearer CANDIDATE_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "fullName": "Rahul Kumar",
    "email": "candidate@example.com",
    "phoneNumber": "9999999999",
    "resumeLink": "https://example.com/resume.pdf",
    "coverLetter": "I am interested in this role."
  }'
```

Auto apply:

```bash
curl -X POST http://localhost:3000/jobs/1/auto-apply \
  -H "Authorization: Bearer CANDIDATE_TOKEN"
```

## Feature summary

- Employers can create and publish jobs, inspect their job list, and view applicants.
- Candidates can browse jobs, inspect details, maintain a reusable profile, apply manually, or trigger auto-apply.
- Auto-apply reads the stored profile, constructs a simulated application payload, and stores it in PostgreSQL.
