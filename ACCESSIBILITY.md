**English** | [Español](ACCESIBILIDAD.md)

# Accessibility and usability

## Implemented measures

Keyboard navigation, skip link, focus indicators, semantic controls, chat labels and status announcements, responsive layout and reduced-motion considerations. Spanish/English selection updates document language and persists in localStorage. Changing language resets chat and stops speech.

## Optional speech

Separate buttons cover the main content, introduction, philosophy, history, full menu, allergens, opening hours, services, FAQs and farewell. The full menu is independent of the visible category. Allergen speech includes cross-contact warnings. The latest assistant response can also be read. Playback is user-initiated with pause, resume and stop; long text is split into sequential chunks. The requested voice languages are es-ES and en-GB. Browser support and voice quality vary.

## Validation

Target: WCAG 2.2 AA, not a claim of conformance. Verify keyboard-only operation, focus order, zoom/reflow, contrast, screen-reader announcements, language changes and speech in both languages. Use axe and Lighthouse as complementary checks; neither replaces manual evaluation. Include assistive-technology users where feasible. Record browser, device, scenario, result and remediation. Final audit pending.
