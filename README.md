# VoIP Project

A simple VoIP web application with a React frontend and an Express + MySQL backend. The frontend uses Material UI and `jssip` for SIP/WebRTC calling; the backend exposes a small REST API for authentication and user lookup.

## Tech Stack

**Frontend** (`frontend/voip-frontend/`)
- React 19 (Create React App / `react-scripts`)
- React Router 7
- Material UI 9 (`@mui/material`, `@mui/icons-material`)
- Axios for HTTP
- jssip for SIP signaling

**Backend** (`backend/`)
- Node.js + Express 5
- MySQL (`mysql` driver)
- `jsonwebtoken` for JWT auth
- `cors`, `body-parser`

## Project Structure

```
voip-project/
├── backend/
│   ├── server.js          # Express server, /login and /users routes
│   └── package.json
└── frontend/
    └── voip-frontend/
        ├── public/
        └── src/
            ├── api/
            │   └── auth.js        # Axios login call
            ├── components/
            │   ├── common/        # StatCard
            │   └── layout/        # Layout, Sidebar, Topbar
            ├── pages/
            │   ├── Login.js
            │   ├── Dashboard.js
            │   ├── Call.js
            │   ├── CallPanel.js
            │   └── Leads.jsx
            ├── routes/
            │   └── AppRoutes.jsx
            ├── App.jsx
            └── index.js
```

## Prerequisites

- Node.js 18+ and npm
- MySQL running locally on the default port

## Database Setup

The backend expects a MySQL database named `voip_db` with a `users` table.

```sql
CREATE DATABASE voip_db;
USE voip_db;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(100) NOT NULL,
  password VARCHAR(255) NOT NULL,
  status VARCHAR(50) DEFAULT 'offline'
);
```

DB credentials are currently hard-coded in [backend/server.js](backend/server.js) (`host: localhost`, `user: root`, `password: 1234`, `database: voip_db`). Update them to match your environment, or move them to environment variables.

## Running the App

### Backend

```bash
cd backend
npm install
node server.js
```

Server listens on `http://0.0.0.0:5000`.

API routes:
- `POST /login` — body `{ username, password }`, returns `{ success, token, user }`
- `GET  /users` — returns list of `{ username, status }`

### Frontend

```bash
cd frontend/voip-frontend
npm install
npm start
```

Dev server runs on `http://localhost:3000`.

The frontend currently points to `http://192.168.56.1:5000` for the login API in [src/api/auth.js](frontend/voip-frontend/src/api/auth.js#L4). Change that URL to match wherever your backend is running (e.g. `http://localhost:5000`).

## Routes (Frontend)

| Path         | Page      |
| ------------ | --------- |
| `/`          | Login     |
| `/dashboard` | Dashboard |
| `/call`      | Call      |

## Known Issues / TODO

- DB credentials and JWT secret are hard-coded — move to `.env`.
- Passwords are stored in plain text and compared directly in SQL — hash with bcrypt and use parameterized auth.
- Backend API base URL is hard-coded in the frontend — make it configurable via `REACT_APP_API_URL`.
- `node_modules/` is currently tracked in git — add it to `.gitignore`.

## License

ISC (backend `package.json` default). Update as needed.
