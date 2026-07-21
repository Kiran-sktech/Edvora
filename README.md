#Edvora

## Description
Edvora is a peer-to-peer skill learning platform where users can learn, teach, book sessions, and track their progress.

## Tech Stack

### Frontend
- React (Vite)
- React Router
- CSS/Tailwind (TBD)

### Backend
- Node.js
- Express.js
- Prisma ORM

### Database
- PostgreSQL

### Authentication
- Firebase Authentication

## Folder Structure

```
client/
server/
```

## Getting Started

### Frontend

```bash
cd client
npm install
npm run dev
```

### Backend

```bash
cd server
npm install
npm run dev
```

## Setup

1. Clone the repo
2. Copy `.env.example` to `.env` and fill in your local database credentials
3. Install dependencies: `npm install`
4. Run migrations: `npx prisma migrate dev --name init`
5. Generate Prisma client: `npx prisma generate`
6. Start the dev server: `npm run dev`