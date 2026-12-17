-- @up
CREATE TABLE IF NOT EXISTS plugin_app_theme_plugin_preferences (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  theme_id TEXT NOT NULL DEFAULT 'ostro-dark',
  font_scale TEXT NOT NULL DEFAULT 'normal',
  custom_themes_json TEXT NOT NULL DEFAULT '[]',
  updated_at TEXT NOT NULL
);

INSERT OR IGNORE INTO plugin_app_theme_plugin_preferences (id, theme_id, font_scale, custom_themes_json, updated_at)
VALUES (1, 'ostro-dark', 'normal', '[]', datetime('now'));

-- @down
DROP TABLE IF EXISTS plugin_app_theme_plugin_preferences;
