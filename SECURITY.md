**English** | [Español](SEGURIDAD.md)

# Security

## Scope and controls

This public demonstration has no authentication or real booking persistence. Treat client history and booking state as untrusted. Pydantic forbids extra chat fields and validates language, message length (2,000), history (40 entries, 20,000 characters total; assistant entries up to 6,000) and state fields. Request-size middleware provides another boundary. Python sanitises booking state and revalidates date, time and party size (1–40) before simulated confirmation.

CORS defaults to localhost ports 5173 and 4173, allows GET/POST and Content-Type, without credentials. CORS is not authentication. Production uses the same origin. Gemini credentials remain on the server. Model context is filtered and responses validated; these are mitigations, not proof against prompt injection or disclosure.

## Resource limits

The process-local rolling budget is 10 attempts/minute and 100/24 hours; applicable failures trigger a 60-second cooldown. Generation timeout: 12 seconds; frontend chat timeout: 20 seconds. Restarts and multiple instances prevent this from being a global rate limit. No guarantee of zero provider costs.

## Privacy and review

Use fictional names only. Chat history is held in the UI session; booking state travels in API requests. Gemini may receive filtered messages and restaurant context. Browser speech may use a platform voice service; local matching voices are preferred, not guaranteed. Hosting/provider logging is outside the application's persistence model.

Before release, review dependency advisories, secret exposure, malformed requests, booking tampering, resource abuse and provider failure. `npm audit` is one check, not a complete audit. Report suspected issues privately to the repository maintainer without publishing credentials or personal data. Final review pending.
