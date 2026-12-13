# ApplyTrack: Job Application Tracker

Students applying to many companies lose track of statuses and deadlines. ApplyTrack keeps them in one place.

## Features
- Add, view, edit and delete applications
- Filter by status with live counts, and search by company or role
- Applications with the nearest deadline appear first; those without one appear last
- Validation on the client and server, with readable error messages

## Tech stack
MongoDB Atlas, Express 5, React 19 (Vite), Node.js, Mongoose

## Architecture
React UI -> `/api` (Vite proxy) -> Express routes -> Mongoose model -> MongoDB

| Method | Route | Purpose |
|---|---|---|
| GET | /api/applications | List |
| POST | /api/applications | Create |
| PUT | /api/applications/:id | Update |
| DELETE | /api/applications/:id | Delete |

## Setup
Needs Node.js 20.19+ and MongoDB (local or Atlas).

```bash
cd server
npm install
cp .env.example .env   # Windows: copy .env.example .env, then set MONGODB_URI
npm run dev
```
In a second terminal:
```bash
cd client
npm install
npm run dev            # open http://localhost:5173
```

## Testing
`cd server && npm test` runs 5 tests: missing fields, invalid status, invalid link, broken JSON and invalid id.

Upgraded Mongoose to version 9 to address `npm audit` warnings.

## Screenshots
<img width="1916" height="957" alt="home" src="https://github.com/user-attachments/assets/8cf9d6a0-5a63-4d13-b86b-66f9f3c4008a" />
<img width="1910" height="961" alt="edit" src="https://github.com/user-attachments/assets/cdc054de-55fc-4142-8d3a-8ab4c314ca52" />

## AI development experience
I used Code0 (CodeZero) in VS Code with GitHub Copilot as the provider.

| Task | How Code0 helped | What I verified | Outcome |
|---|---|---|---|
| Understanding the app | Traced data from the form to MongoDB | Compared the explanation with App.jsx, api.js and app.js | It matched the code |
| Sorting by deadline | Changed App.jsx to show nearest deadlines first | Added entries with and without deadlines | Nearest appeared first, undated last |
| Validation tests | Added tests for invalid status and link | Ran `npm test` | All 5 tests passed |
Base code was drafted with help from Claude.

## Known limitations
- No login: all users share one list
- No pagination; filtering and sorting happen in the browser
- Automated tests do not cover database operations or the UI
- The server uses public DNS servers (8.8.8.8, 1.1.1.1) to resolve the Atlas address
