# JobTrail
A MERN app for tracking job applications, so you know where you applied and what happened next.

## Features
- Add, edit and delete applications
- Update status (Applied, Interview, Offer, Rejected) from the list
- Filter by status with live counts, and search by company or role
- Validation in the browser and on the server, with readable error messages

## Technologies
MongoDB, Mongoose, Express 5, Node.js, React, Vite; `node:test` and Supertest for testing.

## Architecture
React UI → `client/src/api.js` → Express routes → Mongoose model → MongoDB

- `server/src`: `server.js` (startup), `app.js` (middleware, errors), `routes.js` (API), `Application.js` (schema)
- `client/src`: `App.jsx` (state), `api.js` (HTTP), `components/` (form, list)

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/applications?status=&search=` | List |
| POST | `/api/applications` | Create |
| PATCH | `/api/applications/:id` | Update |
| DELETE | `/api/applications/:id` | Delete |

## Setup and run
Needs Node.js 22+ and MongoDB (local or Atlas).

    cd server && npm install && cp .env.example .env && npm run dev
    # second terminal
    cd client && npm install && npm run dev

Open http://localhost:5173. Set `MONGO_URI` in `server/.env` to use Atlas.

## Tests
With MongoDB running: `cd server && npm test`. This **drops** the `jobtrail_test` database (or the one in `TEST_MONGO_URI`).

## Screenshots
_Add screenshots of the list, the form and an error state._

## Known limitations
- No authentication: everyone using the server shares one list
- No pagination; the UI loads everything and filters in the browser (the API's filters are for other clients)
- No automated UI tests
- The development proxy is the only client–API wiring; production hosting is not configured

## AI development experience
The initial code was generated with Claude. Code0 activities:

_To be completed after using Code0. For each task: what I asked, how it helped, what I verified, outcome._
