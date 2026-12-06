# Penn State NSBE Website

## View the frontend locally

You need [Node.js](https://nodejs.org/) and npm installed.

1. From the repository root, install the frontend dependencies:

   ```bash
   cd Frontend/scholarship-scraper
   npm install
   ```

   You only need to install dependencies the first time, or after they change.

2. Start the development server:

   ```bash
   npm run dev
   ```

3. Open **http://localhost:3000** in your browser to see the website.

Keep the terminal running while you use the site. Press `Ctrl+C` in that
terminal to stop the server.

### Other pages

With the development server running, open any of these routes:

- `/about`
- `/membership`
- `/events`
- `/scholarships`
- `/gallery`
- `/donate`
- `/contact`

For example, the events page is at http://localhost:3000/events.

### If port 3000 is already in use

Stop the other server, or start this one on port 3001:

```bash
PORT=3001 npm run dev
```

Then open http://localhost:3001.

## Run the backend locally

The frontend's scholarships page calls the Flask backend through its own
`/api/scholarships` route. To see real data locally, run the backend too:

```bash
cd Backend
python3 -m venv venv && source venv/bin/activate
pip install -r requirements.txt
flask --app api.index run --port 8000
```

The frontend looks for the backend at `http://localhost:8000` unless
`BACKEND_URL` is set. `MONGO_URI` is optional: without it the backend still
starts, and only `/api/members` and `/api/points` return 503. See the
`.env.example` file in each folder.

## Deploy to Vercel

The site is two Vercel projects from this one repo.

| Project | Root Directory | Environment variables |
|---|---|---|
| Backend | `Backend` | `MONGO_URI` (optional), `FRONTEND_URL` (the frontend's URL) |
| Frontend | `Frontend/scholarship-scraper` | `BACKEND_URL` (the backend's URL) |

1. Deploy the backend first and copy its URL. Opening that URL should show
   `{"message": "Welcome to the NSBE Backend!"}`.
2. Deploy the frontend with `BACKEND_URL` set to that URL.
3. Check `<frontend URL>/api/scholarships` returns scholarship data.

Changing an environment variable only takes effect after a redeploy.
