'use strict';

const BUILT_IN_THEMES = [
  {
    id: 'ostro-dark',
    name: 'Ostro Obsidian (Default)',
    mode: 'dark',
    description: 'Signature deep charcoal workspace with sky-blue highlights.',
    colors: {
      bg: '#181920',
      surface: '#1e2029',
      elevated: '#252834',
      border: '#2e3140',
      text: '#f1f5f9',
      muted: '#94a3b8',
      accent: '#38bdf8',
      accentText: '#082f49',
    },
  },
  {
    id: 'ostro-orange',
    name: 'OstroJS Orange (Classic)',
    mode: 'light',
    description: 'Signature OstroJS #f4645f orange sidebar header, crisp white workspace, orange links/formatting, and #272822 Monokai code editor.',
    colors: {
      bg: '#ffffff',
      surface: '#ffffff',
      elevated: '#f3f4f6',
      border: '#e5e7eb',
      text: '#111827',
      muted: '#4b5563',
      accent: '#f4645f',
      accentText: '#ffffff',
      headerBg: '#f4645f',
      headerText: '#ffffff',
      sidebarBg: '#f9fafb',
      editorBg: '#272822',
      editorText: '#f8f8f2',
    },
  },
  {
    id: 'midnight-ocean',
    name: 'Midnight Ocean',
    mode: 'dark',
    description: 'Deep navy slate palette inspired by GitHub Dark & Tokyo Night.',
    colors: {
      bg: '#0d1117',
      surface: '#161b22',
      elevated: '#1f2937',
      border: '#30363d',
      text: '#e6edf3',
      muted: '#8b949e',
      accent: '#58a6ff',
      accentText: '#041226',
    },
  },
  {
    id: 'dracula-pro',
    name: 'Dracula Studio',
    mode: 'dark',
    description: 'High-contrast violet & magenta dark theme for long coding sessions.',
    colors: {
      bg: '#1d1e2a',
      surface: '#242636',
      elevated: '#2e3147',
      border: '#44475a',
      text: '#f8f8f2',
      muted: '#9da5c4',
      accent: '#bd93f9',
      accentText: '#1b112e',
    },
  },
  {
    id: 'nord-frost',
    name: 'Nord Frost',
    mode: 'dark',
    description: 'Calm arctic blue-grey surfaces with crisp cyan frost accents.',
    colors: {
      bg: '#232831',
      surface: '#2e3440',
      elevated: '#3b4252',
      border: '#434c5e',
      text: '#eceff4',
      muted: '#a5b1c2',
      accent: '#88c0d0',
      accentText: '#14242b',
    },
  },
  {
    id: 'emerald-forest',
    name: 'Emerald Terminal',
    mode: 'dark',
    description: 'Rich pine-black background paired with vibrant emerald accents.',
    colors: {
      bg: '#0f1714',
      surface: '#15201c',
      elevated: '#1c2b25',
      border: '#273c34',
      text: '#ecfdf5',
      muted: '#86a99c',
      accent: '#34d399',
      accentText: '#052e1e',
    },
  },
  {
    id: 'daylight-light',
    name: 'Daylight Clean (Light)',
    mode: 'light',
    description: 'Crisp high-contrast light workspace for bright environments.',
    colors: {
      bg: '#f4f6fa',
      surface: '#ffffff',
      elevated: '#edf1f7',
      border: '#d6dde8',
      text: '#0f172a',
      muted: '#475569',
      accent: '#0284c7',
      accentText: '#ffffff',
    },
  },
];

const TABLE = 'plugin_app_theme_plugin_preferences';

function createThemeRegistry(ctx) {
  const customThemes = new Map();

  function listThemes() {
    return [...BUILT_IN_THEMES, ...Array.from(customThemes.values())];
  }

  function findTheme(themeId) {
    const all = listThemes();
    return all.find((t) => t.id === themeId) || BUILT_IN_THEMES[0];
  }

  async function readPrefs() {
    try {
      const rows = await ctx.db.select(TABLE, { id: 1 }, 1);
      const row = Array.isArray(rows) && rows[0] ? rows[0] : null;
      const themeId = row && typeof row.theme_id === 'string' ? row.theme_id : 'ostro-dark';
      const fontScale = row && typeof row.font_scale === 'string' ? row.font_scale : 'normal';
      if (row && typeof row.custom_themes_json === 'string' && row.custom_themes_json.trim()) {
        try {
          const parsed = JSON.parse(row.custom_themes_json);
          if (Array.isArray(parsed)) {
            for (const t of parsed) {
              if (t && typeof t.id === 'string' && t.colors) customThemes.set(t.id, t);
            }
          }
        } catch {
          // ignore malformed custom_themes_json
        }
      }
      return { themeId, fontScale };
    } catch {
      return { themeId: 'ostro-dark', fontScale: 'normal' };
    }
  }

  async function savePrefs(themeId, fontScale) {
    const safeTheme = findTheme(themeId).id;
    const safeScale = ['compact', 'normal', 'comfortable'].includes(fontScale) ? fontScale : 'normal';
    const now = new Date().toISOString();
    try {
      await ctx.db.upsert(TABLE, {
        id: 1,
        theme_id: safeTheme,
        font_scale: safeScale,
        custom_themes_json: JSON.stringify(Array.from(customThemes.values())),
        updated_at: now,
      });
    } catch {
      // fallback if older table lacks custom_themes_json
      try {
        await ctx.db.upsert(TABLE, {
          id: 1,
          theme_id: safeTheme,
          font_scale: safeScale,
          updated_at: now,
        });
      } catch {
        // ignore if table not yet migrated
      }
    }
    return { themeId: safeTheme, fontScale: safeScale };
  }

  return {
    listThemes,
    findTheme,
    readPrefs,
    savePrefs,
    async registerTheme(theme) {
      if (!theme || typeof theme.id !== 'string' || !theme.id.trim() || !theme.colors) {
        return { ok: false, error: 'Theme requires id, name, mode, and colors.' };
      }
      const cleanId = theme.id.trim().toLowerCase().replace(/[^a-z0-9_-]/g, '-');
      const normalized = {
        id: cleanId,
        name: String(theme.name || cleanId),
        mode: theme.mode === 'light' ? 'light' : 'dark',
        description: String(theme.description || 'Custom open-source theme'),
        custom: true,
        colors: theme.colors,
      };
      customThemes.set(cleanId, normalized);
      const current = await readPrefs();
      await savePrefs(current.themeId, current.fontScale);
      return { ok: true, id: cleanId, theme: normalized };
    },
  };
}

function activate(ctx) {
  const registry = createThemeRegistry(ctx);

  ctx.commands.registerCommand('app-theme.listThemes', async () => {
    const prefs = await registry.readPrefs();
    return {
      themes: registry.listThemes(),
      activeThemeId: prefs.themeId,
      fontScale: prefs.fontScale,
    };
  });

  ctx.commands.registerCommand('app-theme.getActive', async () => {
    const prefs = await registry.readPrefs();
    return {
      theme: registry.findTheme(prefs.themeId),
      fontScale: prefs.fontScale,
    };
  });

  ctx.commands.registerCommand('app-theme.setTheme', async (payload) => {
    const req = payload && typeof payload === 'object' ? payload : { themeId: String(payload || 'ostro-dark') };
    const current = await registry.readPrefs();
    const next = await registry.savePrefs(
      typeof req.themeId === 'string' && req.themeId ? req.themeId : current.themeId,
      typeof req.fontScale === 'string' && req.fontScale ? req.fontScale : current.fontScale
    );
    return {
      ok: true,
      theme: registry.findTheme(next.themeId),
      fontScale: next.fontScale,
    };
  });

  ctx.commands.registerCommand('app-theme.registerTheme', async (themeDef) => registry.registerTheme(themeDef));

  ctx.services.provide('ui.theme', {
    listThemes: () => registry.listThemes(),
    getActive: async () => {
      const prefs = await registry.readPrefs();
      return { theme: registry.findTheme(prefs.themeId), fontScale: prefs.fontScale };
    },
    registerTheme: (themeDef) => registry.registerTheme(themeDef),
  });
}

function getManifest() {
  return {
    id: 'app-theme-plugin',
    name: 'App Themes & Appearance',
    version: '1.0.0',
    kind: 'appearance',
    description: 'Plugin-owned theme engine for Ostro Cowork.',
  };
}

function deactivate() {
  // clean shutdown
}

module.exports = { getManifest, activate, deactivate };
