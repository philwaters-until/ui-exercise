# UI Exercise

A full-stack application with a React frontend and Express backend.

## Prerequisites

- Node.js (v18 or higher recommended)
- npm

## Setup

This project uses npm workspaces. Install all dependencies (for both backend and frontend) from the root:

```bash
npm install
```

This will install dependencies for all workspaces (backend and frontend) in a single command.

## Running the Application

### Running Both Services

You'll need to run the backend and frontend in separate terminal windows/tabs.

#### Terminal 1 - Backend
```bash
npm run start:backend
```

The backend API will be available at `http://localhost:3001`

#### Terminal 2 - Frontend
```bash
npm run start:frontend
```

The frontend application will be available at `http://localhost:3000` and should automatically open in your browser.

## Project Structure

```
.
├── backend/
│   ├── src/
│   │   └── server.ts          # Express API server
│   └── package.json           # Backend workspace dependencies
├── frontend/
│   ├── src/
│   │   ├── api.ts             # API client functions
│   │   ├── types.ts           # TypeScript type definitions
│   │   ├── App.tsx            # Main React component
│   │   └── index.tsx          # React entry point
│   ├── index.html             # HTML template
│   ├── vite.config.ts         # Vite configuration
│   └── package.json           # Frontend workspace dependencies
└── package.json               # Root package.json with workspace configuration
```

## API Endpoints

- `GET /projects` - Fetch all projects
- `POST /projects/:id/favourite` - Toggle favourite status for a project

## The Scenario

The company requires a dashboard where users can browse internal “Projects”:
Frontend Tasks

1.	Create a React UI that shows a list of projects:
    id, name, description, favourite: boolean

2.	Add:
    a.  A search input (filters by project name)
    b.	A toggle button on each project to mark/unmark favourite

3.	Fetch project data from a backend API.

4.	Show loading + error states.

Optional stretch goals:

* Extract reusable UI components (ProjectCard, SearchBar, API client)
*	Add optimistic updates
*	Add sorting (e.g., favourites first)
