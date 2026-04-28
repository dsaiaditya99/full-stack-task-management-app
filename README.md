# Mini SaaS Task Management System

A full-stack task management app built for the screening requirements:

- Node.js + Express API
- PostgreSQL with Sequelize
- JWT authentication with bcrypt password hashing
- User-owned tasks only
- React + Tailwind frontend
- Protected routes and API integration

## Project Structure

```text
client/   React + Tailwind application
server/   Express API, Sequelize models, routes, controllers, middleware
```

## Prerequisites

- Node.js 20+
- PostgreSQL
- npm

## Setup

1. Create a PostgreSQL database:

```sql
CREATE DATABASE task_saas;
```

2. Configure environment files:

```bash
cp server/.env.example server/.env
cp client/.env.example client/.env
```

3. Install dependencies:

```bash
npm install --workspaces
```

4. Start the app:

```bash
npm run dev
```

The API runs on `http://localhost:5000` and the frontend runs on `http://localhost:5173`.

## API Endpoints

Auth:

- `POST /api/auth/signup`
- `POST /api/auth/login`
- `GET /api/auth/me`

Tasks:

- `GET /api/tasks`
- `POST /api/tasks`
- `PATCH /api/tasks/:id`
- `DELETE /api/tasks/:id`

All task routes require `Authorization: Bearer <token>`.
