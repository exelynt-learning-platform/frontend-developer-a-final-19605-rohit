# Northstar People

A responsive Angular employee management application for browsing and maintaining a team directory.

## Run locally

```bash
npm install
npm start
```

Open `http://localhost:4200/` in a browser. The application uses the provided MockAPI endpoints, so network access is required for the employee and country data to load.

## Features

- Employee table with name, email, mobile, country, state, and district
- Search by employee ID with a clear not-found state
- Add, edit, and delete flows with delete confirmation
- Reactive form validation for required fields, email format, mobile format, and field lengths
- Loading, API error, empty-directory, and search-result states
- Responsive layout for desktop and mobile screens

## Architecture

- `src/app/app.ts` is the smart container: it coordinates form state, search, and CRUD actions.
- `src/app/app.html` and `app.scss` provide the accessible presentation and responsive interaction surface.
- `employee.service.ts` owns HTTP calls to MockAPI.
- `employee.store.ts` uses NgRx Signal Store and `rxMethod` for centralized employee/country state, loading, and error handling.
- `models.ts` contains the shared domain types.

## API

Base URL: `https://669b3f09276e45187d34eb4e.mockapi.io/api/v1`

- `GET /employee`
- `POST /employee`
- `PUT /employee/:id`
- `DELETE /employee/:id`
- `GET /country`

## Validate

```bash
npm run build
npm test -- --watch=false
```

The app intentionally keeps the UI dependency-light while using Angular standalone components, reactive forms, and NgRx Signals for predictable updates.
