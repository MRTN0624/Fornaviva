[English](DEPLOYMENT.md) | **Español**

# Despliegue

## Vercel

Importar el repositorio, utilizar la configuración Services y mantener la raíz a nivel del repositorio. `vercel.json` declara `frontend/` y `backend/` (entrada `main:app`). Las rutas `/api/*`, `/docs`, `/redoc`, `/openapi.json` llegan a FastAPI; las demás al frontend. En producción se utilizan URL relativas de API por defecto.

| Variable | Función |
|---|---|
| `LLM_ENABLED` | `true` habilita Gemini; desactivado por defecto |
| `LLM_PROVIDER` | `gemini` |
| `LLM_MODEL_NAME` | `gemini-3.5-flash-lite` (modelo configurado en desarrollo) |
| `LLM_API_KEY` | Secreto del servidor |
| `CORS_ORIGINS` | Orígenes permitidos opcionales, separados por comas |
| `VITE_API_URL` | Origen alternativo opcional de API; nunca un secreto |

Configurar los secretos en los entornos de despliegue correspondientes. No subir credenciales a Git. Redesplegar tras cambios de configuración. Consulta [Gemini](backend/GEMINI.es.md).

## Verificación

Comprobar `/api/health`, `/docs`, carta, ambos idiomas, chat con Gemini y respaldo, reservas simuladas, voz y diseño móvil. Revisar errores de red. Volver a un despliegue conocido si una regresión impide el uso.

## Preparación de la release

`frontend/public/robots.txt` bloquea actualmente el rastreo. Revisar indexación, metadatos y URL canónica antes de publicar. No es control de acceso. Los metadatos de la API aún indican 1.1.0; actualizarlos al preparar la release, no en este cambio documental.
