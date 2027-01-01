[English](README.md) | **Español**

# Fornaviva — Frontend

Interfaz React/Vite. `App.jsx` integra carta, idioma y voz; `RestaurantInfo.jsx` muestra información del restaurante; `ChatWidget.jsx` gestiona conversación y estado de reserva simulada. `i18n.js` traduce mediante diccionario; `SpeechControls.jsx` y `speechText.js` gestionan reproducción y normalización. Las copias JSON proporcionan contenido inicial y las actualizaciones API sustituyen los datos disponibles. Ejecutar `npm ci`, `npm run dev`, `npm test`, `npm run lint`, `npm run build` en este directorio. Producción usa API del mismo origen; en local, http://localhost:8000. `VITE_API_URL` permite cambiar el origen. Ejecutar `python scripts/sync_data.py` desde la raíz tras modificar datos canónicos y revisar traducciones. Consulta el [README principal](../README.es.md).
