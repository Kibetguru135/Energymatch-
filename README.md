# EnergyMatch — Smart Task Manager

A full-stack productivity web application that recommends tasks based on your current mental energy level instead of just time or priority.

---

## What is EnergyMatch?

EnergyMatch solves a common problem — most task managers ignore how you actually feel. This app lets you select your current energy level (Low, Normal, or High Focus) and automatically recommends the most relevant task for that moment using an oldest-first matching algorithm.

---

## Features

- Energy-aware task matching — Quick, Medium, Deep Focus tiers
- Dashboard with live charts and analytics
- Calendar with date-based task scheduling
- Built-in games — Tic-Tac-Toe, Word Cipher, Memory Match, Math Sprint
- User authentication with JWT and bcrypt
- Light and dark theme toggle
- Full localStorage fallback

---

## Project Structure
```
energymatch/
├── energymatch-frontend/    ← React 18 + Vite (User Interface)
│   ├── src/
│   │   ├── components/      ← All page components
│   │   ├── styles/          ← CSS files
│   │   ├── api.js           ← Axios API calls
│   │   └── App.jsx          ← Root component
│   └── package.json
│
├── energymatch-backend/     ← Node.js + Express (API Server)
│   ├── controllers/         ← Business logic
│   ├── models/              ← MongoDB schemas
│   ├── routes/              ← API endpoints
│   ├── middleware/          ← Auth and error handling
│   ├── config/              ← Database connection
│   └── server.js            ← Entry point
│
└── README.md
```

---

## Requirements

Before running the project install these on your computer:

- **Node.js** — https://nodejs.org (download LTS version)
- **MongoDB Community Server** — https://www.mongodb.com/try/download/community

---

## How to Run Locally

### Step 1 — Clone the repository
```bash
git clone https://github.com/Kibetguru135/energymatch.git
cd energymatch
```

---

### Step 2 — Set up the Backend

Open a terminal and navigate to the backend folder:
```bash
cd energymatch-backend
```

Install dependencies:
```bash
npm install
```

Create a file called `.env` inside the `energymatch-backend` folder and paste this:
```
MONGO_URI=mongodb://localhost:27017/energymatch
JWT_SECRET=energymatch_super_secret_key_2024
JWT_EXPIRES_IN=7d
FRONTEND_URL=http://localhost:5173
PORT=5000
```

Start the backend server:
```bash
npm run dev
```

You should see:
```
✅  Server running on http://localhost:5000
✅  MongoDB connected: localhost
```

---

### Step 3 — Set up the Frontend

Open a **second terminal** and navigate to the frontend folder:
```bash
cd energymatch-frontend
```

Install dependencies:
```bash
npm install
```

Create a file called `.env` inside the `energymatch-frontend` folder and paste this:
```
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:
```bash
npm run dev
```

You should see:
```
Local: http://localhost:5173
```

---

### Step 4 — Open the app

Open your browser and go to:
```
http://localhost:5173
```

You will see the EnergyMatch login screen. Register a new account and start using the app.

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Create new account |
| POST | /api/auth/login | Sign in |
| POST | /api/auth/logout | Sign out |
| GET | /api/tasks | Get all tasks |
| POST | /api/tasks | Create task |
| PUT | /api/tasks/:id | Update task |
| DELETE | /api/tasks/:id | Delete task |
| GET | /api/analytics | Get productivity stats |
| GET | /api/users/me | Get current user |
| PUT | /api/users/me | Update profile |

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite, Chart.js, Axios, CSS Variables |
| Backend | Node.js, Express.js, JWT, bcryptjs, cookie-parser |
| Database | MongoDB, Mongoose ODM |
| Backend Hosting | Render.com |
| Version Control | GitHub |

---

## Backend API (Live)

The backend is deployed and running at:
```
https://energymatch-backend.onrender.com/api/health
```

Note: The free tier sleeps after 15 minutes of inactivity. The first request may take 30-50 seconds to wake up.

---

## Author

**Kibetguru135**  
project for csc 227
```

---

Save the file with `Ctrl + S` then run:
```
git add .
git commit -m "Add complete README with setup instructions"
git push origin main