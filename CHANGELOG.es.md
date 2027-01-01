[English](CHANGELOG.md) | **Español**

# Historial de cambios

## Unreleased — v1.2.0

- Renovación visual mediterránea y chatbot.
- Migración de frontend y backend a Vercel bajo el mismo origen y mejoras del respaldo determinista.
- Actualización de Vite a 8.4.6 para corregir una vulnerabilidad crítica.
- Validación local: 216 pruebas backend y 20 frontend.
- Validación funcional inicial en producción: 8/8 comprobaciones superadas.
- Mejoras de accesibilidad: salto al contenido, navegación por teclado, etiquetas del historial del chat, estado de la carta y ajustes de contraste.
- Lectura voluntaria mediante síntesis de voz del navegador para secciones de la web y la última respuesta del asistente, con pausa, continuación y parada. Sin dependencias adicionales.
- Validación de accesibilidad y voz, seguridad, evaluación y SEO pendientes.

- Interfaz español/inglés y preferencia persistente; parámetro de idioma del chat y adaptación determinista al inglés.
- Lecturas independientes de horarios, servicios y FAQ; carta completa, advertencia de contaminación cruzada y reproducción secuencial de textos largos.
- Reinicio del chat y detención de voz al cambiar de idioma.
- Nuevas pruebas de inglés y voz; resultados definitivos pendientes.

## v1.1.0

- Horarios semanales, servicios e instalaciones (incluidos métodos de pago), FAQ desplegables y alérgenos por plato visibles en la web.
- Sección de historia ficticia y navegación hacia ella; logotipo del horno y favicon SVG locales.
- Carta ampliada: menú infantil de 8,50 € (principal, bebida y postre a elegir) y menú del día de 13 € (martes a viernes); filtros específicos y etiqueta Bebidas en español.
- Chatbot: avatares sincronizados del chef despierto (`chef.svg`) y dormido (`chef-sleep.svg`) en el lanzador y la cabecera, con transiciones suaves y un margen de comprobación de 500 ms para reducir el parpadeo inicial; consultas rápidas de horarios, servicios, alérgenos y reserva.
- Botón de reserva simulada que abre el chatbot y prepara el mensaje, sin enviar automáticamente ni confirmar una reserva real.
- Nuevo endpoint `GET /api/servicios`; datos de horarios, servicios, FAQ y alérgenos disponibles desde copias locales y actualizados silenciosamente mediante API; se conservan las copias si falla la consulta.
- Contexto de Gemini ampliado a seis JSON, incluyendo servicios e historia; modo determinista con información de servicios y etiquetas de bebidas en español; política de contacto ficticio.
- Historial: hasta 6000 caracteres por respuesta del asistente, 2000 por mensaje del usuario, 40 mensajes y 20000 caracteres acumulados.
- Script `python scripts/sync_data.py` para sincronizar los datos canónicos del backend con el frontend; pruebas de regresión actualizadas, incluidas las de servicios, contexto y sincronización.

### Validación

Resultados verificados en local: las pruebas de v1.1.0 anteriores al último refinamiento del avatar y la validación real de Gemini en producción. Una auditoría posterior de Lighthouse obtuvo 100/100 en accesibilidad; no constituye una certificación completa.

## v1.0.0

Primera versión pública estable, con carta, API REST, asistente Gemini y reservas simuladas.
