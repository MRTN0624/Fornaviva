**English** | [Español](README.es.md)

# Fornaviva — Frontend

React/Vite interface. `App.jsx` integrates menu, language and speech; `RestaurantInfo.jsx` renders restaurant information; `ChatWidget.jsx` manages conversation and simulated booking state. `i18n.js` translates content using a dictionary; `SpeechControls.jsx` and `speechText.js` manage playback and text normalisation. Local JSON copies provide initial content and API updates replace available data. Run `npm ci`, `npm run dev`, `npm test`, `npm run lint`, `npm run build` in this directory. Production uses same-origin API URLs; local defaults to http://localhost:8000. `VITE_API_URL` overrides the origin. Run `python scripts/sync_data.py` from repository root after canonical data changes and review translations. See [main README](../README.md).
