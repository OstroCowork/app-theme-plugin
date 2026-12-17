# App Themes & Appearance (`app-theme-plugin`)

[![License: Apache-2.0](https://img.shields.io/badge/License-Apache--2.0-blue.svg)](./package.json)
[![Version: v1.0.0](https://img.shields.io/badge/Version-v1.0.0-brightgreen.svg)](./CHANGELOG.md)
[![Type: plugins](https://img.shields.io/badge/Type-plugins-purple.svg)](./package.json)
[![Category: appearance](https://img.shields.io/badge/Category-appearance-informational.svg)](./package.json)
[![Marketplace](https://img.shields.io/badge/Marketplace-Ostro%20Cowork-orange.svg)](https://marketplace.ostrojs.com/plugins/app-theme-plugin)
[![Team: @OstroCowork/plugins](https://img.shields.io/badge/Team-%40OstroCowork%2Fplugins-181717.svg?logo=github)](https://github.com/orgs/OstroCowork/teams/plugins)

> Plugin-owned theme engine for Ostro Cowork with built-in Dark, Midnight, Dracula, Nord, Forest, and Daylight themes, font scaling, live CSS variable injection, and extensibility for third-party theme packs.

---

## Overview & Features

`app-theme-plugin` is an official default plugin (`audience: "system_only"`, `publisherTier: "official_default"`, `removable: true`) that owns Ostro Cowork's theme registry, CSS custom properties (`--ostro-*`), font scaling, and SQLite preference persistence.

### Real Features (from Source)
- **7 Built-In Themes (`BUILT_IN_THEMES` in `extension.js`)**:
  - `ostro-dark` — **Ostro Obsidian (Default)** (`dark`)
  - `ostro-orange` — **OstroJS Orange (Classic)** (`light`, featuring `#f4645f` sidebar header & `#272822` Monokai code blocks)
  - `midnight-ocean` — **Midnight Ocean** (`dark`)
  - `dracula-pro` — **Dracula Studio** (`dark`)
  - `nord-frost` — **Nord Frost** (`dark`)
  - `emerald-forest` — **Emerald Terminal** (`dark`)
  - `daylight-light` — **Daylight Clean (Light)** (`light`)
- **Live CSS Variable & Surface Injection (`ui.tsx`)**: Sets `data-ostro-theme` / `data-ostro-theme-mode` on `<html>` and injects `#ostro-theme-plugin-style` defining `--ostro-bg`, `--ostro-surface`, `--ostro-elevated`, `--ostro-sidebar-bg`, `--ostro-sidebar-header-bg`, `--ostro-sidebar-header-text`, `--ostro-border`, `--ostro-text`, `--ostro-muted`, `--ostro-accent`, `--ostro-accent-text`, `--ostro-input-bg`, `--ostro-hover-bg`, `--ostro-code-bg`, and `--ostro-code-text`.
- **Interface Font Scaling**: Supports `compact` (`92%`), `normal` (`100%`), and `comfortable` (`108%`).
- **Extensible Custom Theme Packs**: Allows importing custom JSON themes in the UI or registering themes programmatically from other plugins via `app-theme.registerTheme` or `ui.theme.registerTheme`, persisted in `custom_themes_json`.
- **Cross-Surface Synchronization**: Dispatches and listens to `ostro:theme-changed` window events so bootstrap runtime, first-run setup, and settings stay synchronized immediately.

---

## Architecture & Files

| File | Purpose |
| :--- | :--- |
| [`package.json`](./package.json) | Manifest declaring `appearance` category, `db.plugin_table` & `ui.settings` permissions, `settingsMenu`, contributed views/commands, and `settingsSchema`. |
| [`extension.js`](./extension.js) | Theme registry (`BUILT_IN_THEMES` + custom themes), SQLite preference reader/writer, `ui.theme` service provider, and 4 `app-theme.*` commands. |
| [`ui.tsx`](./ui.tsx) | React components `ThemeRuntimeBootstrap` (`app.bootstrap`) and `ThemeSelectorPanel` (`settings.section` & `setup.general`) with CSS token builder (`buildThemeCss`). |
| [`ui.js`](./ui.js) | Compiled CommonJS UI bundle loaded by the renderer. |
| [`migrations/001_app_theme_prefs.sql`](./migrations/001_app_theme_prefs.sql) | SQL migration (`@up` / `@down`) creating and seeding singleton table `plugin_app_theme_plugin_preferences`. |
| [`README.md`](./README.md) | Plugin documentation. |
| [`CHANGELOG.md`](./CHANGELOG.md) | Version `1.0.0` baseline changelog. |

---

## Contributed Slots, Settings Menu & Commands

| Contribution Type | Identifier / Slot | Details |
| :--- | :--- | :--- |
| **View (`extraSlots`)** | `app.bootstrap` (`app-theme-runtime`) | `ThemeRuntimeBootstrap` — applies persisted theme on startup and listens for `ostro:theme-changed`. |
| **View (`extraSlots`)** | `setup.general` (`app-theme-setup`) | `ThemeSelectorPanel` — Appearance & Theme selector in initial setup. |
| **View (`ui.tsx` default)** | `settings.section` (`app-theme-settings`) | `ThemeSelectorPanel` — theme card grid, font scale buttons, and Custom Theme JSON editor. |
| **Settings Menu** | `Appearance & Themes` | `enabled: true`, `optional: true`, `icon: "sparkles"`, `order: 25`. |
| **Tray / Right Section** | `false` / `false` | Not contributed. |
| **Provided Service** | `ui.theme` | Exposes `listThemes()`, `getActive()`, and `registerTheme(themeDef)`. |
| **Command** | `app-theme.listThemes` | Returns `{ themes, activeThemeId, fontScale }`. |
| **Command** | `app-theme.getActive` | Returns `{ theme, fontScale }`. |
| **Command** | `app-theme.setTheme` | `({ themeId?, fontScale? }) => Promise<{ ok, theme, fontScale }>` — saves and returns active theme config. |
| **Command** | `app-theme.registerTheme` | `(themeDef) => Promise<{ ok, id?, theme?, error? }>` — validates, normalizes ID, and persists custom theme JSON. |

---

## Permissions & Database Schema

- **Permissions (`package.json`)**: `db.plugin_table`, `ui.settings`
- **Governance**: `audience: "system_only"`, `publisherTier: "official_default"`, `trustStatus: "verified_official"`, `removable: true`
- **Engines & OS**: `ostroCowork: "^5.0.0"` · `darwin`, `win32`, `linux`

### Database Schema (`migrations/001_app_theme_prefs.sql`)

Table: **`plugin_app_theme_plugin_preferences`** (singleton row `id = 1` seeded on migration; auto-dropped on uninstall via `-- @down`)

| Column | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | `INTEGER` | `PRIMARY KEY CHECK (id = 1)` | Singleton preference row ID (`1`). |
| `theme_id` | `TEXT` | `NOT NULL DEFAULT 'ostro-dark'` | Active theme identifier. |
| `font_scale` | `TEXT` | `NOT NULL DEFAULT 'normal'` | Active font scale (`compact`, `normal`, or `comfortable`). |
| `custom_themes_json` | `TEXT` | `NOT NULL DEFAULT '[]'` | JSON array of registered custom `ThemeDef` objects. |
| `updated_at` | `TEXT` | `NOT NULL` | ISO-8601 / SQLite `datetime('now')` timestamp. |

---

## Configuration

| Key | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `activeThemeId` | `string` | `"ostro-dark"` | Theme ID applied across Ostro Cowork. Scope: `global`. |
| `fontScale` | `string` | `"normal"` | `compact`, `normal`, or `comfortable`. Scope: `global`. |

---

## Installation & Copyright

Install via Ostro Cowork deep link:

```text
ostro-cowork://install?type=plugins&slug=app-theme-plugin&repo=https://github.com/OstroCowork/app-theme-plugin
```

- **Marketplace**: [https://marketplace.ostrojs.com/plugins/app-theme-plugin](https://marketplace.ostrojs.com/plugins/app-theme-plugin)
- **Repository**: [https://github.com/OstroCowork/app-theme-plugin](https://github.com/OstroCowork/app-theme-plugin)

Copyright © 2026 Amar Kumar Singh (OstroJS / Ostro Cowork) — Apache-2.0
