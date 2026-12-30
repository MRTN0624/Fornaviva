[English](README.md) | **Español**

# 🍕 Fornaviva

## Estado del proyecto

🚧 **Fornaviva v1.2.0 — En desarrollo**

La demostración oficial muestra el desarrollo actual de la versión 1.2.0, no una nueva versión estable. La última release estable sigue siendo [v1.1.0](https://github.com/MRTN0624/Fornaviva/releases/tag/v1.1.0).

[Demostración oficial](https://fornaviva.vercel.app)

## Descripción

Aplicación full-stack de una pizzería italiana ficticia: carta, horarios, alérgenos, servicios, preguntas frecuentes, historia y asistente conversacional con reservas simuladas. Proyecto de portfolio; no es un restaurante real. Las fotografías del nuevo diseño se han generado mediante IA.

## Novedades en desarrollo

- Diseño mediterráneo inspirado en Frutiger Aero, imágenes WebP y chatbot renovado.
- Asistente disponible desde el inicio, indicador de respuesta, formato de mensajes y progreso de reserva.
- Gemini opcional con respuestas deterministas de respaldo y avisos diferenciados de error.
- React y FastAPI alojados en Vercel bajo el mismo origen.

## Arquitectura

El frontend React/Vite consulta la API REST FastAPI. `vercel.json` define los servicios y redirige `/api/*`, `/docs`, `/redoc` y `/openapi.json` al backend. Los datos del restaurante se mantienen en JSON; el frontend dispone de copias locales. Las reservas son simuladas y no se almacenan. Gemini es el único proveedor generativo integrado. La clave permanece en el backend.

El presupuesto de Gemini es local a cada proceso: 10 solicitudes por minuto y 100 por 24 horas, con enfriamiento de 60 segundos tras fallos aplicables. No constituye una cuota global persistente. El tiempo límite de generación es de 12 segundos.

## API REST

| Método | Ruta | Función |
|---|---|---|
| GET | `/api/menu` | Carta |
| GET | `/api/horarios` | Horarios |
| GET | `/api/alergenos` | Alérgenos |
| GET | `/api/faqs` | Preguntas frecuentes |
| GET | `/api/servicios` | Servicios |
| GET | `/api/health` | Estado del backend |
| POST | `/api/chat` | Asistente |

Documentación interactiva: `/docs`. Ejemplo de cuerpo JSON para el chat:

```json
{"mensaje":"¿Cuánto cuesta la Diavola?","historial":[],"estado_reserva":null}
```

## Ejecución local

Entorno utilizado: Python 3.14 y Node.js compatible con Vite 8. Desde la raíz, en PowerShell:

```powershell
cd backend
python -m pip install -r requirements.txt
python run_local.py
```

En otra terminal, desde la raíz:

```powershell
cd frontend
npm ci
npm run dev -- --port 5173 --strictPort
```

Frontend: http://localhost:5173. API: http://127.0.0.1:8000/docs. Gemini está desactivado por defecto; consulta [su configuración](backend/GEMINI.es.md). No publiques claves ni introduzcas datos personales reales en el chat.

## Validación y trabajo pendiente

Resultados obtenidos en la validación local: 216 pruebas de backend y 20 de frontend superadas, análisis Oxlint sin avisos ni errores y compilación correcta con Vite 8.4.6. `npm audit` informó de cero vulnerabilidades tras actualizar las dependencias (25/12/2026). La validación funcional inicial en producción se ha completado (8/8 comprobaciones). Se han incorporado mejoras de accesibilidad y lectura voluntaria mediante síntesis de voz del navegador en desarrollo; quedan pendientes su validación, revisión de seguridad, evaluación con usuarios y SEO. La lectura solo se inicia a petición del usuario, utiliza las voces del navegador o sistema (preferentemente locales en español cuando estén disponibles) y no sustituye a los lectores de pantalla. La lectura de la web abarca la sección seleccionada y la categoría visible de la carta; la del chat, la última respuesta del asistente. No se afirma conformidad WCAG ni seguridad absoluta. El rastreo permanece bloqueado mediante robots.txt hasta revisar SEO.

## Licencia y documentación

Consulta [LICENSE](LICENSE), [historial de cambios](CHANGELOG.es.md) y [frontend](frontend/README.es.md). Los documentos de estabilización y corrección de pruebas del backend son registros históricos.
