[English](README.md) | **Español**

# Fornaviva — Frontend

Frontend de React y Vite para Fornaviva, una pizzería italiana ficticia. La interfaz en español ofrece una carta adaptable con filtros por categoría, acceso inmediato a una copia local de la carta, sincronización silenciosa con la API y un asistente conversacional conectado al backend FastAPI. Durante una conexión prolongada al backend se muestran un horno animado y curiosidades gastronómicas.

- [Demostración en línea](https://fornaviva.vercel.app)
- [Documentación principal](../README.es.md)

## Novedades de v1.1.0

- Horarios semanales, servicios e instalaciones (incluidos métodos de pago), FAQ desplegables y alérgenos por plato visibles en la web.
- Sección de historia ficticia y navegación hacia ella; logotipo del horno y favicon SVG locales.
- Carta ampliada: menú infantil de 8,50 € (principal, bebida y postre a elegir) y menú del día de 13 € (martes a viernes); filtros específicos y etiqueta Bebidas en español.
- Chatbot: avatares sincronizados del chef despierto (`chef.svg`) y dormido (`chef-sleep.svg`) en el lanzador y la cabecera, con transiciones suaves y un margen de comprobación de 500 ms para reducir el parpadeo inicial; consultas rápidas de horarios, servicios, alérgenos y reserva.
- Botón de reserva simulada que abre el chatbot y prepara el mensaje, sin enviar automáticamente ni confirmar una reserva real.
- Nuevo endpoint `GET /api/servicios`; datos de horarios, servicios, FAQ y alérgenos disponibles desde copias locales y actualizados silenciosamente mediante API; se conservan las copias si falla la consulta.
- Contexto de Gemini ampliado a seis JSON, incluyendo servicios e historia; modo determinista con información de servicios y etiquetas de bebidas en español; política de contacto ficticio.
- Historial: hasta 6000 caracteres por respuesta del asistente, 2000 por mensaje del usuario, 40 mensajes y 20000 caracteres acumulados.
- Script `python scripts/sync_data.py` para sincronizar los datos canónicos del backend con el frontend; pruebas de regresión actualizadas, incluidas las de servicios, contexto y sincronización.

## Desarrollo local

Utilizar versiones compatibles de Node.js y npm según el README principal. Desde este directorio:

```bash
npm ci
npm run dev -- --port 5173
```

Abrir http://localhost:5173. Iniciar el backend por separado siguiendo el README principal. La URL predeterminada de la API es `http://localhost:8000`; puede modificarse mediante `VITE_API_URL`. Nunca introducir claves del proveedor en el código React ni en variables `VITE_*`.

## Compilación y comprobaciones

```bash
npm run build
npm run preview
npm test
npm run lint
```

El frontend está desplegado en Vercel. Consultar la [licencia](../LICENSE) para conocer los derechos de autor y las condiciones de uso.
