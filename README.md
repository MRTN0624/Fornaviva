**English** | [Español](README.es.md)

# Fornaviva

**Full-stack web application for a fictional Italian pizzeria with an AI conversational assistant.**

[**Open Fornaviva**](https://fornaviva.vercel.app/)

> v1.2.0 in evaluation · Deployed on Vercel · Latest stable release: [v1.1.0](https://github.com/MRTN0624/Fornaviva/releases/tag/v1.1.0)

## Description

Fornaviva is a personal software development portfolio project combining restaurant information, conversational AI and simulated bookings. It demonstrates client-server architecture, REST integration, resilient service design, accessibility and bilingual interaction. It is not a real restaurant or a commercial booking platform.

## Features

- Menu filters, prices, ingredients and per-dish allergen information; weekly opening hours, facilities, FAQs and fictional history.
- Conversational assistant using Gemini with a deterministic Python fallback, differentiated failure notices and session history.
- Five-step simulated booking flow with server-side validation and a progress indicator.
- Spanish and English interface, persistent language preference and bilingual assistant.
- User-initiated speech synthesis for the main page, complete menu, allergens, individual sections and latest assistant response.
- Responsive Mediterranean design inspired by Frutiger Aero, with WebP images generated using AI.

## Architecture

React 19 and Vite 8 provide the interface; Python and FastAPI expose the REST API, using Pydantic for request validation. Vercel routes frontend and backend under the same production origin. The browser handles speech synthesis; Gemini is accessed only by the backend.

```mermaid
flowchart LR
    U[Browser] --> F[React / Vite]
    F --> T[Web Speech API]
    F <-->|REST / JSON| B[FastAPI]
    F --> L[Local JSON copies]
    B --> D[Restaurant JSON]
    B --> R[Python rules and booking validation]
    B <-->|Filtered context| G[Google Gemini]
```

```text
Fornaviva/
├── backend/
│   ├── chatbot/
│   ├── data/
│   ├── routes/
│   ├── tests/
│   ├── main.py
│   ├── request_limits.py
│   ├── requirements.txt
│   └── run_local.py
├── frontend/
│   ├── public/
│   ├── src/
│   ├── tests/
│   └── package.json
├── scripts/sync_data.py
├── vercel.json
├── README.md
├── CHANGELOG.md
└── LICENSE
```

### Engineering decisions

| Decision | Rationale and trade-off |
|---|---|
| Same-origin deployment | Simplifies production routing; local development still uses separate ports. |
| JSON data and local copies | Suitable for a read-oriented fictional restaurant; changes require synchronisation, not a database migration. |
| Deterministic fallback | Retains structured answers when Gemini is disabled or fails; language coverage is limited. |
| Client-carried booking state | Avoids persistent personal records; the server must validate every state transition. |
| Per-process generation budget | Bounds local usage without extra infrastructure; not a global quota. |
| Dictionary-based localisation | Avoids additional dependencies; new content needs explicit translation. |
| Browser speech synthesis | Avoids a dedicated TTS service; voice availability depends on the platform. |

### Assistant flow

The API validates the message, history and booking state. Active bookings and recognised booking requests are handled by Python. Other queries may be sent to Gemini with restaurant JSON context and filtered history. On failure, Python selects a structured response according to the detected intent. English fallback uses query adaptation and dictionary translation; it is not unrestricted machine translation. Changing the UI language resets the chat.

## REST API

| HTTP | Endpoint | Purpose |
|---|---|---|
| GET | `/api/menu` | Menu |
| GET | `/api/horarios` | Opening hours |
| GET | `/api/alergenos` | Allergens |
| GET | `/api/faqs` | FAQ |
| GET | `/api/servicios` | Services |
| GET | `/api/health` | Backend status |
| POST | `/api/chat` | Assistant |

```json
{"mensaje":"Which pizzas are spicy?","idioma":"en","historial":[],"estado_reserva":null}
```

[Swagger UI](https://fornaviva.vercel.app/docs) · [ReDoc](https://fornaviva.vercel.app/redoc) · [OpenAPI](https://fornaviva.vercel.app/openapi.json)

The chat returns `respuesta` and `estado_reserva`. Language defaults to `es`; `en` is supported for chat. Restaurant data endpoints retain their canonical Spanish schema; the frontend translates displayed content. Invalid request schemas produce HTTP 422. See OpenAPI for contracts.

## Design, accessibility and usability

The redesign removes startup gating from the chat launcher, introduces a temporary hint and a response indicator, and uses responsive layouts. Keyboard navigation, focus indicators, skip link and accessible labels complement optional speech. Speech is not a screen reader replacement. See [Accessibility](ACCESSIBILITY.md).

## Local development

Python 3.14 was used during development; use Node.js compatible with Vite 8 and npm. Git is required for cloning.

```powershell
git clone https://github.com/MRTN0624/Fornaviva.git
cd Fornaviva/backend
python -m pip install -r requirements.txt
python run_local.py
```

In another terminal, from the repository root:

```powershell
cd frontend
npm ci
npm run dev -- --port 5173 --strictPort
```

Frontend: http://localhost:5173 · API: http://127.0.0.1:8000/docs

Run each test command from the indicated directory:

```powershell
# backend/
python -m pytest -q
# frontend/
npm test
npm run lint
npm run build
```

Gemini is optional; see [configuration](backend/GEMINI.md). See [Deployment](DEPLOYMENT.md) for environment variables and routing.

## Security and reliability

Server-side credentials, bounded requests, validated booking state and filtered model context reduce risk. Generation is limited to 10 attempts per minute and 100 per rolling 24 hours per process, with a 12-second timeout and applicable 60-second cooldown. These controls do not guarantee global quotas or zero costs. See [Security](SECURITY.md).

## Development and validation

v1.0.0 established the REST API and assistant; v1.1.0 expanded restaurant information and booking UX. v1.2.0 integrates deployment, resilience, visual redesign, accessibility, speech and localisation. User evaluation, final security review, regression testing and SEO validation precede the stable release.

Historical migration baseline (25 December 2026): 216 backend and 20 frontend tests passed; lint and build succeeded. This is not a current release test count. The current snapshot includes additional English and speech tests. Final results are pending; see [Quality](QUALITY.md).

## Limitations

No real bookings, payments or persistent booking records. Do not enter real personal data. Allergen information cannot guarantee absence of cross-contact. Gemini availability and browser voices vary; deterministic translations and conversational context have limited coverage. No WCAG certification or comprehensive security guarantee is claimed.

## Documentation

- [Changelog](CHANGELOG.md)
- [Deployment](DEPLOYMENT.md)
- [Security](SECURITY.md)
- [Accessibility](ACCESSIBILITY.md)
- [Quality](QUALITY.md)
- [Frontend](frontend/README.md) · [Gemini](backend/GEMINI.md)
- Historical records: [stabilisation](backend/ESTABILIZACION.md), [test changes](backend/CAMBIOS_TESTS.md).

## License

All rights reserved. See [LICENSE](LICENSE). Developed by [Martín](https://github.com/MRTN0624).
