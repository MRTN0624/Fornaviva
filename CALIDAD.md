[English](QUALITY.md) | **Español**

# Calidad del software

## Evidencias y alcance

La referencia de migración del 25 de diciembre de 2026 registró 216 pruebas backend y 20 frontend superadas, Oxlint limpio y compilación correcta. El código actual incluye `test_english.py`, `SpeechControls.test.jsx` y `speechText.test.js`; su presencia no demuestra que hayan superado las pruebas. La referencia histórica no debe utilizarse como métrica final de la release.

| Área | Verificación previa a publicación |
|---|---|
| Funcionalidad | Contratos REST, carta, servicios, ambos idiomas y reservas |
| Fiabilidad | Gemini desactivado, cuota, timeout, fallo y recuperación |
| Seguridad | Dependencias, peticiones malformadas, manipulación de estado y secretos |
| Mantenibilidad | Pruebas, lint, compilación, sincronización y documentación |
| Accesibilidad | Teclado, lector de pantalla, contraste, zoom y voz |
| Rendimiento | Lighthouse y mediciones representativas de red y dispositivo |
| Experiencia de usuario | Realización autónoma de tareas y opiniones cualitativas |

## Evaluación con usuarios

Solicitar que localicen un plato y precio, consulten alérgenos y horarios, pregunten al asistente, completen o cancelen una reserva ficticia, cambien de idioma y utilicen la lectura. No introducir datos personales reales. Registrar éxito de tareas, obstáculos, dispositivo/navegador y comentarios. Priorizar defectos bloqueantes o relacionados con seguridad frente a preferencias estéticas. Volver a probar las correcciones.

## Criterios de publicación

Ejecutar pytest y test/lint/build del frontend; revisar hallazgos de seguridad y accesibilidad; registrar opiniones y correcciones; revisar SEO y despliegue; actualizar metadatos de versión y changelog. No afirmar puntuaciones finales ni certificaciones sin evidencias. Estado actual: evaluación y verificación final pendientes.
