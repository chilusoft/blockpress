# Installing Blockpress

Blockpress is a standalone block-based CMS. This guide follows the same idea as the [WordPress “Famous 5-Minute Install”](https://wordpress.org/support/article/how-to-install-wordpress/) — check requirements, configure, run the installer, sign in.

---

## 1. Before you install

You need:

| Requirement | Version | Notes |
|-------------|---------|--------|
| **Docker** | recent | Runs PostgreSQL (recommended) |
| **Python** | 3.10+ | Django API |
| **Node.js** | 18+ | React admin + public site |
| **npm** | 9+ | Frontend dependencies |

Optional: use your own PostgreSQL server instead of Docker (see [Configuration](#4-configuration)).

---

## 2. Get Blockpress

**From GitHub**

```bash
git clone https://github.com/chilusoft/blockpress.git
cd blockpress
```

**From a release bundle**

Download `blockpress-x.y.z.zip` from [Releases](https://github.com/chilusoft/blockpress/releases), unzip, and `cd` into the folder.

---

## 3. Famous 5-minute install (automated)

From the Blockpress root directory:

```bash
chmod +x install.sh
./install.sh
```

The installer will:

1. Check Docker, Python, and Node
2. Copy `backend/.env.example` → `backend/.env` and `frontend/.env.example` → `frontend/.env` (if missing)
3. Start PostgreSQL (`docker compose up -d`)
4. Create a Python virtualenv, install dependencies, run migrations
5. Seed demo pages and an admin user
6. Install frontend npm packages

When it finishes, start the app:

```bash
./start.sh
```

Then open:

| URL | Purpose |
|-----|---------|
| http://127.0.0.1:5180/ | Public site |
| http://127.0.0.1:5180/admin/login | Admin dashboard |

**Default admin login** (change after first login):

- Email: `admin@blockpress.local`
- Password: `admin1234`

---

## 4. Configuration

### Backend (`backend/.env`)

Copy from `backend/.env.example`:

```bash
cp backend/.env.example backend/.env
```

| Variable | Description |
|----------|-------------|
| `DJANGO_SECRET_KEY` | Random secret for production |
| `POSTGRES_*` | Database connection |
| `CORS_ALLOWED_ORIGINS` | Frontend URLs allowed to call the API |

### Frontend (`frontend/.env`)

```bash
cp frontend/.env.example frontend/.env
```

| Variable | Description |
|----------|-------------|
| `VITE_API_BASE_URL` | Backend API base URL (default `http://127.0.0.1:8002/api`) |

### Custom admin user

```bash
cd backend
source venv/bin/activate
python manage.py seed_site --email you@example.com --password 'your-secure-password' --flush
```

---

## 5. Manual install (step by step)

If you prefer not to use `install.sh`:

### 5.1 Database

```bash
docker compose up -d
```

Postgres listens on **port 5435** by default (`blockpress` / `blockpress`).

### 5.2 Backend

```bash
cd backend
python3 -m venv venv
source venv/bin/activate   # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env       # edit if needed
python manage.py migrate
python manage.py seed_site
python manage.py runserver 127.0.0.1:8002
```

### 5.3 Frontend

In a second terminal:

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

---

## 6. Production checklist

1. Set `DJANGO_DEBUG=False` and a strong `DJANGO_SECRET_KEY`
2. Point `VITE_API_BASE_URL` at your public API URL before `npm run build`
3. Serve `frontend/dist/` with nginx (or similar) and proxy `/api/` to Gunicorn/uWSGI
4. Use a managed PostgreSQL instance or hardened Docker volume backups
5. Change the default admin password immediately
6. Configure HTTPS and update `CORS_ALLOWED_ORIGINS`

---

## 7. Troubleshooting

**Port already in use**

- Postgres: change `5435:5432` in `docker-compose.yml` and `POSTGRES_PORT` in `backend/.env`
- API: use another port, e.g. `runserver 127.0.0.1:8003`, and update `VITE_API_BASE_URL`
- Frontend: `npm run dev -- --port 5181`

**Database connection refused**

```bash
docker compose ps
docker compose logs db
```

**Admin login fails**

Re-seed the admin user:

```bash
cd backend && source venv/bin/activate
python manage.py seed_site --flush
```

**Blank public pages**

Ensure pages are published in **Admin → Pages**, and that the backend is running on the URL in `frontend/.env`.

---

## 8. What’s next?

- **Admin → Pages** — block editor with live preview
- **Admin → Articles** — blog-style content
- **Admin → Media** — upload images and files
- **Admin → Inquiries** — messages from the contact form

For architecture and API reference, see [README.md](README.md).
