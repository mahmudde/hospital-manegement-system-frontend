# MediConnect Care Frontend

Production-ready frontend for a healthcare appointment, telemedicine, patient records, payment, AI assistance, and role-based dashboard platform.

## Tech Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- TanStack Query
- Zustand
- React Hook Form
- Zod
- next-themes
- Lucide React
- Sonner

## Core Features

- Public website with landing, about, help, blog, contact, privacy, and terms pages
- Doctor discovery and doctor profile pages
- Appointment booking with online or in-person consultation type
- Payment initiation and payment status pages
- Auth UI with demo credential autofill
- Persisted auth session and protected dashboard routes
- Role-aware dashboard navigation for patient, doctor, admin, and manager
- Patient appointments, reports, prescriptions, reviews, notifications, support, and AI tools
- Video consultation room foundation
- Admin and manager dashboard sections
- Dark/light theme support

## Environment Variables

Create `.env.local` from `.env.example`:

```bash
NEXT_PUBLIC_API_BASE_URL=http://localhost:5000/api/v1
NEXT_PUBLIC_AUTH_BASE_URL=http://localhost:5000/api/auth
```

## Scripts

```bash
npm install
npm run dev
npm run type-check
npm run build
npm run start
```

## Backend Contract Assumptions

The frontend expects these backend groups:

- `/api/v1/demo/credentials`
- `/api/auth/sign-in/email`
- `/api/auth/sign-up/email`
- `/api/auth/forget-password`
- `/api/auth/reset-password`
- `/api/auth/get-session`
- `/api/auth/sign-out`
- `/api/v1/doctors`
- `/api/v1/doctors/:id`
- `/api/v1/appointments`
- `/api/v1/appointments/my-appointments`
- `/api/v1/payments/init`
- `/api/v1/reports`
- `/api/v1/reviews`
- `/api/v1/support/tickets`
- `/api/v1/ai/assistant`
- `/api/v1/ai/report-summary`

## QA Checklist

Before production handoff:

- Run `npm run type-check`
- Run `npm run build`
- Test public pages in light and dark mode
- Test login, logout, and protected dashboard redirect
- Test patient, doctor, admin, and manager sidebar navigation
- Test doctor search filters and pagination
- Test appointment booking and payment redirect with backend running
- Test mobile dashboard menu
- Confirm backend CORS allows frontend origin
- Confirm production env URLs point to deployed API services
