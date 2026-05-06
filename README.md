# PsyShield AI

PsyShield AI is a modern full-stack cybersecurity web app that analyzes phishing and social engineering content, detects psychological manipulation tactics, assigns risk levels, and stores analysis history for awareness workflows.

## Tech Stack

- Frontend: React + Tailwind CSS + Vite
- Backend: FastAPI + SQLAlchemy
- Migrations: Alembic
- Database: SQLite
- AI Layer: Rule-based placeholder service (structured for future OpenAI integration)

## Project Structure

```text
psyshield/
  frontend/
    src/
      components/
      services/
  backend/
    app/
      core/
      models/
      routes/
      schemas/
      services/
    data/
```

## Architecture Notes

- `backend/app/services/analysis_service.py`: encapsulates manipulation detection and exposes `analyze_with_openai_placeholder()`, which can be replaced by real API calls later without changing route contracts.
- `backend/app/services/simulation_service.py`: phishing simulation generation logic for awareness training.
- `backend/app/routes/analysis.py`: analysis + history endpoints.
- `backend/app/routes/simulation.py`: simulated attack generation endpoint.
- `frontend/src/services/api.js`: single API layer for all frontend-backend communication.
- Modular separation keeps UI, route handlers, business logic, and persistence independent.

## Setup Instructions

### 1) Backend Setup

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
alembic upgrade head
uvicorn app.main:app --reload
```

Backend runs at `http://127.0.0.1:8000`.

### 2) Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Frontend runs at `http://127.0.0.1:5173`.

## API Endpoints (MVP)

- `GET /health`
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `POST /api/analysis`
- `GET /api/analysis/history`
- `POST /api/simulation`

### Example: Analyze Message

Request body:

```json
{
  "message": "URGENT: Verify your payroll account now or it will be suspended."
}
```

### Example: Generate Simulation

Request body:

```json
{
  "scenario": "employee credential harvesting"
}
```

## Included Sample Assets

- Sample phishing dataset: `backend/data/sample_phishing_dataset.json`
- Sample API responses: `backend/data/sample_api_responses.json`

## MVP Features Delivered

- Dark modern cybersecurity dashboard UI
- Sidebar navigation layout
- AI analysis input and submit flow
- Rule-based tactic classification:
  - urgency
  - fear manipulation
  - authority pressure
  - reward bait
  - scarcity tactics
  - trust exploitation
- Risk score labels:
  - Safe
  - Suspicious
  - High Risk
- AI-generated explanation panel
- Generate similar attack simulation button
- Basic auth (register/login) with token-based session
- Per-user persistent analysis history in SQLite
- Environment variable support for future AI API integration

## Database Migrations

Apply latest schema:

```bash
cd backend
alembic upgrade head
```

Create a new migration after model changes:

```bash
cd backend
alembic revision --autogenerate -m "describe change"
alembic upgrade head
```
