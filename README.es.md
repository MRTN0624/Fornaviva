[English](README.md) | **Español**

# Fornaviva

**Aplicación web full-stack para una pizzería italiana ficticia con asistente conversacional basado en IA.**

[**Abrir Fornaviva**](https://fornaviva.vercel.app/)

> v1.2.0 en evaluación · Desplegado en Vercel · Última versión estable: [v1.1.0](https://github.com/MRTN0624/Fornaviva/releases/tag/v1.1.0)

## Descripción

Fornaviva es un proyecto personal de portfolio de desarrollo de software que combina información gastronómica, inteligencia artificial conversacional y reservas simuladas. Aplica arquitectura cliente-servidor, integración REST, resiliencia, accesibilidad e interacción bilingüe. No representa un restaurante real ni una plataforma comercial de reservas.

## Funcionalidades

- Carta con filtros, precios, ingredientes y alérgenos por plato; horarios semanales, instalaciones, preguntas frecuentes e historia ficticia.
- Asistente conversacional con Gemini, respaldo determinista en Python, avisos diferenciados de fallo e historial de sesión.
- Reserva simulada en cinco pasos con validación en servidor e indicador de progreso.
- Interfaz en español e inglés, preferencia persistente y asistente bilingüe.
- Lectura voluntaria de contenido principal, carta completa, alérgenos, secciones independientes y última respuesta del asistente.
- Diseño mediterráneo adaptable inspirado en Frutiger Aero, con imágenes WebP generadas mediante IA.

## Arquitectura

React 19 y Vite 8 implementan la interfaz; Python y FastAPI exponen la API REST, con Pydantic para validar peticiones. Vercel enruta frontend y backend bajo el mismo origen en producción. El navegador gestiona la síntesis de voz; solo el backend accede a Gemini.

```mermaid
flowchart LR
    U[Navegador] --> F[React / Vite]
    F --> T[Web Speech API]
    F <-->|REST / JSON| B[FastAPI]
    F --> L[Copias JSON locales]
    B --> D[JSON del restaurante]
    B --> R[Reglas Python y validación de reservas]
    B <-->|Contexto filtrado| G[Google Gemini]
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

### Decisiones de ingeniería

| Decisión | Justificación y compromiso |
|---|---|
| Despliegue bajo el mismo origen | Simplifica el enrutamiento en producción; el desarrollo local mantiene puertos separados. |
| Datos JSON y copias locales | Adecuados para un restaurante ficticio orientado a consultas; los cambios requieren sincronización, no migraciones de base de datos. |
| Respaldo determinista | Mantiene respuestas estructuradas sin Gemini; su cobertura lingüística es limitada. |
| Estado de reserva transportado por el cliente | Evita registros personales persistentes; el servidor debe validar cada transición. |
| Presupuesto generativo por proceso | Acota el consumo local sin infraestructura adicional; no es una cuota global. |
| Internacionalización mediante diccionarios | Evita dependencias adicionales; los nuevos contenidos requieren traducción explícita. |
| Síntesis de voz del navegador | Evita un servicio TTS específico; depende de las voces disponibles. |

### Funcionamiento del asistente

La API valida el mensaje, historial y estado de reserva. Python gestiona las reservas activas y las solicitudes de reserva reconocidas. Las demás consultas pueden enviarse a Gemini con contexto JSON del restaurante e historial filtrado. Ante un fallo, Python selecciona una respuesta estructurada según la intención detectada. El respaldo inglés adapta consultas y traduce mediante diccionarios; no es traducción automática general. Cambiar el idioma de la interfaz reinicia el chat.

## API REST

| HTTP | Endpoint | Función |
|---|---|---|
| GET | `/api/menu` | Carta |
| GET | `/api/horarios` | Horarios |
| GET | `/api/alergenos` | Alérgenos |
| GET | `/api/faqs` | FAQ |
| GET | `/api/servicios` | Servicios |
| GET | `/api/health` | Estado del backend |
| POST | `/api/chat` | Asistente |

```json
{"mensaje":"Which pizzas are spicy?","idioma":"en","historial":[],"estado_reserva":null}
```

[Swagger UI](https://fornaviva.vercel.app/docs) · [ReDoc](https://fornaviva.vercel.app/redoc) · [OpenAPI](https://fornaviva.vercel.app/openapi.json)

El chat devuelve `respuesta` y `estado_reserva`. El idioma predeterminado es `es`; el chat admite `en`. Los endpoints de información mantienen su esquema canónico en español; el frontend traduce el contenido mostrado. Las peticiones con esquema inválido producen HTTP 422. Los contratos se detallan en OpenAPI.

## Diseño, accesibilidad y usabilidad

El rediseño elimina la espera inicial del lanzador del chat, incorpora una indicación temporal y un indicador de respuesta, y utiliza una interfaz adaptable. La navegación por teclado, los indicadores de foco, el salto al contenido y las etiquetas accesibles complementan la lectura voluntaria. La síntesis no sustituye a un lector de pantalla. Consulta [Accesibilidad](ACCESIBILIDAD.md).

## Ejecución local

Se ha utilizado Python 3.14 durante el desarrollo; se requiere Node.js compatible con Vite 8, npm y Git para clonar.

```powershell
git clone https://github.com/MRTN0624/Fornaviva.git
cd Fornaviva/backend
python -m pip install -r requirements.txt
python run_local.py
```

En otra terminal, desde la raíz del repositorio:

```powershell
cd frontend
npm ci
npm run dev -- --port 5173 --strictPort
```

Frontend: http://localhost:5173 · API: http://127.0.0.1:8000/docs

Ejecuta cada comando de pruebas desde el directorio indicado:

```powershell
# backend/
python -m pytest -q
# frontend/
npm test
npm run lint
npm run build
```

Gemini es opcional; consulta [su configuración](backend/GEMINI.es.md). Las variables y rutas se explican en [Despliegue](DESPLIEGUE.md).

## Seguridad y fiabilidad

Las credenciales en servidor, los límites de peticiones, la validación del estado de reserva y el filtrado del contexto reducen riesgos. La generación se limita a 10 intentos por minuto y 100 por 24 horas móviles por proceso, con timeout de 12 segundos y enfriamiento de 60 segundos ante fallos aplicables. No garantizan una cuota global ni ausencia de costes. Consulta [Seguridad](SEGURIDAD.md).

## Desarrollo y validación

v1.0.0 estableció la API REST y el asistente; v1.1.0 amplió la información del restaurante y la experiencia de reserva. v1.2.0 integra despliegue, resiliencia, rediseño, accesibilidad, voz e internacionalización. La evaluación con usuarios, revisión final de seguridad, regresión y SEO preceden a la publicación estable.

Referencia histórica de la migración (25 de diciembre de 2026): 216 pruebas backend y 20 frontend superadas; análisis estático y compilación correctos. No es el recuento actual de la release. El código actual incluye pruebas adicionales de inglés y voz. Los resultados definitivos están pendientes; consulta [Calidad](CALIDAD.md).

## Limitaciones

No existen reservas reales, pagos ni registros persistentes de reservas. No introduzcas datos personales reales. La información de alérgenos no garantiza ausencia de contaminación cruzada. La disponibilidad de Gemini y de las voces varía; la traducción determinista y el contexto conversacional tienen cobertura limitada. No se afirma certificación WCAG ni seguridad integral.

## Documentación

- [Historial de cambios](CHANGELOG.es.md)
- [Despliegue](DESPLIEGUE.md)
- [Seguridad](SEGURIDAD.md)
- [Accesibilidad](ACCESIBILIDAD.md)
- [Calidad](CALIDAD.md)
- [Frontend](frontend/README.es.md) · [Gemini](backend/GEMINI.es.md)
- Registros históricos: [estabilización](backend/ESTABILIZACION.es.md), [cambios de pruebas](backend/CAMBIOS_TESTS.es.md).

## Licencia

Todos los derechos reservados. Consulta [LICENSE](LICENSE). Desarrollado por [Martín](https://github.com/MRTN0624).
