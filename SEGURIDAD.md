[English](SECURITY.md) | **Español**

# Seguridad

## Alcance y controles

La demostración pública no tiene autenticación ni persistencia real de reservas. El historial y estado enviados por el cliente no son fiables. Pydantic prohíbe campos adicionales del chat y valida idioma, mensaje (2000 caracteres), historial (40 entradas, 20000 caracteres acumulados; respuestas de hasta 6000) y campos del estado. El middleware limita el tamaño de las peticiones. Python sanitiza el estado y revalida fecha, hora y comensales (1–40) antes de confirmar la simulación.

CORS permite por defecto localhost en los puertos 5173 y 4173, GET/POST y Content-Type, sin credenciales. CORS no es autenticación. Producción utiliza el mismo origen. Las credenciales de Gemini permanecen en servidor. El contexto se filtra y las respuestas se validan; son mitigaciones, no pruebas de inmunidad ante inyección de instrucciones o divulgación.

## Límites de recursos

Presupuesto móvil local por proceso de 10 intentos/minuto y 100/24 horas; enfriamiento de 60 segundos ante fallos aplicables. Timeout generativo de 12 segundos y del chat frontend de 20 segundos. Los reinicios y múltiples instancias impiden considerarlo un límite global. No garantiza ausencia de costes.

## Privacidad y revisión

Utilizar únicamente nombres ficticios. El historial permanece en la sesión de interfaz; el estado de reserva viaja en las peticiones API. Gemini puede recibir mensajes filtrados y contexto del restaurante. La voz del navegador puede utilizar servicios de plataforma; se prefieren voces locales compatibles, sin garantizarlas. Los registros del alojamiento y proveedor quedan fuera del modelo de persistencia de la aplicación.

Antes de publicar, revisar avisos de dependencias, exposición de secretos, peticiones malformadas, manipulación de reservas, abuso de recursos y fallos del proveedor. `npm audit` es una comprobación, no una auditoría completa. Comunicar posibles problemas de forma privada al responsable del repositorio, sin publicar credenciales ni datos personales. Revisión final pendiente.
