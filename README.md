# Task Management Dashboard

A clean task management app built with Next.js App Router, TypeScript, Tailwind CSS, and shadcn/ui-style components. It uses mock authentication and local persistence, so the full CRUD flow works without a backend.

## Tech Stack

- Next.js 16 with the App Router
- TypeScript
- Tailwind CSS v4
- shadcn/ui-style reusable components
- Local JSON seed data with `localStorage` persistence

## Features

- Mock login page
- Login redirect to dashboard
- Login state stored in `localStorage`
- Task list shown in table format on desktop and card format on mobile
- Create task in a modal
- Edit task
- Delete task
- Change task status
- Search by title
- Filter by status
- Sort by due date
- Responsive layout
- Dark mode
- Pagination
- Table / Board toggle

## Screenshots

### Login

![Login preview](./public/screenshots/login-preview.png)

### Dashboard

![Dashboard preview](./public/screenshots/dashboard-preview.png)
![Dashboard preview](./public/screenshots/dashboard-preview2.png)

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the development server:

   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000)

4. Use any email and password to log in.

## Validation

- `npm run lint`
- `npm run build`

Both commands pass in this workspace.

## Design Decisions

- Authentication is mocked to keep the app focused on frontend behavior and route flow.
- Tasks are seeded from `src/data/mock-tasks.json` and then persisted in `localStorage` so the dashboard works without a real backend.
- The dashboard uses a simple structure: header, filter controls, and one task list surface.
- Desktop users get a table layout for quick scanning, while mobile users get stacked cards for readability.
- A normalization layer in storage keeps older saved task data from breaking if the browser still has an earlier shape cached.

## Folder Structure

```text
src
|-- app
|   |-- dashboard
|   |   `-- page.tsx
|   |-- login
|   |   `-- page.tsx
|   |-- globals.css
|   |-- layout.tsx
|   `-- page.tsx
|-- components
|   |-- providers
|   |-- ui
|   |-- dashboard-client.tsx
|   |-- dashboard-shell.tsx
|   |-- login-form.tsx
|   |-- status-badge.tsx
|   |-- task-board.tsx
|   |-- task-form-dialog.tsx
|   |-- task-list.tsx
|   `-- theme-toggle.tsx
|-- data
|   `-- mock-tasks.json
|-- lib
|   |-- auth.ts
|   |-- task-storage.ts
|   `-- utils.ts
`-- types
    `-- task.ts
```

## Notes

- The preview images above show the dark mode presentation of the app.
- No backend or database is required for this demo.
