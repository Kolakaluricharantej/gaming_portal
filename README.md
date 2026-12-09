# ArenaX Gaming Tournament Portal

ArenaX is a full stack gaming tournament portal built with React and Next.js,
Express, MongoDB/Mongoose, and Socket.io. It supports player registration,
tournaments, teams, matches, leaderboards, wallets, and admin tools.

## Local development

Create `backend/src/.env`:

```env
PORT=5000
MONGO_URL=mongodb+srv://<user>:<password>@<cluster>/<database>?retryWrites=true&w=majority
JWT_SECRET=<long-random-secret>
CLIENT_ORIGIN=http://localhost:3000
```

Use an Atlas URI above, or start the included local MongoDB service with
`docker compose up -d` and set `MONGO_URL=mongodb://localhost:27017/arenax`.

Run the backend from `backend/src`:

```bash
npm install
npm run dev
```

Create `frontend/.env.local` with:

```env
BACKEND_URL=http://localhost:5000
```

Run the frontend from `frontend`:

```bash
npm install
npm run dev
```

The frontend uses React components in the Next.js app router and calls the
Express API for authentication and tournament data. Passwords are hashed on
the backend before storage. The backend sends the JWT as an HTTP-only cookie,
and the app retrieves the current profile from the API when it opens.

## Deployment

1. Create a MongoDB Atlas database and allow network access from the backend
   host. Set `MONGO_URL` and a unique `JWT_SECRET` in the backend host's secret
   settings.
2. Deploy `backend/src` as a Node service. Set `CLIENT_ORIGIN` to the deployed
   frontend's HTTPS origin. The service reads its assigned `PORT`.
3. Deploy `frontend` as a Next.js app and set `BACKEND_URL` to the backend's
   HTTPS origin before building. Next.js proxies API and Socket.IO requests to
   Express. Set `CLIENT_ORIGIN` on Render to the Vercel app origin; browser
   connections reach Express through the proxy, and auth cookies remain
   first-party.
4. Confirm CORS permits the deployed frontend origin, then check registration,
   login, tournaments, live socket updates, and admin access.

Deployment requires Atlas and hosting provider accounts and credentials, which
are not included in this repository.
