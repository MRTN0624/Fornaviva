**English** | [Español](CALIDAD.md)

# Software quality

## Evidence and scope

The migration baseline on 25 December 2026 recorded 216 backend and 20 frontend passing tests, clean Oxlint and a successful build. The current snapshot includes `test_english.py`, `SpeechControls.test.jsx` and `speechText.test.js`; their presence does not establish passing results. The historical baseline must not be used as a final release metric.

| Area | Verification before release |
|---|---|
| Functionality | REST contracts, menu, services, both languages and booking flow |
| Reliability | Disabled Gemini, quota, timeout, provider failure and recovery |
| Security | Dependencies, malformed requests, state tampering and secrets |
| Maintainability | Tests, lint, build, data synchronisation and documentation |
| Accessibility | Keyboard, screen reader, contrast, zoom and speech |
| Performance | Lighthouse and representative network/device measurements |
| User experience | Independent task completion and qualitative feedback |

## User evaluation

Ask participants to find a dish and price, check allergens, locate opening hours, ask the assistant a question, complete/cancel a fictional booking, switch language and use speech. Do not provide real personal data. Record task success, obstacles, device/browser and comments. Prioritise blocking or safety-related defects over aesthetic preferences. Re-test corrections.

## Release criteria

Run backend pytest and frontend test/lint/build; review security and accessibility findings; record user feedback and corrections; review SEO and deployment; update version metadata and changelog. Do not claim final scores or certification until evidence exists. Current status: evaluation and final verification pending.
