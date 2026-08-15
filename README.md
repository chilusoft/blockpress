# Blockpress

**Repository:** https://github.com/chilusoft/blockpress

Standalone block-based CMS with a WordPress-style architecture: public site, admin dashboard, REST API, pages, articles, media, and contact forms.

| WordPress | Blockpress |
|-----------|------------|
| Public theme | React public site (`/`, `/about`, `/articles`, …) |
| wp-admin | Admin dashboard (`/admin`) |
| REST API | Django REST API (`/api/cms/…`) |
| Posts & pages | Articles + block-based pages |
| Media library | Admin media uploads |
| Contact forms | Inquiries inbox |

## Install Blockpress

**New to Blockpress?** Start here:

1. **[INSTALL.md](INSTALL.md)** — full installation guide  
2. **[readme.html](readme.html)** — same guide in your browser  
3. **`install.sh`** — automated setup (like WordPress’s famous 5-minute install)

```bash
git clone https://github.com/chilusoft/blockpress.git
cd blockpress
chmod +x install.sh start.sh
./install.sh
./start.sh
```

**Download a bundle:** [GitHub Releases](https://github.com/chilusoft/blockpress/releases) — unzip, then run `./install.sh`.

Default admin after install: **`admin@blockpress.local`** / **`admin1234`**

## Features

- Block editor — sections, grid rows, resizable columns, TipTap rich text
- Live page preview in admin
- Articles, podcasts, media library, contact inquiries
- JWT auth for staff users
- PostgreSQL storage

## Project layout

```
blockpress/
├── install.sh           # Automated installer
├── start.sh             # Start backend + frontend locally
├── INSTALL.md           # Installation guide
├── readme.html          # Browser-friendly install guide
├── backend/             # Django REST API
├── frontend/            # React admin + public site
└── docker-compose.yml   # PostgreSQL
```

## API (public)

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/cms/pages/` | Published pages |
| GET | `/api/cms/pages/:slug/` | Page content |
| GET | `/api/cms/articles/` | Published articles |
| POST | `/api/cms/inquiries/` | Contact form |

Admin endpoints under `/api/cms/admin/…` require `Authorization: Bearer <token>`.

## Build a release bundle

```bash
chmod +x scripts/build-release.sh
./scripts/build-release.sh 0.1.0
# Creates dist/blockpress-0.1.0.zip
```

## License

[MIT](LICENSE)
