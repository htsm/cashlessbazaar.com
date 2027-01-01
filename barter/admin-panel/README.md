# Barter Admin Panel

The admin panel is a standalone Vite application. It has its own dependencies,
source tree, and development server and does not run inside `barter-frontend`.

## Development

```sh
npm install
Copy-Item .env.example .env
npm run dev
```

The panel runs at `http://localhost:5174` and uses the API at
`http://localhost:5000/api` by default. Change `VITE_API_BASE_URL` and
`VITE_SITE_URL` in `.env` to match your local or deployed services.
The backend's `ADMIN_CLIENT_URL` setting must match the admin panel origin so
credentialed API requests pass CORS checks.

Admin sign-in uses an email and password from the backend's `admins` table. To
create or update the seeded admin, set `SEED_ADMIN_EMAIL` and
`SEED_ADMIN_PASSWORD` in the backend `.env` file, then run `npm run seed:admin`
from `barter-backend`. `SEED_ADMIN_MOBILE` is optional.

Admin pages keep their `/admin/...` routes. Configure the web server hosting this
app to serve `index.html` for those paths so browser refreshes work.

Run `npm run build` to create the production app in `dist`.
