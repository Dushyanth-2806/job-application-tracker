# Job Application Tracker (MERN)

Animated pipeline board: drag application cards between stages, see your funnel fill in, and get nudged about stale applications.

## Run it

**1. Backend**
```bash
cd server
cp .env.example .env      # edit MONGO_URI if you use Atlas
npm install
npm run dev               # http://localhost:5000
```

**2. Frontend** (new terminal)
```bash
cd client
npm install
npm run dev               # http://localhost:5173
```

MongoDB must be running locally (or paste an Atlas connection string into `server/.env`).

## Features
- Add / edit / delete applications (company, role, date, status, notes)
- Drag cards between stages (Applied, Interview Scheduled, Interviewed, Offer, Rejected)
- Animated funnel summary of your pipeline
- Search by company or role
- "Stale" flag on applications untouched for 7+ days (except Offer/Rejected)

## API
| Method | Route | Purpose |
|---|---|---|
| GET | /api/applications | list |
| POST | /api/applications | create |
| PUT | /api/applications/:id | update |
| DELETE | /api/applications/:id | delete |

To point the client at another server, set `VITE_API_URL` in `client/.env`.
