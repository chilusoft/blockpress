# Blockpress

**Repository:** https://github.com/chilusoft/blockpress

Standalone block-based CMS extracted from the TrustStar site content system. Think **WordPress architecture** with a modern React stack:

| WordPress | Blockpress |
|-----------|------------|
| Public theme | React public site (`/`, `/about`, `/articles`, …) |
| wp-admin | React admin dashboard (`/admin`) |
| REST API | Django REST API (`/api/cms/…`) |
| Posts & pages | Articles, pages (JSON block content) |
| Media library | Uploads with admin media manager |
| Comments/forms | Contact inquiries inbox |

## Features

- **Block editor** — sections, grid rows, resizable columns, rich text (TipTap)
- **Live page preview** in admin while editing
- **Articles** with visual editor and public article pages
- **Podcasts**, **media library**, **contact inquiries**
- **JWT auth** for admin (staff users)
- **PostgreSQL** storage

## Quick start

### 1. Database

```bash
cd blockpress
docker compose up -d
```

Postgres runs on **port 5435** (`blockpress` / `blockpress`).

### 2. Backend

```bash
cd backend
python3 -m venv venv && source venv/bin/activate
pip install -r requirements.txt
python manage.py migrate
python manage.py seed_site
python manage.py runserver 127.0.0.1:8002
```

Demo admin: **`admin@blockpress.local`** / **`admin1234`**

### 3. Frontend

```bash
cd frontend
npm install
npm run dev
```

- **Public site:** http://127.0.0.1:5180/
- **Admin:** http://127.0.0.1:5180/admin/login

## Project layout

```
blockpress/
├── backend/                 # Django REST API (cms app only)
│   ├── blockpress/          # project settings
│   └── cms/                 # models, views, admin API
├── frontend/                # React (public + admin SPA)
│   └── src/
│       ├── admin/           # dashboard pages
│       ├── public/          # theme / public routes
│       ├── components/cms/  # block editor + renderer
│       └── services/        # API clients
└── docker-compose.yml
```

## API (public)

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/cms/pages/` | Published pages list |
| GET | `/api/cms/pages/:slug/` | Page content |
| GET | `/api/cms/articles/` | Published articles |
| POST | `/api/cms/inquiries/` | Contact form |

Admin endpoints under `/api/cms/admin/…` require `Authorization: Bearer <token>`.

## Origin

Extracted from [TrustStar](https://github.com/chilusoft/truststar) (`/home/chilusoft/tsar`). TrustStar-specific concepts (passports, institutions, document signing) were removed. Page slugs are free-form instead of fixed marketing routes.

## License

Same as the parent TrustStar project.
