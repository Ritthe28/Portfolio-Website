# Rohit Ritthe’s portfolio

A React and Vite portfolio with an Express API. Sign in at `/admin` to publish, edit, or delete projects, work experience, achievements, and certificates. Visitors see the published entries as soon as they load or refresh the portfolio. The bio, profile photo, social links, and contact form are configured in the React components.

## Run locally

Use Node.js 24. The `client` and `server` directories each have their own `package.json` and `package-lock.json`.

### Backend

From the repository root, open PowerShell and run the following commands.

```powershell
cd server
npm ci
if (!(Test-Path .env)) { Copy-Item .env.example .env }
npm run admin:credentials -- --configure
```

- Set `MONGODB_URI` in `server/.env`. The example points to a local MongoDB instance. For Atlas, include the database name in the connection string. If you used a root `.env` before the split, transfer its server settings to `server/.env`. [MongoDB Atlas connection guide](https://www.mongodb.com/docs/atlas/connect-to-database-deployment/)
- Save the generated admin password in your password manager. The setup command writes `ADMIN_PASSWORD_HASH` to `server/.env`. If you already have a valid hash and password, use your existing password.
- Set `CLOUDINARY_URL` in `server/.env` for uploads. The dashboard accepts JPG, PNG, WebP, and PDF files up to 4 MB. On a free account, enable **Allow delivery of PDF and ZIP files** in the Cloudinary product environment’s Security settings. [Cloudinary delivery settings](https://cloudinary.com/documentation/image_delivery_options)

Run `npx nodemon index.js` in `server`. Express loads `server/.env` at startup. Check the API at <http://127.0.0.1:3001/api/entries>. Use `npm start` to run Express without watch mode.

### Frontend

Open a second terminal at the repository root.

```powershell
cd client
npm ci
npm run dev
```

Open the URL printed by Vite, usually `http://localhost:5173`. Visit `/admin` on that URL to sign in. Vite forwards `/api` requests to Express on port `3001`. If you change `PORT` in `server/.env`, set `PORTFOLIO_API_TARGET` in `client/.env` to the corresponding URL, such as `http://127.0.0.1:3002`. After installing both packages, you can also use `npm run dev:server` and `npm run dev:client` in two terminals at the repository root. [Vite proxy configuration](https://vite.dev/config/server-options#server-proxy)

To use a deployed Express backend with Vite, set `PORTFOLIO_API_TARGET=https://your-backend.example.com` in `client/.env` and restart Vite. Use the backend's base URL without `/api`. The client keeps sending requests to `/api` on its own origin so the admin session cookie works through the proxy. The same proxy is used by `npm run preview`. [Vite proxy configuration](https://vite.dev/config/server-options#server-proxy) · [Vite preview proxy](https://vite.dev/config/preview-options#preview-proxy)

The first request for portfolio entries imports the existing projects, work experience, and certificates into MongoDB. Their attachments are served from `client/public/portfolio`. New attachments uploaded through the dashboard are stored in Cloudinary. If `MONGODB_URI` is unset, the API serves the original entries and admin sign-in requires setup.

## Deploy to the existing Vercel project

- Use the repository root and Node.js **24.x**. `vercel.json` installs both packages, builds the frontend into `client/dist`, and routes `/api` through `api/portfolio.js` on the same domain as `/admin`. [Vite on Vercel](https://vercel.com/docs/frameworks/frontend/vite) · [Vercel project configuration](https://vercel.com/docs/project-configuration/vercel-json)
- Set `MONGODB_URI`, `ADMIN_PASSWORD_HASH`, and `CLOUDINARY_URL` in the project’s **Production** environment. Use an Atlas database and credentials that the Vercel function can reach. Configure separate values if you want a preview environment for testing. [Vercel environment variables](https://vercel.com/docs/environment-variables) · [Atlas network access](https://www.mongodb.com/docs/atlas/security/ip-access-list/)
- Redeploy, visit `/admin`, and sign in with the generated password. Files attached to a published entry are publicly viewable from the portfolio.

For a frontend-only Vercel project, set **Settings → Build and Deployment → Root Directory** to `client`. `client/vercel.json` installs and builds from that directory, serves `/admin` from `index.html`, and forwards `/api` to `https://portfolieserver.vercel.app`. If the backend domain changes, update the rewrite destination in `client/vercel.json`. [Vercel external rewrites](https://vercel.com/docs/routing/rewrites#rewrites-to-external-origins)

For a backend-only Vercel project, set **Settings → Build and Deployment → Root Directory** to `server`. Disable any custom Build Command and Output Directory overrides. `server/vercel.json` selects Express and installs from `server/package-lock.json`. Set the three backend environment variables on that project. After deployment, check `https://your-backend.example.com/api/entries` and use the backend's base URL in `client/.env`. [Express on Vercel](https://vercel.com/docs/frameworks/backend/express) · [Vercel root directory](https://vercel.com/docs/builds/configure-a-build#root-directory)

## Code layout

- `client/src/component/` renders the public sections. `client/src/admin/` contains the sign-in, dashboard, and editor. Both use Tailwind CSS.
- `server/index.js` starts Express directly. `server/app.js` exports the app for both Node and Vercel.
- `server/routes/` defines the API endpoints. `server/controllers/` handles authentication and portfolio changes.
- `server/models/` holds the MongoDB schemas. `server/services/` handles password hashing and Cloudinary.
- `server/config/database.js` reuses the MongoDB connection and imports the starting entries.

Run `npm run lint` to check the code or `npm run build` to verify the production bundle.
