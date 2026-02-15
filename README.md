# React CRUD User Management

A simple React + TypeScript CRUD application for managing users with API integration.

## Features

- Create, Read, Update, and Delete users
- Required field enforcement and validation
  - First Name (required)
  - Last Name (required)
  - Phone Number (required, pattern validation)
  - Email Address (required, format validation)
- Loading and error states for API calls
- Schema/config-driven field rendering for easy extensibility

## Tech Stack

- React 19
- TypeScript
- Vite
- Mock API: `json-server`

## Setup

1. Install dependencies:

```bash
npm install
```

2. Run mock API server (Terminal 1):

```bash
npm run api
```

3. Run React app (Terminal 2):

```bash
npm run dev
```

4. Open the app:

`http://localhost:5173`

## API Configuration

By default, the app uses `http://localhost:3001`.

To change it, create `.env` from `.env.example` and set:

```bash
VITE_API_BASE_URL=https://your-api-base-url
```

## How to Add New Fields (Extensibility)

All form and table fields are defined in `src/config/userFields.ts`.

To add a new field, add one object to `userFields`, for example:

```ts
{
  name: 'dateOfBirth',
  label: 'Date of Birth',
  type: 'text',
  required: false,
  placeholder: 'YYYY-MM-DD',
}
```

That single change updates:

- Form rendering
- Validation pipeline
- Table columns
- Create/update payload shape

If the field is required or has a custom format, set `required: true` and/or add `validator`.

## Design Decisions / Assumptions

- The API exposes REST endpoints under `/users`
  - `GET /users`
  - `POST /users`
  - `PUT /users/:id`
  - `DELETE /users/:id`
- Form fields are string-based for flexibility and low coupling.
- Validation is handled on the client and can be expanded per field config.
- `PUT` is used for updates to keep full-object updates explicit.

## Build

```bash
npm run build
```

## Deployment Notes

You can deploy the frontend to Vercel/Netlify/GitHub Pages.

For a deployed backend, either:

- Deploy a real API and set `VITE_API_BASE_URL`, or
- Deploy `json-server` separately (e.g., Render/Railway) and point the frontend to it.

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
