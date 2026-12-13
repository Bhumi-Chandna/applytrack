# ApplyTrack: Job Application Tracker

Students applying to many companies lose track of statuses and deadlines. ApplyTrack keeps them in one place.

## Features
- Add, view, edit and delete applications
- Filter by status with live counts, and search by company or role
- Validation on the client and server, with readable error messages

## Tech stack
MongoDB, Express 5, React 19 (Vite), Node.js, Mongoose

## Architecture
React UI -> `/api` (Vite proxy) -> Express routes -> Mongoose model -> MongoDB

| Method | Route | Purpose |
|---|---|---|
| GET | /api/applications | List |
| POST | /api/applications | Create |
| PUT | /api/applications/:id | Update |
| DELETE | /api/applications/:id | Delete |

## Setup
Needs Node.js 20.6+ and MongoDB (local or Atlas).

```bash
cd server
npm install
cp .env.example .env   # set MONGODB_URI
npm run dev
```
In a second terminal:
```bash
cd client
npm install
npm run dev            # open http://localhost:5173
```

## Testing
`cd server && npm test` checks invalid input, broken JSON and invalid ids.
Manual checks: add, edit, delete, filter, search, refresh the page, stop the server.

## Screenshots
TODO: add images to `screenshots/`

## AI development experience
TODO: record 3–5 Code0 tasks.

| Task | How Code0 helped | What I verified | Outcome |
|---|---|---|---|
| | | | |

Base code was drafted with help from Claude.

## Known limitations
- No login: all users share one list
- No pagination; filtering happens in the browser
- Automated tests do not cover database operations or the UI
