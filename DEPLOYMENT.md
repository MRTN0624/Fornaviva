**English** | [Español](DESPLIEGUE.md)

# Deployment

## Vercel

Import the repository, use the Services configuration and leave the project root at repository level. `vercel.json` declares `frontend/` and `backend/` (entrypoint `main:app`). Routes `/api/*`, `/docs`, `/redoc`, `/openapi.json` reach FastAPI; other paths reach the frontend. Production uses relative API URLs by default.

| Variable | Purpose |
|---|---|
| `LLM_ENABLED` | `true` enables Gemini; default disabled |
| `LLM_PROVIDER` | `gemini` |
| `LLM_MODEL_NAME` | `gemini-3.5-flash-lite` (configured development model) |
| `LLM_API_KEY` | Server-side secret |
| `CORS_ORIGINS` | Optional comma-separated allowed origins |
| `VITE_API_URL` | Optional frontend API origin override; never a secret |

Configure secrets for the intended deployment environments. Do not commit credentials. Redeploy after configuration changes. See [Gemini](backend/GEMINI.md).

## Verification

Check `/api/health`, `/docs`, menu, both languages, chat with Gemini and fallback, simulated bookings, speech and mobile layout. Check browser network errors. Roll back to a known working deployment if a regression blocks use.

## Release gate

`frontend/public/robots.txt` currently disallows crawling. Review indexing, metadata and canonical URL before release. This is not access control. The API metadata still reports 1.1.0; update it during release preparation, not in this documentation-only patch.
