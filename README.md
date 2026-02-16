# AI Scribe Notes Management Tool

A lightweight AI-powered clinical notes management system built with Node.js, TypeScript, PostgreSQL, and React.

This project simulates a core component of a home healthcare compliance suite, enabling AI-assisted transcription and structured note generation associated with patient records.

---

## Video Walkthrough

https://www.youtube.com/watch?v=dJ3nABYHrZA

## Tech Stack

### Backend
- Node.js + TypeScript
- Express
- Prisma ORM
- PostgreSQL
- OpenAI API (Whisper + structured summary)
- Multer (audio uploads)
- AWS S3 (optional storage)

### Frontend
- React
- TypeScript
- Vite
- Tailwind CSS
- React Router
- React Markdown

---

## Features

### Patients
- Seeded database with mock patient records
- Patient metadata display (Name, DOB, ID)

### Clinical Notes
- Create note via:
  - Free text input
  - Audio upload
- Audio transcription using OpenAI Whisper
- AI structured summary generation (SOAP-style)
- Stores both:
  - Raw transcription
  - Structured output
- List all notes
- View detailed note page
- Audio playback (if provided)

### UX Enhancements
- Professional UI layout
- Toast notifications
- Loading states
- Structured Markdown rendering
- Clean component separation

---

## Architectural Decisions

### 1. Separation of Concerns
The backend follows a layered structure:

- Controllers - Handle HTTP layer
- Services - Business logic and AI orchestration
- Prisma - Data persistence
- Middleware - Upload & validation

This ensures maintainability and scalability.

---

### 2. AI Processing Strategy

The system:
1. Accepts raw text or audio.
2. If audio is provided:
   - Transcribes via Whisper.
3. Sends text to OpenAI for structured summarization.
4. Stores both raw and processed content.

This design allows:
- Auditability
- Reprocessing flexibility
- Compliance simulation

---

### 3. Data Modeling

Two main entities:

Patient:
- id
- name
- dob

Note:
- id
- rawText
- processedText
- audioUrl
- patientId
- timestamps

The schema is normalized and production-ready.

---

### 4. Frontend Structure

The frontend is organized by responsibility:

- src/
- components/
- pages/
- services/
- types/

- Pages handle routing-level logic
- Components are reusable UI units
- API service is centralized
- Types ensure end-to-end type safety

---

## Setup Instructions

### 1. Clone the repository

- ```bash
- git clone <repo-url>

### 2. Backend Setup

- cd backend
- docker-compose up --build
- npm install

- Create .env:
- DATABASE_URL=
- OPENAI_API_KEY=
- AWS_REGION=
- AWS_ACCESS_KEY_ID=
- AWS_SECRET_ACCESS_KEY=
- AWS_S3_BUCKET=

- Run:
- npx prisma migrate dev
- npm run dev

### 3. Frontend Setup

- cd frontend
- npm install

- Create .env:
- VITE_API_URL=

- Run:
- npm run dev

---

## Assumptions & Simplifications

- No authentication layer (focus on core feature slice)
- No role-based access control
- Local or S3-based audio storage
- No pagination (small dataset assumption)

---

## Production Considerations

- If evolving to production:
- Add authentication (JWT or OAuth)
- Generate signed S3 URLs
- Add structured logging
- Add request validation middleware
- Add monitoring (CloudWatch / Datadog)
- Implement rate limiting
- Add background job processing for AI tasks

---

## Evaluation Focus

- This project emphasizes:
- Clean architecture
- Maintainable TypeScript code
- Clear separation of responsibilities
- Proper AI integration
- Realistic healthcare workflow simulatio