# Employee Management System

Role-based employee task management application built with React, Express, MongoDB, and JWT authentication.

## Project structure

- `frontend/` — Vite + React client
- `backend/` — Express + MongoDB API

## Run locally

1. Copy `backend/.env.example` to `backend/.env` and set a secure `JWT_SECRET`.
2. Copy `frontend/.env.example` to `frontend/.env` if the API is not running at `http://localhost:5000`.
3. Run `npm install` in both `frontend` and `backend`.
4. Start the API with `npm start` inside `backend`.
5. Start the client with `npm run dev` inside `frontend`.

Create the first administrator account with `npm run create-admin` inside `backend`, after setting the `ADMIN_*` variables in `backend/.env`.
