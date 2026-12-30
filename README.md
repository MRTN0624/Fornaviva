**English** | [Español](README.es.md)

# 🍕 Fornaviva

## Project status

🚧 **Fornaviva v1.2.0 — Under development**

The official demo reflects ongoing development of version 1.2.0 rather than a new stable release. The latest stable release remains [v1.1.0](https://github.com/MRTN0624/Fornaviva/releases/tag/v1.1.0).

[Official demo](https://fornaviva.vercel.app)

## Description

Full-stack application for a fictional Italian pizzeria: menu, opening hours, allergens, services, FAQs, history and a conversational assistant with simulated reservations. This is a portfolio project, not a real restaurant. The redesigned website uses AI-generated photographs.

## Changes under development

- Mediterranean Frutiger Aero-inspired design, WebP images and redesigned chatbot.
- Immediately available assistant launcher, response indicator, message formatting and reservation progress.
- Optional Gemini integration with deterministic fallback and distinct error notices.
- React and FastAPI hosted on Vercel under the same origin.

## Architecture

The React/Vite frontend calls the FastAPI REST API. `vercel.json` defines services and routes `/api/*`, `/docs`, `/redoc` and `/openapi.json` to the backend. Restaurant data is stored in JSON; the frontend has local copies. Reservations are simulated and not stored. Gemini is the only integrated generative provider. Its key remains on the backend.

The Gemini budget is per process: 10 requests per minute and 100 per 24 hours, with a 60-second cooldown after applicable failures. It is not a persistent global quota. Generation has a 12-second timeout.

## REST API

| Method | Route | Purpose |
|---|---|---|
| GET | `/api/menu` | Menu |
| GET | `/api/horarios` | Opening hours |
| GET | `/api/alergenos` | Allergens |
| GET | `/api/faqs` | FAQs |
| GET | `/api/servicios` | Services |
| GET | `/api/health` | Backend health |
| POST | `/api/chat` | Assistant |

Interactive documentation: `/docs`. Example chat JSON body:

```json
{"mensaje":"¿Cuánto cuesta la Diavola?","historial":[],"estado_reserva":null}
```

## Local development

Tested environment: Python 3.14 and Node.js compatible with Vite 8. From the repository root in PowerShell:

```powershell
cd backend
python -m pip install -r requirements.txt
python run_local.py
```

In another terminal, from the repository root:

```powershell
cd frontend
npm ci
npm run dev -- --port 5173 --strictPort
```

Frontend: http://localhost:5173. API: http://127.0.0.1:8000/docs. Gemini is disabled by default; see [configuration](backend/GEMINI.md). Do not publish keys or enter real personal data in the chat.

## Validation and remaining work

Local validation results: 216 passing backend tests and 20 passing frontend tests, clean Oxlint results and a successful build with Vite 8.4.6. `npm audit` reported zero vulnerabilities after the dependency update (2026-12-25). Initial functional validation in production is complete (8/8 checks). Accessibility improvements and optional browser-based speech synthesis have been implemented in development; their validation, security review, user evaluation and SEO remain pending. Speech is started only by the user, uses the browser/OS voices (local Spanish voices preferred when available), and does not replace screen readers. Website reading covers the selected section and visible menu category; chat reading covers the latest assistant response. No WCAG conformance or absolute security is claimed. Crawling remains blocked through robots.txt pending SEO review.

## License and documentation

See [LICENSE](LICENSE), [changelog](CHANGELOG.md) and [frontend](frontend/README.md). Backend stabilization and test correction documents are historical records.
