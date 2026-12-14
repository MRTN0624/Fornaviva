**English** | [Español](CHANGELOG.es.md)

# Changelog

## v1.1.0 — ready for publication

- Weekly opening hours, services and facilities (including payment methods), expandable FAQs and per-dish allergens visible on the website.
- Fictional restaurant history section and navigation link; local oven logo and SVG favicon.
- Expanded menu: €8.50 children's menu (choice of main, drink and dessert) and €13 daily menu (Tuesday–Friday); dedicated filters and Spanish beverage label.
- Chatbot: chef avatar in launcher and header; alternate `oven-wait.svg` header avatar while connecting to the backend; quick questions for hours, services, allergens and reservations.
- Simulated reservation button opens the chatbot and prefills the message without automatically sending it or confirming a real booking.
- New `GET /api/servicios` endpoint; hours, services, FAQs and allergens available from local copies, silently refreshed through the API; copies retained on request failure.
- Gemini context expanded to six JSON files, including services and history; deterministic mode includes service information and Spanish beverage labels; fictional contact policy.
- History: up to 6000 characters per assistant response, 2000 per user message, 40 messages and 20000 characters in total.
- `python scripts/sync_data.py` synchronizes canonical backend data with the frontend; updated regression tests include services, context and synchronization.

### Validation

Tests passed according to the author. Publication and live Gemini production validation pending.

## v1.0.0

First stable public release, with menu, REST API, Gemini assistant and simulated reservations.
