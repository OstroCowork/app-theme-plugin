var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// ../../Nodejs/OstroCoworkRegistries/plugins/app-theme-plugin/ui.tsx
var ui_exports = {};
__export(ui_exports, {
  default: () => ui_default,
  extraSlots: () => extraSlots,
  slot: () => slot,
  title: () => title,
  viewId: () => viewId
});
module.exports = __toCommonJS(ui_exports);
var import_react = require("react");
var import_jsx_runtime = require("react/jsx-runtime");
function getApi() {
  return window.electron;
}
var STYLE_ELEMENT_ID = "ostro-theme-plugin-style";
function buildThemeCss(theme, fontScale) {
  const c = theme.colors;
  const scalePct = fontScale === "compact" ? "92%" : fontScale === "comfortable" ? "108%" : "100%";
  const isLight = theme.mode === "light";
  const sidebarBg = c.sidebarBg || (isLight ? "#f8fafc" : c.surface);
  const headerBg = c.headerBg || (isLight ? c.surface : c.bg);
  const headerText = c.headerText || c.text;
  const editorBg = c.editorBg || "#272822";
  const editorText = c.editorText || "#f8f8f2";
  const inputBg = isLight ? "#ffffff" : c.elevated;
  const hoverBg = isLight ? "#f1f5f9" : c.elevated;
  const surfaceMapping = `
    html[data-ostro-theme="${theme.id}"] body,
    html[data-ostro-theme="${theme.id}"] #root > div {
      background-color: var(--ostro-bg) !important;
      color: var(--ostro-text) !important;
    }
    html[data-ostro-theme="${theme.id}"] [class*="bg-[#0"],
    html[data-ostro-theme="${theme.id}"] [class*="bg-[#1"],
    html[data-ostro-theme="${theme.id}"] [class*="bg-panel"],
    html[data-ostro-theme="${theme.id}"] [class*="bg-canvas"],
    html[data-ostro-theme="${theme.id}"] [class*="bg-surface"],
    html[data-ostro-theme="${theme.id}"] [class*="bg-slate-9"] {
      background-color: var(--ostro-surface) !important;
      color: var(--ostro-text) !important;
    }
    html[data-ostro-theme="${theme.id}"] [class*="bg-[#2"],
    html[data-ostro-theme="${theme.id}"] [class*="bg-[#3"],
    html[data-ostro-theme="${theme.id}"] [class*="bg-panelAlt"],
    html[data-ostro-theme="${theme.id}"] [class*="bg-slate-8"] {
      background-color: var(--ostro-elevated) !important;
      color: var(--ostro-text) !important;
    }
    html[data-ostro-theme="${theme.id}"] [class*="from-[#1"],
    html[data-ostro-theme="${theme.id}"] [class*="via-[#1"],
    html[data-ostro-theme="${theme.id}"] [class*="to-[#1"] {
      background-image: none !important;
      background-color: var(--ostro-surface) !important;
    }
    html[data-ostro-theme="${theme.id}"] [class*="border-[#2"],
    html[data-ostro-theme="${theme.id}"] [class*="border-[#3"],
    html[data-ostro-theme="${theme.id}"] [class*="border-line"],
    html[data-ostro-theme="${theme.id}"] [class*="border-slate-7"],
    html[data-ostro-theme="${theme.id}"] [class*="border-slate-8"] {
      border-color: var(--ostro-border) !important;
    }
    html[data-ostro-theme="${theme.id}"] aside {
      background-color: var(--ostro-sidebar-bg) !important;
      color: var(--ostro-text) !important;
      border-right-color: var(--ostro-border) !important;
    }
    html[data-ostro-theme="${theme.id}"] header {
      background-color: var(--ostro-bg) !important;
      border-bottom-color: var(--ostro-border) !important;
    }
    html[data-ostro-theme="${theme.id}"] input:not([type="checkbox"]):not([type="radio"]),
    html[data-ostro-theme="${theme.id}"] select,
    html[data-ostro-theme="${theme.id}"] textarea {
      background-color: var(--ostro-input-bg) !important;
      color: var(--ostro-text) !important;
      border-color: var(--ostro-border) !important;
    }
    html[data-ostro-theme="${theme.id}"] aside button:hover,
    html[data-ostro-theme="${theme.id}"] [class*="hover:bg-[#"]:hover {
      background-color: var(--ostro-hover-bg) !important;
    }
  `;
  const textContrastRules = isLight ? `
    html[data-ostro-theme="${theme.id}"] .text-white,
    html[data-ostro-theme="${theme.id}"] .text-slate-100,
    html[data-ostro-theme="${theme.id}"] .text-slate-200 {
      color: var(--ostro-text) !important;
    }
    html[data-ostro-theme="${theme.id}"] .text-slate-300,
    html[data-ostro-theme="${theme.id}"] .text-slate-400,
    html[data-ostro-theme="${theme.id}"] .text-slate-500 {
      color: var(--ostro-muted) !important;
    }
    html[data-ostro-theme="${theme.id}"] main a,
    html[data-ostro-theme="${theme.id}"] main code:not(pre code),
    html[data-ostro-theme="${theme.id}"] .text-sky-200,
    html[data-ostro-theme="${theme.id}"] .text-sky-300,
    html[data-ostro-theme="${theme.id}"] .text-sky-400 {
      color: var(--ostro-accent) !important;
    }
    html[data-ostro-theme="${theme.id}"] .bg-sky-400,
    html[data-ostro-theme="${theme.id}"] .bg-sky-500 {
      background-color: var(--ostro-accent) !important;
      color: var(--ostro-accent-text) !important;
    }
    html[data-ostro-theme="${theme.id}"] .bg-sky-400 *,
    html[data-ostro-theme="${theme.id}"] .bg-sky-500 * {
      color: var(--ostro-accent-text) !important;
    }
    html[data-ostro-theme="${theme.id}"] .border-sky-400,
    html[data-ostro-theme="${theme.id}"] .border-sky-500 {
      border-color: var(--ostro-accent) !important;
    }
    html[data-ostro-theme="${theme.id}"] .bg-emerald-500,
    html[data-ostro-theme="${theme.id}"] .bg-emerald-500 * {
      color: #ffffff !important;
    }
    html[data-ostro-theme="${theme.id}"] .bg-amber-400,
    html[data-ostro-theme="${theme.id}"] .bg-amber-400 * {
      color: #111827 !important;
    }
  ` : "";
  const protectedZones = `
    html[data-ostro-theme="${theme.id}"] [data-slot="sidebar-header"] {
      background-color: var(--ostro-sidebar-header-bg) !important;
      color: var(--ostro-sidebar-header-text) !important;
      border-bottom-color: ${c.headerBg ? "var(--ostro-sidebar-header-bg)" : "var(--ostro-border)"} !important;
    }
    html[data-ostro-theme="${theme.id}"] [data-slot="sidebar-header"] * {
      color: var(--ostro-sidebar-header-text) !important;
    }
    html[data-ostro-theme="${theme.id}"] pre,
    html[data-ostro-theme="${theme.id}"] pre code,
    html[data-ostro-theme="${theme.id}"] [data-code-editor="true"] {
      background-color: var(--ostro-code-bg) !important;
      color: var(--ostro-code-text) !important;
    }
    html[data-ostro-theme="${theme.id}"] pre *,
    html[data-ostro-theme="${theme.id}"] [data-code-editor="true"] * {
      background-color: transparent !important;
    }
    html[data-ostro-theme="${theme.id}"] pre .token.keyword { color: #f92672 !important; }
    html[data-ostro-theme="${theme.id}"] pre .token.string { color: #e6db74 !important; }
    html[data-ostro-theme="${theme.id}"] pre .token.function,
    html[data-ostro-theme="${theme.id}"] pre .token.class-name { color: #a6e22e !important; }
    html[data-ostro-theme="${theme.id}"] pre .token.comment { color: #75715e !important; }
  `;
  return `
    :root {
      --ostro-bg: ${c.bg};
      --ostro-surface: ${c.surface};
      --ostro-elevated: ${c.elevated};
      --ostro-sidebar-bg: ${sidebarBg};
      --ostro-sidebar-header-bg: ${headerBg};
      --ostro-sidebar-header-text: ${headerText};
      --ostro-border: ${c.border};
      --ostro-text: ${c.text};
      --ostro-muted: ${c.muted};
      --ostro-accent: ${c.accent};
      --ostro-accent-text: ${c.accentText};
      --ostro-input-bg: ${inputBg};
      --ostro-hover-bg: ${hoverBg};
      --ostro-code-bg: ${editorBg};
      --ostro-code-text: ${editorText};
      font-size: ${scalePct};
    }
    ${surfaceMapping}
    ${textContrastRules}
    ${protectedZones}
  `;
}
function applyThemeToDocument(theme, fontScale) {
  if (typeof document === "undefined" || !theme?.colors) return;
  const root = document.documentElement;
  root.setAttribute("data-ostro-theme", theme.id);
  root.setAttribute("data-ostro-theme-mode", theme.mode);
  let styleEl = document.getElementById(STYLE_ELEMENT_ID);
  if (!styleEl) {
    styleEl = document.createElement("style");
    styleEl.id = STYLE_ELEMENT_ID;
    document.head.appendChild(styleEl);
  }
  styleEl.textContent = buildThemeCss(theme, fontScale);
}
var ThemeRuntimeBootstrap = () => {
  const syncActiveTheme = (0, import_react.useCallback)(async () => {
    const api = getApi();
    if (!api?.executePluginCommand) return;
    const res = await api.executePluginCommand("app-theme.getActive").catch(() => null);
    if (res?.theme) {
      applyThemeToDocument(res.theme, res.fontScale || "normal");
    }
  }, []);
  (0, import_react.useEffect)(() => {
    void syncActiveTheme();
    const onChanged = (evt) => {
      const detail = evt.detail;
      if (detail?.theme) applyThemeToDocument(detail.theme, detail.fontScale || "normal");
      else void syncActiveTheme();
    };
    window.addEventListener("ostro:theme-changed", onChanged);
    return () => window.removeEventListener("ostro:theme-changed", onChanged);
  }, [syncActiveTheme]);
  return null;
};
var ThemeSelectorPanel = () => {
  const [themes, setThemes] = (0, import_react.useState)([]);
  const [activeThemeId, setActiveThemeId] = (0, import_react.useState)("ostro-dark");
  const [fontScale, setFontScale] = (0, import_react.useState)("normal");
  const [saving, setSaving] = (0, import_react.useState)(false);
  const [showCustomJson, setShowCustomJson] = (0, import_react.useState)(false);
  const [customJson, setCustomJson] = (0, import_react.useState)("");
  const [customStatus, setCustomStatus] = (0, import_react.useState)("");
  const load = (0, import_react.useCallback)(async () => {
    const api = getApi();
    if (!api?.executePluginCommand) return;
    const res = await api.executePluginCommand("app-theme.listThemes").catch(() => null);
    if (res?.themes) {
      setThemes(res.themes);
      setActiveThemeId(res.activeThemeId || "ostro-dark");
      setFontScale(res.fontScale || "normal");
      const current = res.themes.find((t) => t.id === (res.activeThemeId || "ostro-dark"));
      if (current) applyThemeToDocument(current, res.fontScale || "normal");
    }
  }, []);
  (0, import_react.useEffect)(() => {
    void load();
  }, [load]);
  const selectTheme = async (themeId, nextScale = fontScale) => {
    setActiveThemeId(themeId);
    setFontScale(nextScale);
    const matched = themes.find((t) => t.id === themeId);
    if (matched) applyThemeToDocument(matched, nextScale);
    const api = getApi();
    if (!api?.executePluginCommand) return;
    setSaving(true);
    try {
      const res = await api.executePluginCommand("app-theme.setTheme", {
        themeId,
        fontScale: nextScale
      });
      if (res?.theme) {
        applyThemeToDocument(res.theme, res.fontScale || nextScale);
        window.dispatchEvent(
          new CustomEvent("ostro:theme-changed", {
            detail: { theme: res.theme, fontScale: res.fontScale || nextScale }
          })
        );
      }
    } finally {
      setSaving(false);
    }
  };
  const handleImportCustomTheme = async () => {
    setCustomStatus("");
    try {
      const parsed = JSON.parse(customJson);
      const api = getApi();
      const res = await api?.executePluginCommand?.("app-theme.registerTheme", parsed);
      if (!res?.ok || !res.id) {
        setCustomStatus(res?.error || "Invalid theme JSON (requires id, name, mode, colors).");
        return;
      }
      await load();
      await selectTheme(res.id);
      setCustomStatus(`Registered & applied custom theme "${res.id}".`);
    } catch (err) {
      setCustomStatus(err instanceof Error ? err.message : "Invalid JSON");
    }
  };
  const openEditorWithActive = () => {
    const active = themes.find((t) => t.id === activeThemeId) || themes[0];
    if (active && !customJson.trim()) {
      setCustomJson(JSON.stringify({ ...active, id: `${active.id}-custom`, name: `${active.name} Custom` }, null, 2));
    }
    setShowCustomJson((v) => !v);
  };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { display: "flex", flexDirection: "column", gap: 14 }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { fontSize: 13, fontWeight: 700, color: "var(--ostro-text, #f8fafc)" }, children: "Appearance & Theme" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { fontSize: 11, color: "var(--ostro-muted, #94a3b8)", marginTop: 2 }, children: [
          "Powered by ",
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "app-theme-plugin" }),
          " \u2014 open-source CSS token engine (",
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "--ostro-*" }),
          ")."
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { display: "flex", gap: 6, flexWrap: "wrap" }, children: [
        ["compact", "normal", "comfortable"].map((scale) => {
          const on = fontScale === scale;
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              type: "button",
              onClick: () => void selectTheme(activeThemeId, scale),
              style: {
                padding: "5px 10px",
                borderRadius: 8,
                fontSize: 11,
                fontWeight: 600,
                cursor: "pointer",
                textTransform: "capitalize",
                border: on ? "1px solid var(--ostro-accent, #38bdf8)" : "1px solid var(--ostro-border, #303341)",
                background: on ? "var(--ostro-accent, #38bdf8)" : "var(--ostro-elevated, #1d1f2a)",
                color: on ? "var(--ostro-accent-text, #082f49)" : "var(--ostro-text, #cbd5e1)"
              },
              children: scale
            },
            scale
          );
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            type: "button",
            onClick: openEditorWithActive,
            style: {
              padding: "5px 10px",
              borderRadius: 8,
              fontSize: 11,
              fontWeight: 600,
              cursor: "pointer",
              border: "1px solid var(--ostro-border, #303341)",
              background: "var(--ostro-elevated, #1d1f2a)",
              color: "var(--ostro-text, #cbd5e1)"
            },
            children: showCustomJson ? "Hide Custom JSON" : "+ Custom Theme JSON"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      "div",
      {
        style: {
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
          gap: 10
        },
        children: themes.map((t) => {
          const active = t.id === activeThemeId;
          return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "button",
            {
              type: "button",
              disabled: saving,
              onClick: () => void selectTheme(t.id),
              style: {
                textAlign: "left",
                padding: 12,
                borderRadius: 12,
                cursor: "pointer",
                border: active ? `2px solid ${t.colors.accent}` : "1px solid var(--ostro-border, #2e3140)",
                background: "var(--ostro-elevated, #161822)",
                display: "flex",
                flexDirection: "column",
                gap: 8
              },
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                  "div",
                  {
                    style: {
                      height: 44,
                      borderRadius: 8,
                      background: t.colors.bg,
                      border: `1px solid ${t.colors.border}`,
                      overflow: "hidden",
                      display: "flex"
                    },
                    children: t.colors.headerBg ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { width: "34%", display: "flex", flexDirection: "column", borderRight: `1px solid ${t.colors.border}` }, children: [
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { height: 14, background: t.colors.headerBg } }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { flex: 1, background: t.colors.sidebarBg || t.colors.surface } })
                      ] }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { flex: 1, padding: 6, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 6 }, children: [
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: { width: 22, height: 6, borderRadius: 3, background: t.colors.accent } }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: { width: 34, height: 22, borderRadius: 4, background: t.colors.editorBg || "#272822" } })
                      ] })
                    ] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { flex: 1, padding: 8, display: "flex", alignItems: "center", justifyContent: "space-between" }, children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { display: "flex", gap: 5, alignItems: "center" }, children: [
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: { width: 12, height: 12, borderRadius: 99, background: t.colors.surface, border: `1px solid ${t.colors.border}` } }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: { width: 28, height: 8, borderRadius: 4, background: t.colors.elevated } })
                      ] }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: { width: 18, height: 10, borderRadius: 99, background: t.colors.accent } })
                    ] })
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 6 }, children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: { fontSize: 12, fontWeight: 700, color: "var(--ostro-text, #f8fafc)" }, children: t.name }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                    "span",
                    {
                      style: {
                        fontSize: 10,
                        padding: "2px 7px",
                        borderRadius: 99,
                        background: active ? t.colors.accent : "var(--ostro-surface, rgba(148,163,184,0.14))",
                        color: active ? t.colors.accentText : "var(--ostro-muted, #94a3b8)",
                        border: active ? "none" : "1px solid var(--ostro-border, #2e3140)",
                        fontWeight: 600
                      },
                      children: active ? "Active" : t.mode
                    }
                  )
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { fontSize: 11, color: "var(--ostro-muted, #94a3b8)", lineHeight: 1.4 }, children: t.description })
              ]
            },
            t.id
          );
        })
      }
    ),
    showCustomJson && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
      "div",
      {
        style: {
          borderRadius: 12,
          border: "1px solid var(--ostro-border, #2e3140)",
          background: "var(--ostro-elevated, #161822)",
          padding: 12,
          display: "flex",
          flexDirection: "column",
          gap: 8
        },
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { fontSize: 11, fontWeight: 600, color: "var(--ostro-text, #f8fafc)" }, children: [
            "Open-Source Theme Pack JSON (any plugin can also call ",
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "app-theme.registerTheme" }),
            ")"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "textarea",
            {
              rows: 7,
              value: customJson,
              onChange: (e) => setCustomJson(e.target.value),
              style: {
                width: "100%",
                borderRadius: 8,
                padding: 8,
                fontFamily: "monospace",
                fontSize: 11,
                border: "1px solid var(--ostro-border, #303341)",
                background: "var(--ostro-input-bg, #0f1015)",
                color: "var(--ostro-text, #e2e8f0)"
              }
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: { fontSize: 11, color: "var(--ostro-muted, #94a3b8)" }, children: customStatus }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "button",
              {
                type: "button",
                onClick: () => void handleImportCustomTheme(),
                style: {
                  padding: "6px 12px",
                  borderRadius: 8,
                  fontSize: 11,
                  fontWeight: 600,
                  cursor: "pointer",
                  border: "none",
                  background: "var(--ostro-accent, #38bdf8)",
                  color: "var(--ostro-accent-text, #082f49)"
                },
                children: "Register & Apply Theme"
              }
            )
          ] })
        ]
      }
    )
  ] });
};
var slot = "settings.section";
var viewId = "app-theme-settings";
var title = "Appearance & Themes";
var extraSlots = [
  {
    slot: "app.bootstrap",
    viewId: "app-theme-runtime",
    title: "App Theme Runtime",
    Component: ThemeRuntimeBootstrap
  },
  {
    slot: "setup.general",
    viewId: "app-theme-setup",
    title: "Appearance & Theme",
    Component: ThemeSelectorPanel
  }
];
var ui_default = ThemeSelectorPanel;
