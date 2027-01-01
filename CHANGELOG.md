**English** | [Español](CHANGELOG.es.md)

# Changelog

## Unreleased — v1.2.0

- Mediterranean visual redesign and chatbot update.
- Frontend and backend migrated to Vercel under the same origin, with improved deterministic fallback.
- Vite updated to 8.4.6 to address a critical vulnerability.
- Local validation: 216 backend and 20 frontend tests.
- Initial functional validation in production: 8/8 checks passed.
- Accessibility improvements: skip link, keyboard navigation, chat history labels, menu status and contrast adjustments.
- Optional browser speech synthesis for selected website sections and the latest assistant response, with pause, resume and stop. No additional dependencies.
- Accessibility and speech validation, security, evaluation and SEO pending.

- Spanish/English interface and persistent language preference; chat language parameter and deterministic English adaptation.
- Independent speech controls for hours, services and FAQs; full menu reading, cross-contact warning and sequential playback of long text.
- Chat resets and speech stops on language change.
- Added English and speech regression tests; final results pending.

## v1.1.0

- Weekly opening hours, services and facilities (including payment methods), expandable FAQs and per-dish allergens visible on the website.
- Fictional restaurant history section and navigation link; local oven logo and SVG favicon.
- Expanded menu: €8.50 children's menu (choice of main, drink and dessert) and €13 daily menu (Tuesday–Friday); dedicated filters and Spanish beverage label.
- Chatbot: synchronized awake (`chef.svg`) and sleeping (`chef-sleep.svg`) chef avatars in the launcher and header, with smooth transitions and a 500 ms connection-check threshold to reduce initial flicker; quick questions for hours, services, allergens and reservations.
- Simulated reservation button opens the chatbot and prefills the message without automatically sending it or confirming a real booking.
- New `GET /api/servicios` endpoint; hours, services, FAQs and allergens available from local copies, silently refreshed through the API; copies retained on request failure.
- Gemini context expanded to six JSON files, including services and history; deterministic mode includes service information and Spanish beverage labels; fictional contact policy.
- History: up to 6000 characters per assistant response, 2000 per user message, 40 messages and 20000 characters in total.
- `python scripts/sync_data.py` synchronizes canonical backend data with the frontend; updated regression tests include services, context and synchronization.

### Validation

Locally verified results: successful v1.1.0 tests before the final avatar refinement and successful live Gemini validation in production. Lighthouse accessibility reached 100/100 in a subsequent audit; this is not full accessibility certification.

## v1.0.0

First stable public release, with menu, REST API, Gemini assistant and simulated reservations.
