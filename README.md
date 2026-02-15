# React CRUD User Management

React + TypeScript CRUD application to create, list, update, and delete users via API.

## Features

- Create, Read, Update, Delete (CRUD) users
- Field validation with required checks and format rules
- Loading and error handling for async API calls
- Config-driven form and table fields for easy extensibility

## Tech Stack

- React 19
- TypeScript
- Vite
- Mock API support: `json-server`

## Setup Instructions

1. Clone repository and open project folder.
2. Install dependencies:

```bash
npm install
```

3. Create local environment file:

```bash
cp .env.example .env
```

If `cp` is not available on your shell, create `.env` manually and copy the value from `.env.example`.

4. Start mock API server (Terminal 1):

```bash
npm run api
```

5. Start frontend app (Terminal 2):

```bash
npm run dev
```

6. Open:

- Frontend: `http://localhost:5173`
- Mock API: `http://localhost:3001/users`

## Environment Variables

`VITE_API_BASE_URL` is required for frontend API calls.

- Local default: `http://localhost:3001`
- Production example: `https://your-api-service.onrender.com`

The app calls `${VITE_API_BASE_URL}/users`.

## How To Add New Fields To The Form

All dynamic field definitions live in `src/config/userFields.ts`.

1. Add a field object to `userFields`.
2. Optionally add a custom `validator`.
3. Ensure API data includes the new property.

Example:

```ts
{
  name: 'address',
  label: 'Address',
  type: 'text',
  required: false,
  placeholder: '221B Baker Street',
}
```

This automatically updates:

- User form rendering
- Validation flow
- Users table columns
- Create/Update payload shape

## Assumptions And Design Decisions

- Backend follows REST endpoints under `/users`:
  - `GET /users`
  - `POST /users`
  - `PUT /users/:id`
  - `DELETE /users/:id`
- Field schema is centralized in one config file to minimize changes when extending the model.
- Form values are stored as strings to keep form logic simple and generic.
- Validation is client-side and field-driven (`required` + optional per-field validators).
- Update uses `PUT` for explicit full record replacement.

## Mock API Setup (`json-server`)

This project includes a mock database file: `db.json`.

Run mock API:

```bash
npm run api
```

Command executed by script:

```bash
json-server --watch db.json --port 3001
```

Notes:

- Endpoint available at `http://localhost:3001/users`
- In hosted free tiers, data may reset when service restarts/redeploys

## Build

```bash
npm run build
```

## Project Structure

```text
src/
  components/
    UserForm.tsx
    UserTable.tsx
  config/
    userFields.ts
  services/
    userApi.ts
  types/
    user.ts
  App.tsx
```
