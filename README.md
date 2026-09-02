# Edvora

## Description

Edvora is a peer-to-peer skill learning platform where users can teach, learn, book mentoring sessions, earn credits, and access AI-powered learning tools.

---

## Tech Stack

### Frontend
- React (Vite)
- React Router
- Tailwind CSS (TBD)

### Backend
- Node.js
- Express.js
- Prisma ORM

### Database
- PostgreSQL (Neon)

### Authentication
- Firebase Authentication

---

## Project Structure

```
Edvora/
│
├── client/        # React frontend
├── server/        # Express backend
├── README.md
├── .gitignore
└── .env.example
```

---

## Getting Started

### 1. Clone the repository

```bash
git clone <repository-url>
cd Edvora
```

---

### 2. Install Dependencies

#### Frontend

```bash
cd client
npm install
```

#### Backend

```bash
cd ../server
npm install
```

---

### 3. Environment Variables

Copy `.env.example` to `.env`.

```bash
cp .env.example .env
```

Add the required environment variables.

Example:

```env
DATABASE_URL=
FIREBASE_PROJECT_ID=
FIREBASE_CLIENT_EMAIL=
FIREBASE_PRIVATE_KEY=
```

Ask the team lead for the required values.

---

### 4. Database Setup

After adding the `DATABASE_URL`, run:

```bash

npx prisma migrate dev --schema="server\prisma\schema.prisma" --name init
npx prisma generate --schema="server\prisma\schema.prisma"
```

---

### 5. Start the Development Server

#### Backend

```bash
cd server
npm run dev
```

#### Frontend

```bash
cd client
npm run dev
```

---

## Team Workflow

- Create a new feature branch before starting work.
- Never push directly to the `main` branch.
- Open a Pull Request before merging.
- Do not modify the Prisma schema without discussing it with the team.
- Keep commits small and meaningful.

Example branch names:

```
feature/auth
feature/session-booking
feature/credit-system
feature/ai-features
```

---

## Development Rules

- Follow the existing folder structure.
- Write clean and readable code.
- Test your changes before creating a Pull Request.
- Inform the team before making database schema changes.

---

## Current Sprint Goal

Build the first working flow:

```
Signup
   ↓
Login
   ↓
Add Skill
   ↓
View Skill on Profile
```