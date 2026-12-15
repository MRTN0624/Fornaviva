**English** | [Español](README.es.md)

# Fornaviva — Frontend

React and Vite frontend for Fornaviva, a fictional Italian pizzeria. The Spanish-language interface provides a responsive menu with category filters, immediate access to a local menu copy, silent API synchronization and a conversational assistant connected to the FastAPI backend. During a prolonged backend connection, an animated oven and culinary facts are displayed.

- [Live demo](https://fornaviva.vercel.app)
- [Main documentation](../README.md)

## v1.1.0 changes

- Weekly opening hours, services and facilities (including payment methods), expandable FAQs and per-dish allergens visible on the website.
- Fictional restaurant history section and navigation link; local oven logo and SVG favicon.
- Expanded menu: €8.50 children's menu (choice of main, drink and dessert) and €13 daily menu (Tuesday–Friday); dedicated filters and Spanish beverage label.
- Chatbot: synchronized awake (`chef.svg`) and sleeping (`chef-sleep.svg`) chef avatars in the launcher and header, with smooth transitions and a 500 ms connection-check threshold to reduce initial flicker; quick questions for hours, services, allergens and reservations.
- Simulated reservation button opens the chatbot and prefills the message without automatically sending it or confirming a real booking.
- New `GET /api/servicios` endpoint; hours, services, FAQs and allergens available from local copies, silently refreshed through the API; copies retained on request failure.
- Gemini context expanded to six JSON files, including services and history; deterministic mode includes service information and Spanish beverage labels; fictional contact policy.
- History: up to 6000 characters per assistant response, 2000 per user message, 40 messages and 20000 characters in total.
- `python scripts/sync_data.py` synchronizes canonical backend data with the frontend; updated regression tests include services, context and synchronization.

## Local development

Use compatible Node.js and npm versions as documented in the main README. From this directory:

```bash
npm ci
npm run dev -- --port 5173
```

Open http://localhost:5173. Start the backend separately following the main README. The default API URL is `http://localhost:8000`; `VITE_API_URL` can override it. Never place provider keys in React code or `VITE_*` variables.

## Build and checks

```bash
npm run build
npm run preview
npm test
npm run lint
```

The frontend is deployed on Vercel. See the [license](../LICENSE) for copyright and usage terms.
