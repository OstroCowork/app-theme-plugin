# Changelog

## 1.0.0
- Initial baseline release of `app-theme-plugin` (`App Themes & Appearance`).
- Includes 7 built-in themes (`ostro-dark`, `ostro-orange`, `midnight-ocean`, `dracula-pro`, `nord-frost`, `emerald-forest`, `daylight-light`), font scaling (`compact`, `normal`, `comfortable`), and custom theme registration.
- Persists theme preferences and custom palettes in `plugin_app_theme_plugin_preferences` (`migrations/001_app_theme_prefs.sql`).
- Contributes `app.bootstrap` CSS variable injector (`--ostro-*`), `setup.general` wizard card, `settings.section` theme selector, `ui.theme` service, and `app-theme.*` commands.
